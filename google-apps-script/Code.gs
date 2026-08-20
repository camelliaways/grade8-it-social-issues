const SHEETS = Object.freeze({
  roster: '學生名冊',
  submissions: '作答明細',
  progress: '學習進度',
  settings: '設定'
});

const SUBMISSION_HEADERS = [
  '伺服器時間', '學生送出時間', '繳交編號', '學期', '課次', '班級', '座號',
  '學生代碼', '學生姓名', '課程', '作答次數', '成績摘要', '答錯明細', '網站版本'
];

const PROGRESS_HEADERS = [
  '最後更新時間', '學生送出時間', '進度編號', '學期', '課次', '班級', '座號',
  '學生代碼', '學生姓名', '課程', '活動順序', '活動名稱', '課程進度', '狀態', '網站版本'
];

/**
 * 在一份全新的 Google 試算表中建立繫結指令碼後，手動執行一次。
 * 執行紀錄會顯示教師檢視碼；請自行安全保存。
 */
function setupWorkbook() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error('請從 Google 試算表的「擴充功能 → Apps Script」執行。');

  PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', spreadsheet.getId());

  const roster = getOrCreateSheet_(spreadsheet, SHEETS.roster);
  if (roster.getLastRow() === 0) {
    roster.getRange(1, 1, 1, 4).setValues([['班級', '座號', '姓名', '啟用']]);
    roster.setFrozenRows(1);
  }

  const submissions = getOrCreateSheet_(spreadsheet, SHEETS.submissions);
  if (submissions.getLastRow() === 0) {
    submissions.getRange(1, 1, 1, SUBMISSION_HEADERS.length).setValues([SUBMISSION_HEADERS]);
    submissions.setFrozenRows(1);
  }

  const progress = getOrCreateSheet_(spreadsheet, SHEETS.progress);
  if (progress.getLastRow() === 0) {
    progress.getRange(1, 1, 1, PROGRESS_HEADERS.length).setValues([PROGRESS_HEADERS]);
    progress.setFrozenRows(1);
  }

  const settings = getOrCreateSheet_(spreadsheet, SHEETS.settings);
  if (settings.getLastRow() === 0) {
    settings.getRange(1, 1, 4, 2).setValues([
      ['設定', '值'],
      ['學期', '115上'],
      ['課次', 'W03'],
      ['說明', '姓名僅存在教師試算表；公開網站只使用班級與座號。']
    ]);
    settings.setFrozenRows(1);
  }

  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('TEACHER_KEY')) {
    props.setProperty('TEACHER_KEY', Utilities.getUuid().replace(/-/g, '').slice(0, 16));
  }

  console.log('設定完成。教師檢視碼：' + props.getProperty('TEACHER_KEY'));
}

