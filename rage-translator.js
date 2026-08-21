class RageTranslator {
  constructor() {
    this.selectedCase = '';
    this.pollTimer = null;
    this.scenarios = {
      A: { icon: '🎮', title: '遊戲隊友失誤', short: '連續送頭', original: '隊友是腦殘嗎？不會玩就不要玩！' },
      B: { icon: '📚', title: '分組同學沒做事', short: '報告擺爛', original: '你真的很廢，什麼都不做只會裝死。' },
      C: { icon: '💬', title: '朋友已讀不回', short: '訊息沒回', original: '一直已讀不回是怎樣？你到底有沒有禮貌？' }
    };
    this.blockedWords = ['腦殘', '廢物', '垃圾', '智障', '白癡', '他媽', '靠北', '北七', '去死', '閉嘴', '賤人', '低能'];
    window.addEventListener('DOMContentLoaded', () => this.init());
  }

  init() {
    this.renderScenarioButtons();
    document.getElementById('rage-rewrite-input')?.addEventListener('input', () => this.validate());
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
  }

  validate() {
    const input = document.getElementById('rage-rewrite-input');
    const status = document.getElementById('rage-input-status');
    const submit = document.getElementById('rage-submit-btn');
    const text = input.value.trim();
    document.getElementById('rage-char-count').textContent = `${input.value.length} / 100`;
    const blocked = this.blockedWords.find(word => text.includes(word));
    if (!this.selectedCase) status.textContent = '請先選擇一個情境。';
    else if (text.length > 0 && text.length < 5) status.textContent = '再多寫一點，至少需要 5 個字。';
    else if (blocked) status.textContent = `內容仍有「${blocked}」等攻擊性用語，請換一種說法。`;
    else status.textContent = '';
    submit.disabled = !this.selectedCase || text.length < 5 || Boolean(blocked);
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
