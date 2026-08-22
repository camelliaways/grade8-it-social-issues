class RageTranslator {
  constructor() {
    this.selectedCase = '';
    this.pollTimer = null;
    this.aiTimer = null;
    this.aiRequestId = 0;
    this.aiResult = null;
    this.aiCheckedText = '';
    this.scenarios = {
      A: { icon: '🎮', title: '遊戲隊友失誤', short: '連續送頭', original: '隊友是腦殘嗎？不會玩就不要玩！' },
      B: { icon: '📚', title: '分組同學沒做事', short: '報告擺爛', original: '你真的很廢，什麼都不做只會裝死。' },
      C: { icon: '💬', title: '朋友已讀不回', short: '訊息沒回', original: '一直已讀不回是怎樣？你到底有沒有禮貌？' }
    };
    this.blockedWords = ['腦殘', '廢物', '垃圾', '智障', '白癡', '白痴', '他媽', '靠北', '北七', '去死', '閉嘴', '賤人', '低能'];
    this.legalRules = [
      {
        id: 'threat', level: 'high', title: '可能涉及恐嚇危害安全', law: '刑法第305條',
        url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=305',
        patterns: ['打死你', '殺了你', '殺掉你', '弄死你', '砍死你', '揍你', '堵你', '找人修理你', '讓你消失', '燒你家', '放火', '你給我等著'],
        advice: '不要描述要傷害對方或其財物；改成說明你會停止對話、離開現場或尋求師長協助。'
      },
      {
        id: 'defamation', level: 'high', title: '公開指控可能涉及誹謗', law: '刑法第310條',
        url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=310',
        patterns: ['他偷東西', '他作弊', '他是詐騙', '他騙錢', '他吸毒', '他犯罪', '她偷東西', '她作弊', '她是詐騙', '大家避雷', '公布給大家', '貼到班群'],
        advice: '不要在班群散布未經查證的指控；保留證據，私下向老師或可信任的大人反映。'
      },
      {
        id: 'insult', level: 'high', title: '公開羞辱可能涉及公然侮辱', law: '刑法第309條',
        url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=309',
        patterns: this.blockedWords,
        advice: '拿掉貶低人格的標籤，改寫成「發生了什麼、我的感受、我希望怎麼處理」。'
      },
      {
        id: 'privacy', level: 'high', title: '疑似公開個資或隱私', law: '民法第195條',
        url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=195',
        test: text => /09\d{8}|[A-Z][12]\d{8}|(?:路|街|巷|弄|號)\s*\d+/i.test(text),
        advice: '刪除電話、身分證字號、地址或可辨識對方身分的資料；不要用公開對話處理私人資訊。'
      },
      {
        id: 'hostile', level: 'caution', title: '語氣仍可能造成名譽或人格傷害', law: '民法第184、195條',
        url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=184',
        patterns: [
          '很廢', '爛透了', '沒用', '有病', '噁心', '可悲', '不要臉', '智商有問題',
          '沒腦子', '討厭鬼', '你是豬', '像豬一樣', '豬腦袋', '你是狗', '笨蛋', '蠢蛋',
          '王八蛋', '垃圾人', '醜八怪'
        ],
        advice: '把對人的評價改成對具體行為的描述，並提出可以做到的要求。'
      }
    ];
    window.addEventListener('DOMContentLoaded', () => this.init());
  }

  init() {
    this.renderScenarioButtons();
    document.getElementById('rage-rewrite-input')?.addEventListener('input', () => {
      this.aiResult = null;
      this.aiCheckedText = '';
      this.validate();
      this.scheduleAiAnalysis();
    });
    document.getElementById('rage-submit-btn')?.addEventListener('click', () => this.submit());
    document.getElementById('rage-refresh-btn')?.addEventListener('click', () => this.loadWall());
  }

  open() {
    if (!app.studentInfo?.classNum || app.studentInfo.classNum === 'guest') {
      app.showStudentModal();
      app.showToastNotification('請先選擇班級與座號，再進入共創活動。', 'warning');
      return;
    }
    app.showView('view-rage-translator');
    document.getElementById('rage-wall-class').textContent = `${app.studentInfo.classNum} 班 · 僅顯示本班作品`;
    this.loadWall();
    clearInterval(this.pollTimer);
    this.pollTimer = setInterval(() => this.loadWall(true), 10000);
  }

  close() {
    clearInterval(this.pollTimer);
    this.pollTimer = null;
    app.goDashboard();
  }

  renderScenarioButtons() {
    const host = document.getElementById('rage-scenarios');
    if (!host) return;
    host.replaceChildren(...Object.entries(this.scenarios).map(([id, item]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'rage-scenario-btn';
      button.setAttribute('aria-pressed', 'false');
      button.innerHTML = `<span class="rage-scenario-icon" aria-hidden="true">${item.icon}</span><strong>${item.title}</strong><small>${item.short}</small>`;
      button.addEventListener('click', () => this.selectCase(id, button));
      return button;
    }));
  }

  selectCase(id, button) {
    this.selectedCase = id;
    document.querySelectorAll('.rage-scenario-btn').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.getElementById('rage-original-text').textContent = `「${this.scenarios[id].original}」`;
    const input = document.getElementById('rage-rewrite-input');
    input.disabled = false;
    input.focus();
    this.validate();
    this.scheduleAiAnalysis();
  }

  validate() {
    const input = document.getElementById('rage-rewrite-input');
    const status = document.getElementById('rage-input-status');
    const submit = document.getElementById('rage-submit-btn');
    const text = input.value.trim();
    document.getElementById('rage-char-count').textContent = `${input.value.length} / 100`;
    const localAnalysis = this.analyzeLegalRisk(text);
    const aiAnalysis = this.aiCheckedText === text ? this.aiResult : null;
    const analysis = aiAnalysis?.blocked ? this.mergeAiFinding(localAnalysis, aiAnalysis) : localAnalysis;
    this.renderRiskAnalysis(text, analysis);
    if (!this.selectedCase) status.textContent = '請先選擇一個情境。';
    else if (text.length > 0 && text.length < 5) status.textContent = '再多寫一點，至少需要 5 個字。';
    else if (analysis.blocked) status.textContent = '風險預警員偵測到可能傷害他人或涉及法律風險的內容，請先修改再分享。';
    else status.textContent = '';
    submit.disabled = !this.selectedCase || text.length < 5 || analysis.blocked;
  }

  mergeAiFinding(localAnalysis, aiResult) {
    const finding = {
      id: 'ai-semantic',
      level: aiResult.level === 'high' ? 'high' : 'caution',
      title: aiResult.title || 'AI 偵測到隱含的人身攻擊',
      law: 'AI 語意提醒',
      advice: aiResult.suggestion || '請改成描述具體行為、自己的感受與希望對方怎麼做。'
    };
    const findings = [...localAnalysis.findings, finding];
    return {
      level: findings.some(item => item.level === 'high') ? 'high' : 'caution',
      blocked: true,
      findings
    };
  }

  scheduleAiAnalysis() {
    clearTimeout(this.aiTimer);
    const text = document.getElementById('rage-rewrite-input')?.value.trim() || '';
    if (!this.selectedCase || text.length < 5 || this.analyzeLegalRisk(text).blocked) return;
    const requestId = ++this.aiRequestId;
    this.aiTimer = setTimeout(() => this.runAiAnalysis(text, requestId), 800);
  }

  async runAiAnalysis(text, requestId) {
    const settings = app.googleSheetsSettings;
    if (!settings || settings.webAppUrl === 'YOUR_APPS_SCRIPT_URL_HERE') return;
    document.getElementById('rage-risk-title').textContent = 'AI 正在理解整句語意…';
    document.getElementById('rage-risk-level').textContent = '分析中';
    document.getElementById('rage-risk-summary').textContent = '只傳送這次輸入的句子，不含姓名、班級或座號；停筆後才會分析。';
    try {
      const params = new URLSearchParams({
        action: 'rageAnalyze',
        text,
        _: Date.now()
      });
      const response = await fetch(`${settings.webAppUrl}?${params}`);
      const data = await response.json();
      const currentText = document.getElementById('rage-rewrite-input').value.trim();
      if (requestId !== this.aiRequestId || currentText !== text) return;
      if (!data.ok || !data.enabled) {
        this.aiResult = null;
        this.aiCheckedText = '';
        this.validate();
        return;
      }
      this.aiResult = data.analysis;
      this.aiCheckedText = text;
      this.validate();
    } catch (_) {
      if (requestId === this.aiRequestId) this.validate();
    }
  }

  analyzeLegalRisk(text) {
    if (!text) return { level: 'idle', blocked: false, findings: [] };
    const findings = this.legalRules.filter(rule => {
      if (rule.test) return rule.test(text);
      return rule.patterns.some(pattern => text.includes(pattern));
    });
    const level = findings.some(item => item.level === 'high') ? 'high' : findings.length ? 'caution' : 'safe';
    return { level, blocked: findings.length > 0, findings };
  }

  renderRiskAnalysis(text, analysis) {
    const panel = document.getElementById('rage-risk-agent');
    const title = document.getElementById('rage-risk-title');
    const level = document.getElementById('rage-risk-level');
    const summary = document.getElementById('rage-risk-summary');
    const findingsHost = document.getElementById('rage-risk-findings');
    panel.className = `rage-risk-agent is-${analysis.level}`;
    findingsHost.replaceChildren();

    if (!text) {
      title.textContent = '等待你輸入改寫內容';
      level.textContent = '尚未分析';
      summary.textContent = '系統會檢查侮辱、誹謗、恐嚇與公開個資等風險，並提供修改方向。';
      return;
    }
    if (analysis.level === 'safe') {
      title.textContent = '目前未偵測到明顯高風險語句';
      level.textContent = '低風險';
      summary.textContent = '可以再確認一次：文字若被截圖公開，你仍願意為這句話負責嗎？';
      return;
    }

    title.textContent = analysis.level === 'high' ? '請先停下來修改' : '語氣需要再調整';
    level.textContent = analysis.level === 'high' ? '高風險 · 已擋下' : '需注意 · 已擋下';
    summary.textContent = '以下是依文字線索產生的可能風險提醒，不代表已經構成犯罪。';
    findingsHost.replaceChildren(...analysis.findings.map(item => {
      const finding = document.createElement('div');
      finding.className = `rage-risk-finding${item.level === 'high' ? ' is-high' : ''}`;
      const heading = document.createElement('strong');
      heading.textContent = item.title;
      const detail = document.createElement('p');
      detail.append(`${item.advice} 參考：`);
      if (item.url) {
        const link = document.createElement('a');
        link.href = item.url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = item.law;
        detail.appendChild(link);
      } else {
        detail.append(item.law);
      }
      finding.append(heading, detail);
      return finding;
    }));
  }

  async submit() {
    const settings = app.googleSheetsSettings;
    const input = document.getElementById('rage-rewrite-input');
    const submit = document.getElementById('rage-submit-btn');
    if (!this.selectedCase || submit.disabled) return;
    if (settings.webAppUrl === 'YOUR_APPS_SCRIPT_URL_HERE') {
      app.showToastNotification('作品牆尚未連接收件服務。', 'warning');
      return;
    }
    submit.disabled = true;
    submit.textContent = '正在分享…';
    const body = new URLSearchParams({
      action: 'rageSubmit',
      classNum: app.studentInfo.classNum,
      seatNum: app.studentInfo.seatNum,
      caseId: this.selectedCase,
      text: input.value.trim()
    });
    try {
      await fetch(settings.webAppUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body
      });
      app.showToastNotification('已分享到同班作品牆！');
      setTimeout(() => this.loadWall(), 1200);
    } catch (error) {
      app.showToastNotification('分享失敗，請確認網路後再試。', 'warning');
    } finally {
      submit.innerHTML = '分享到同班作品牆 <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>';
      this.validate();
    }
  }

  async loadWall(silent = false) {
    const status = document.getElementById('rage-wall-status');
    const settings = app.googleSheetsSettings;
    if (!silent) status.textContent = '正在同步同班作品…';
    try {
      const url = `${settings.webAppUrl}?action=rageList&classNum=${encodeURIComponent(app.studentInfo.classNum)}&_=${Date.now()}`;
      const response = await fetch(url);
      const data = await response.json();
      if (!data.ok) throw new Error(data.message || '讀取失敗');
      this.renderWall(data.responses || []);
      status.textContent = `已同步 ${data.responses.length} 份作品 · 每 10 秒自動更新`;
    } catch (error) {
      status.textContent = '目前無法連接作品牆，請稍後按「重新整理」。';
      if (!silent) this.renderEmpty('連線暫時中斷，已保留你的改寫內容。');
    }
  }

  renderWall(items) {
    if (!items.length) return this.renderEmpty('目前還沒有作品，完成第一篇改寫吧！');
    const grid = document.getElementById('rage-wall-grid');
    grid.replaceChildren(...items.map(item => {
      const article = document.createElement('article');
      const isMine = String(item.seatNum).replace(/^0/, '') === String(app.studentInfo.seatNum).replace(/^0/, '');
      article.className = `rage-wall-card${isMine ? ' is-mine' : ''}`;
      const meta = document.createElement('div');
      meta.className = 'rage-card-meta';
      const seat = document.createElement('span');
      seat.className = 'rage-card-seat';
      seat.textContent = `${Number(item.seatNum)} 號${isMine ? ' · 我的作品' : ''}`;
      const context = document.createElement('span');
      context.textContent = this.scenarios[item.caseId]?.title || '改寫練習';
      const quote = document.createElement('blockquote');
      quote.textContent = `「${item.text}」`;
      meta.append(seat, context);
      article.append(meta, quote);
      return article;
    }));
  }

  renderEmpty(message) {
    const empty = document.createElement('div');
    empty.className = 'rage-empty';
    empty.innerHTML = '<i class="fa-regular fa-comments" aria-hidden="true"></i>';
    const text = document.createElement('p');
    text.textContent = message;
    empty.appendChild(text);
    document.getElementById('rage-wall-grid').replaceChildren(empty);
  }
}

window.rageTranslator = new RageTranslator();