function doGet(e) {
  try {
    const action = String(e && e.parameter && e.parameter.action || 'health');
    if (action === 'getRoster') return json_(getPublicRoster_());
    if (action === 'teacher') return getTeacherRecords_(e.parameter.key || '');
    return json_({ ok: true, service: '光武國中資訊科技成果收件', version: 1 });
  } catch (error) {
    return json_({ ok: false, message: safeMessage_(error) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const p = e && e.parameter ? e.parameter : {};
    const action = String(p.action || '');
    if (!['submit', 'checkpoint'].includes(action)) throw new Error('不支援的操作。');

    const payload = validateSubmission_(p);
    const spreadsheet = openWorkbook_();
    if (action === 'checkpoint') return saveCheckpoint_(spreadsheet, payload, p);

    const sheet = spreadsheet.getSheetByName(SHEETS.submissions);
    if (!sheet) throw new Error('尚未執行 setupWorkbook。');

    const duplicateRow = findSubmissionRow_(sheet, payload.submissionId);
    if (duplicateRow) {
      return json_({ ok: true, duplicate: true, submissionId: payload.submissionId });
    }

    const rosterEntry = findRosterEntry_(spreadsheet, payload.classNum, payload.seatNum);
    if (!rosterEntry) throw new Error('班級或座號不在啟用名冊中，請告知老師。');

    const settings = readSettings_(spreadsheet);
    const attempt = countAttempts_(sheet, payload.classNum, payload.seatNum, payload.course) + 1;
    sheet.appendRow([
      new Date(), payload.submittedAt, payload.submissionId,
      settings['學期'] || '', settings['課次'] || '',
      payload.classNum, payload.seatNum, `${payload.classNum}-${payload.seatNum}`,
      rosterEntry.name, payload.course, attempt, payload.score,
      payload.wrongAnswers, payload.siteVersion
    ]);

    return json_({ ok: true, duplicate: false, submissionId: payload.submissionId, attempt: attempt });
  } catch (error) {
    return json_({ ok: false, message: safeMessage_(error) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function saveCheckpoint_(spreadsheet, payload, raw) {
  const sheet = spreadsheet.getSheetByName(SHEETS.progress);
  if (!sheet) throw new Error('尚未建立學習進度工作表，請重新執行 setupWorkbook。');

  const rosterEntry = findRosterEntry_(spreadsheet, payload.classNum, payload.seatNum);
  if (!rosterEntry) throw new Error('班級或座號不在啟用名冊中，請告知老師。');

  const settings = readSettings_(spreadsheet);
  const row = [
    new Date(), payload.submittedAt, payload.submissionId,
    settings['學期'] || '', settings['課次'] || '',
    payload.classNum, payload.seatNum, `${payload.classNum}-${payload.seatNum}`,
    rosterEntry.name, payload.course, clean_(raw.activityIndex, 8),
    clean_(raw.activityName, 100), clean_(raw.progress, 20),
    clean_(raw.status, 30), payload.siteVersion
  ];

  const existingRow = findSubmissionRow_(sheet, payload.submissionId);
  if (existingRow) sheet.getRange(existingRow, 1, 1, row.length).setValues([row]);
  else sheet.appendRow(row);

  return json_({ ok: true, checkpoint: true, updated: Boolean(existingRow), submissionId: payload.submissionId });
}

function getPublicRoster_() {
  const spreadsheet = openWorkbook_();
  const sheet = spreadsheet.getSheetByName(SHEETS.roster);
  if (!sheet || sheet.getLastRow() < 2) return {};

  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 4).getDisplayValues();
  const publicRoster = {};
  rows.forEach(([classNum, seatNum, _name, enabled]) => {
    if (!classNum || !seatNum || String(enabled).toLowerCase() === 'false') return;
    const cls = normalizeClass_(classNum);
    const seat = normalizeSeat_(seatNum);
    if (!publicRoster[cls]) publicRoster[cls] = {};
    publicRoster[cls][seat] = `${cls}-${seat}`;
  });
  return publicRoster;
}

function getTeacherRecords_(providedKey) {
  const expected = PropertiesService.getScriptProperties().getProperty('TEACHER_KEY') || '';
  if (!providedKey || providedKey !== expected) return json_({ ok: false, message: '教師檢視碼錯誤。' });

  const sheet = openWorkbook_().getSheetByName(SHEETS.submissions);
  if (!sheet || sheet.getLastRow() < 2) return json_({ ok: true, records: [] });
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, SUBMISSION_HEADERS.length).getDisplayValues();
  const records = rows.map(row => ({
    timestamp: row[0],
    submittedAt: row[1],
    submissionId: row[2],
    term: row[3],
    lesson: row[4],
    classNum: row[5],
    seatNum: row[6],
    studentCode: row[7],
    name: row[8],
    classSeat: `${row[5]}班 ${row[6]}號`,
    course: row[9],
    attempt: row[10],
    score: row[11],
    wrongAnswers: row[12],
    siteVersion: row[13]
  }));
  return json_({ ok: true, records: records });
}

function validateSubmission_(p) {
  const payload = {
    submissionId: clean_(p.submissionId, 120),
    submittedAt: clean_(p.submittedAt, 40),
    classNum: normalizeClass_(p.classNum),
    seatNum: normalizeSeat_(p.seatNum),
    course: clean_(p.course, 100),
    score: clean_(p.score, 500),
    wrongAnswers: clean_(p.wrongAnswers, 3000),
    siteVersion: clean_(p.siteVersion, 60)
  };
  if (!payload.submissionId || !payload.classNum || !payload.seatNum || !payload.course) {
    throw new Error('繳交資料不完整。');
  }
  if (!/^[-\w.]+$/.test(payload.submissionId)) throw new Error('繳交編號格式錯誤。');
  return payload;
}

function findRosterEntry_(spreadsheet, classNum, seatNum) {
  const sheet = spreadsheet.getSheetByName(SHEETS.roster);
  if (!sheet || sheet.getLastRow() < 2) return null;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 4).getDisplayValues();
  for (const row of rows) {
    const enabled = String(row[3]).toLowerCase() !== 'false';
    if (enabled && normalizeClass_(row[0]) === classNum && normalizeSeat_(row[1]) === seatNum) {
      return { name: clean_(row[2], 80) };
    }
  }
  return null;
}

function findSubmissionRow_(sheet, submissionId) {
  if (sheet.getLastRow() < 2) return 0;
  const finder = sheet.getRange(2, 3, sheet.getLastRow() - 1, 1)
    .createTextFinder(submissionId).matchEntireCell(true).findNext();
  return finder ? finder.getRow() : 0;
}

function countAttempts_(sheet, classNum, seatNum, course) {
  if (sheet.getLastRow() < 2) return 0;
  const rows = sheet.getRange(2, 6, sheet.getLastRow() - 1, 5).getDisplayValues();
  return rows.filter(row => normalizeClass_(row[0]) === classNum && normalizeSeat_(row[1]) === seatNum && row[4] === course).length;
}

function readSettings_(spreadsheet) {
  const sheet = spreadsheet.getSheetByName(SHEETS.settings);
  if (!sheet || sheet.getLastRow() < 2) return {};
  return Object.fromEntries(sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getDisplayValues());
}

function openWorkbook_() {
  const id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!id) throw new Error('尚未執行 setupWorkbook。');
  return SpreadsheetApp.openById(id);
}

function getOrCreateSheet_(spreadsheet, name) {
  return spreadsheet.getSheetByName(name) || spreadsheet.insertSheet(name);
}

function normalizeClass_(value) {
  return clean_(value, 12).replace(/班/g, '');
}

function normalizeSeat_(value) {
  const digits = clean_(value, 8).replace(/號/g, '').replace(/\D/g, '');
  return digits ? digits.padStart(2, '0') : '';
}

function clean_(value, maxLength) {
  const text = String(value == null ? '' : value).trim().slice(0, maxLength);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function safeMessage_(error) {
  return error && error.message ? String(error.message).slice(0, 300) : '系統暫時無法處理，請稍後再試。';
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
