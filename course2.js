/**
 * -------------------------------------------------------------
 * COURSE 2: MEDIA LITERACY & FACT CHECKING
 * -------------------------------------------------------------
 */

class Course2 {
  constructor() {
    this.currentSection = 0;
    this.selectedCoffeeOption = null;
    
    // News Stance Highlighter State
    this.selectedSentences = new Set();
    this.newsBiasedSentences = ['s2', 's4', 's5']; // Biased sentences in the text
    this.isNewsVerified = false;

    // Rumor Buster Data
    this.rumors = [
      {
        text: "「重要安全警告！最近千萬不要打開名叫『2026台灣櫻花祭照片』的LINE網頁連結，這是一個最新被發現的超強木馬病毒，一旦點開會瞬間燒毀手機主機板，並偷光你銀行帳戶！目前各大新聞台已經播出！請立即轉傳給你的所有親友！」",
        type: "virus",
        image: "assets/online_fraud.jpg",
        desc: "這是典型的【警告病毒型】謠言。通常警告你最近有什麼新病毒、警告你別開某些信，藉此引發大眾的轉傳焦慮。事實上，點擊網頁連結不可能導致實體手機主機板被『燒毀』。若有疑慮應上官方防毒網站查詢，切勿恐慌轉發。"
      },
      {
        text: "「緊急轉傳求救！住在南投偏鄉山區的8歲小娟，因為不幸罹患罕見骨癌，家中極度貧寒繳不起龐大醫藥費，爸爸又因車禍癱瘓臥床。請大家發揮愛心幫忙轉發此求助訊息，每轉發一次，LINE基金會與騰訊公司就會自動捐款0.5元。讓我們一起集氣做善事！」",
        type: "pity",
        image: "assets/media_literacy.jpg",
        desc: "這是典型的【憐憫型】謠言。利用人們同情弱者、想做善事的心態，編造悽慘故事。事實上，LINE或通訊軟體並『沒有』每轉發一次就捐錢的統計與撥款機制。若真想捐款，應透過政府立案之慈善機構，不隨意轉傳來歷不明的求助訊息。"
      },
      {
        text: "「太划算啦！為了慶祝中秋節暨雙十國慶，點擊下方連結加入活動官方客服好友，即可免費下載整套價值300元的永久限時LINE人氣貼圖！數量有限，送完為止，快分享給10位好友領取！」",
        type: "greed",
        image: "assets/online_fraud.jpg",
        desc: "這是常見的【貪心型】謠言（通常也是釣魚點數詐騙）。利用人們貪小便宜的心理誘騙轉傳。點擊該連結通常是引導加入詐騙假帳號，或竊取你的個人資料與LINE綁定帳號。遇到『免費送貼圖』的活動，務必上LINE官方貼圖小舖核實。"
      },
      {
        text: "「驚爆！根據美國國家健康中心的最新報告，每天早上空腹喝一杯冰的『純蘋果醋』，就能在一個月內殺死體內99%的癌細胞，並排出體內8公斤老舊宿便與毒素。很多西醫都不會告訴你這個秘密！為了親人健康，請趕快轉發給身邊的親人！」",
        type: "terror",
        image: "assets/media_literacy.jpg",
        desc: "這是經典的【恐怖與偏方型】謠言。利用對癌症的恐懼以及對醫學偏方的盲信。空腹喝大量純醋不僅不能治癒癌症，反而可能造成嚴重的胃部損傷。任何健康資訊應諮詢合格醫師，勿信偏方延誤治療。"
      }
    ];
    this.rumorIndex = 0;
    this.rumorAnswers = []; // Save true/false scores

    // Fact Check Simulator Mock Database
    this.factDb = {
      "咖啡": [
        {
          claim: "網傳：『每天喝黑咖啡能加速新陳代謝並完全防癌，甚至可以取代部分止痛藥物…』",
          verdict: "部分錯誤",
          verdictClass: "partial",
          author: "台灣事實查核中心",
          date: "2026年05月10日",
          desc: "部分屬實。咖啡因確實具有短暫提神與加強運動表現的效果，部分止痛藥也確實加入咖啡因作為輔助成分。然而， claims 每天喝咖啡就能『完全防癌』缺乏臨床依據。敏感族群攝取過多咖啡因會引發失眠、手抖、心跳過快或骨質流失，建議適量攝取。"
        }
      ],
      "醋": [
        {
          claim: "網傳：『空腹喝冰的蘋果醋，可在一個月內殺死99%癌細胞並排除宿便…』",
          verdict: "錯誤",
          verdictClass: "fake",
          author: "MyGoPen 麥擱騙",
          date: "2026年06月02日",
          desc: "完全錯誤。喝冰醋無法治癒或殺死體內癌細胞，且『排出8公斤毒素』的說法並無醫學根據。相反地，空腹喝酸度過高的醋，容易引發食道刺激、胃酸過多、急慢性胃炎與胃潰瘍，有病痛應尋求專業醫師診治。"
        }
      ],
      "地震防震": [
        {
          claim: "網傳：『今晚某地將發生芮氏規模 9.0 大地震，請大家提早準備逃生…』",
          verdict: "錯誤",
          verdictClass: "fake",
          author: "交通部中央氣象署",
          date: "2026年04月15日",
          desc: "完全錯誤。目前的科學技術尚無法精準預測地震發生的確切時間、地點與規模。此傳聞為未經查證的捏造謠言。隨意轉傳此類不實天災預警，引發公共恐慌，可能違反《社會秩序維護法》第63條第1項第5款，面臨拘留或最高三萬元罰鍰。"
        }
      ],
      "免費貼圖": [
        {
          claim: "網傳：『慶祝節日點擊連結加入官方好友，可免費領取永久LINE貼圖…』",
          verdict: "錯誤",
          verdictClass: "fake",
          author: "台灣事實查核中心 & MyGoPen",
          date: "2026年07月01日",
          desc: "完全錯誤。此為常見之『山寨LINE好友活動』詐騙。此類不實訊息多由不法自媒體或詐騙集團創立，目的在於收集用戶名單、竊取通訊錄，甚至在對話中實施點數、金融詐騙。LINE官方貼圖活動均會在LINE貼圖小舖或官方公告進行，請勿點選來路不明的連結。"
        }
      ]
    };
    
    this.hasUsedSearch = false;
  }

  start() {
    this.switchSection(0);
    this.initCoffeeQuiz();
    this.initNewsAnalysis();
    this.initRumorBuster();
    this.initFactSearch();
  }

  switchSection(idx) {
    this.currentSection = idx;
    
    // Update sidebar items UI
    const steps = document.querySelectorAll('#c2-steps .step-item');
    steps.forEach((step, i) => {
      if (i === idx) step.classList.add('active');
      else step.classList.remove('active');
    });

    // Toggle panes
    document.querySelectorAll('#view-course-2 .pane-section').forEach((pane, i) => {
      if (i === idx) pane.classList.add('active');
      else pane.classList.remove('active');
    });
  }

  // -----------------------------------------------------------
  // SECTION 1: COFFEE COMPARISON LOGIC
  // -----------------------------------------------------------
  initCoffeeQuiz() {
    this.selectedCoffeeOption = null;
    this.wrongCoffee = false;
    document.getElementById('coffee-feedback-box').classList.add('hidden');
    
    // Reset options styling
    document.querySelectorAll('.coffee-opt-btn').forEach(btn => {
      btn.className = "coffee-opt-btn";
      btn.style.pointerEvents = 'auto';
    });
  }

  answerCoffeeQuiz(optId) {
    this.selectedCoffeeOption = optId;
    
    const btns = document.querySelectorAll('.coffee-opt-btn');
    btns.forEach(btn => btn.style.pointerEvents = 'none');

    // Option 1 (A) is correct
    const isCorrect = optId === 1;

    const correctBtn = btns[0];
    correctBtn.classList.add('correct');
    
    if (!isCorrect) {
      btns[optId - 1].classList.add('wrong');
    }

    const fb = document.getElementById('coffee-feedback-box');
    fb.className = 'coffee-feedback';
    
    if (isCorrect) {
      fb.classList.add('correct');
    } else {
      fb.classList.add('wrong');
      this.wrongCoffee = true;
    }

    const explanation = `
      <strong>解析：</strong><br>
      文章 A 著重於渲染咖啡的提神、減肥等健康與運動好處，這非常符合【咖啡豆進口商】希望促銷商品、提高買氣的商業宣傳立場；<br>
      文章 B 則著重於警告儲存與攝取咖啡因帶來的焦慮、失眠、鈣流失甚至呼吸困難等副作用，這非常符合【心臟內科醫學會】提醒慢性病患與敏感族群適量攝取、以健康為出發點的醫學防護立場。<br>
      在這個例子中，同樣是探討咖啡因，訊息製造者會因為商業利益或背景立場，<strong>『只呈現對自己有利或他們希望你看到的局部資訊』</strong>。這就是我們在接收媒體訊息時，必須學會媒體識讀、思考訊息背後立場的原因！
    `;

    fb.querySelector('.feedback-desc').innerHTML = explanation;
    fb.classList.remove('hidden');

    // complete section
    app.completeSection(2, 0);

    // Auto add next button
    setTimeout(() => {
      // Show dynamic next button in feedback box
      if (!fb.querySelector('.action-btn')) {
        const nextBtn = document.createElement('button');
        nextBtn.className = 'action-btn';
        nextBtn.style.marginTop = '1rem';
        nextBtn.innerHTML = `進入下一個單元：新聞立場剖析 <i class="fa-solid fa-arrow-right"></i>`;
        nextBtn.onclick = () => this.switchSection(1);
        fb.appendChild(nextBtn);
      }
    }, 1500);
  }

  // -----------------------------------------------------------
  // SECTION 2: NEWS STANDPOINT HIGHLIGHTER LOGIC
  // -----------------------------------------------------------
  initNewsAnalysis() {
    this.selectedSentences.clear();
    this.isNewsVerified = false;
    this.wrongNewsHighlights = [];
    document.getElementById('news-feedback-box').classList.add('hidden');
    document.getElementById('news-found-count').innerText = 0;
    
    const sentences = document.querySelectorAll('.news-sentence');
    sentences.forEach(span => {
      span.className = "news-sentence";
      span.onclick = () => this.toggleSentenceHighlight(span.getAttribute('data-id'));
    });
    
    document.getElementById('btn-submit-news-analysis').classList.remove('hidden');
  }

  toggleSentenceHighlight(id) {
    if (this.isNewsVerified) return; // Disable after submission

    const span = document.querySelector(`.news-sentence[data-id="${id}"]`);
    if (this.selectedSentences.has(id)) {
      this.selectedSentences.delete(id);
      span.classList.remove('selected');
    } else {
      this.selectedSentences.add(id);
      span.classList.add('selected');
    }

    // Update counter
    document.getElementById('news-found-count').innerText = this.selectedSentences.size;
  }

  verifyNewsAnalysis() {
    this.isNewsVerified = true;
    
    let correctCount = 0;
    const sentences = document.querySelectorAll('.news-sentence');
    
    const missed = [];
    const overSelected = [];
    
    sentences.forEach(span => {
      const id = span.getAttribute('data-id');
      const isBiased = this.newsBiasedSentences.includes(id);
      const isSelected = this.selectedSentences.has(id);

      span.className = "news-sentence"; // reset
      
      if (isBiased) {
        if (isSelected) {
          span.classList.add('correct-highlight'); // correctly identified
          correctCount++;
        } else {
          span.classList.add('missed-highlight'); // missed bias
          missed.push(id.replace('s', '句'));
        }
      } else {
        if (isSelected) {
          span.style.background = "rgba(239, 71, 111, 0.1)"; // selected normal sentence by mistake
          overSelected.push(id.replace('s', '句'));
        }
      }
    });

    if (missed.length > 0 || overSelected.length > 0) {
      this.wrongNewsHighlights = [];
      if (missed.length > 0) this.wrongNewsHighlights.push("漏選:" + missed.join(','));
      if (overSelected.length > 0) this.wrongNewsHighlights.push("多選:" + overSelected.join(','));
    } else {
      this.wrongNewsHighlights = [];
    }

    const fb = document.getElementById('news-feedback-box');
    fb.className = 'news-feedback';

    const isAllCorrect = correctCount === this.newsBiasedSentences.length && this.selectedSentences.size === this.newsBiasedSentences.length;

    if (isAllCorrect) {
      fb.classList.add('success');
      fb.querySelector('.feedback-status').innerHTML = `<i class="fa-regular fa-circle-check"></i> 分析非常精準！`;
    } else {
      fb.querySelector('.feedback-status').innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> 發現了偏頗盲點！`;
    }

    fb.querySelector('.feedback-desc').innerHTML = `
      <strong>偏頗字句分析解析：</strong><br>
      你找到了 <strong>${correctCount} / 3</strong> 個帶有主觀立場的偏頗字句。<br>
      這篇報導中以下三個句子使用了強烈的情感詞彙與主觀臆斷，而非客觀中立的新聞事實：
      <ul>
        <li>1. <em>『無懼烈日…展現了捍衛勞動權益的無比堅毅決心』</em>：使用煽情詞彙塑造成勞方英勇不屈的形象。</li>
        <li>2. <em>『長榮航空公司在這次協商過程中的頑固與蠻橫，就像橫行霸道的螃蟹一樣，嚴重踐踏勞工的基本尊嚴』</em>：以負面形容詞（頑固、蠻橫、踐踏）人身攻擊與污名化資方，喪失新聞客觀度。</li>
        <li>3. <em>『此案充分展現了財團在權力傲慢下的惡劣行徑』</em>：使用定性偏見性詞彙（權力傲慢、惡劣行徑）直接引導讀者進行批判。</li>
      </ul>
      <strong>媒體識讀思維：</strong><br>
      如果我們每天只看單一自媒體或特定立場的報導，就會把這些包裝過的主觀臆斷當作事情全貌。媒體識讀的核心正是：<strong>『檢視訊息背後的意圖與立場，多方交叉對比不同觀點，維持自身獨立思考能力。』</strong>
    `;
    
    fb.classList.remove('hidden');
    document.getElementById('btn-submit-news-analysis').classList.add('hidden');

    // Complete section
    app.completeSection(2, 1);

    // Auto add next button
    setTimeout(() => {
      if (!fb.querySelector('.action-btn')) {
        const nextBtn = document.createElement('button');
        nextBtn.className = 'action-btn';
        nextBtn.style.marginTop = '1rem';
        nextBtn.innerHTML = `進入下一個單元：網路謠言防衛戰 <i class="fa-solid fa-arrow-right"></i>`;
        nextBtn.onclick = () => this.switchSection(2);
        fb.appendChild(nextBtn);
      }
    }, 1500);
  }

  // -----------------------------------------------------------
  // SECTION 3: RUMOR BUSTER LOGIC
  // -----------------------------------------------------------
  initRumorBuster() {
    this.rumorIndex = 0;
    this.rumorAnswers = [];
    this.rumorSelections = [];
    this.wrongRumorsList = [];
    this.showRumor();
  }

  showRumor() {
    const r = this.rumors[this.rumorIndex];
    document.getElementById('rumor-message-text').innerText = r.text;

    // Show rumor image if available
    const imgBox = document.getElementById('rumor-image-box');
    const imgEl = document.getElementById('rumor-img');
    if (r.image) {
      imgEl.src = r.image;
      imgBox.classList.remove('hidden');
    } else {
      imgBox.classList.add('hidden');
    }

    // Reset checkboxes
    document.getElementById('chk-source').checked = false;
    document.getElementById('chk-author').checked = false;
    document.getElementById('chk-time').checked = false;
    document.getElementById('chk-content').checked = false;
    document.getElementById('chk-stance').checked = false;

    this.updateChecklist();

    // Reset feedback
    document.getElementById('rumor-feedback-box').classList.add('hidden');
    
    // Enable buttons
    document.querySelectorAll('.rumor-type-btn').forEach(btn => {
      btn.className = 'rumor-type-btn';
      btn.style.pointerEvents = 'auto';
    });
  }

  updateChecklist() {
    const checks = [
      document.getElementById('chk-source').checked,
      document.getElementById('chk-author').checked,
      document.getElementById('chk-time').checked,
      document.getElementById('chk-content').checked,
      document.getElementById('chk-stance').checked
    ];

    const validCount = checks.filter(Boolean).length;
    document.getElementById('chk-valid-count').innerText = validCount;

    const conclusionText = document.getElementById('chk-conclusion-text');
    if (validCount === 5) {
      conclusionText.className = "text-green";
      conclusionText.innerText = "此訊息要素完整，可信度較高。";
    } else if (validCount >= 3) {
      conclusionText.className = "text-purple";
      conclusionText.innerText = "資訊不夠完整，應謹慎求證，不急著分享。";
    } else {
      conclusionText.className = "text-red";
      conclusionText.innerText = "此訊息要素極度缺漏，高機率為謠言，絕不轉發！";
    }
  }

  selectRumorType(type) {
    const r = this.rumors[this.rumorIndex];
    const isCorrect = r.type === type;
    this.rumorAnswers.push(isCorrect);
    this.rumorSelections.push(type);
    if (!isCorrect) {
      this.wrongRumorsList.push(`謠言${this.rumorIndex + 1}(選了${type})`);
    }

    const btns = document.querySelectorAll('.rumor-type-btn');
    btns.forEach(btn => btn.style.pointerEvents = 'none');

    // Highlight correct & user selection
    const types = ['terror', 'pity', 'greed', 'virus', 'conspiracy'];
    const correctIdx = types.indexOf(r.type);
    const chosenIdx = types.indexOf(type);

    btns[correctIdx].classList.add('correct');
    if (!isCorrect) {
      btns[chosenIdx].classList.add('wrong');
    }

    const fb = document.getElementById('rumor-feedback-box');
    fb.className = 'rumor-feedback';

    if (isCorrect) {
      fb.classList.add('correct');
      fb.querySelector('.feedback-status').innerHTML = `<i class="fa-regular fa-circle-check"></i> 判斷正確！`;
    } else {
      fb.classList.add('wrong');
      fb.querySelector('.feedback-status').innerHTML = `<i class="fa-regular fa-circle-xmark"></i> 判斷錯誤！`;
    }

    fb.querySelector('.feedback-desc').innerText = r.desc;
    fb.classList.remove('hidden');

    const nextBtn = document.getElementById('btn-next-rumor');
    if (this.rumorIndex === this.rumors.length - 1) {
      nextBtn.innerHTML = `進入事實查核模擬 <i class="fa-solid fa-circle-arrow-right"></i>`;
    } else {
      nextBtn.innerHTML = `分析下一則謠言 <i class="fa-solid fa-arrow-right"></i>`;
    }
  }

  nextRumor() {
    if (this.rumorIndex < this.rumors.length - 1) {
      this.rumorIndex++;
      this.showRumor();
    } else {
      // Completed Rumor section
      app.completeSection(2, 2);
      
      // Check for perfect rumor-buster score
      if (this.rumorAnswers.every(ans => ans === true)) {
        app.unlockAchievement(3); // Unlock "謠言終結者"
      }
      
      this.switchSection(3); // auto advance to section 3 (Simulator)
    }
  }

  // -----------------------------------------------------------
  // SECTION 4: GOOGLE FACT CHECK SIMULATOR LOGIC
  // -----------------------------------------------------------
  initFactSearch() {
    this.hasUsedSearch = false;
    document.getElementById('sim-search-input').value = '';
    
    // Clear results
    document.getElementById('sim-results').innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-search-minus"></i>
        <p>輸入關鍵字或點擊上方熱門詞以模擬查詢事實查核資料庫</p>
      </div>
    `;
    
    document.getElementById('c2-completion-box').classList.add('hidden');
  }

  setSearchInput(val) {
    document.getElementById('sim-search-input').value = val;
    this.runSearch();
  }

  handleSearchKey(e) {
    if (e.key === 'Enter') {
      this.runSearch();
    }
  }

  runSearch() {
    const input = document.getElementById('sim-search-input').value.trim();
    if (!input) return;

    this.hasUsedSearch = true;
    const resultsContainer = document.getElementById('sim-results');
    resultsContainer.innerHTML = ''; // Clear

    // Try to match keyword in database
    let matches = [];
    Object.keys(this.factDb).forEach(key => {
      if (input.includes(key) || key.includes(input)) {
        matches = matches.concat(this.factDb[key]);
      }
    });

    if (matches.length > 0) {
      matches.forEach(m => {
        const item = document.createElement('div');
        item.className = 'sim-result-item';
        item.innerHTML = `
          <div class="result-claim">${m.claim}</div>
          <div class="result-meta">
            <span><strong>查核機構：</strong>${m.author}</span>
            <span><strong>發布日期：</strong>${m.date}</span>
          </div>
          <div class="result-verdict-box">
            <span class="verdict-label">查核判定：</span>
            <span class="verdict-badge ${m.verdictClass}">${m.verdict}</span>
          </div>
          <div class="result-explanation" style="margin-top: 0.5rem;">
            ${m.desc}
          </div>
        `;
        resultsContainer.appendChild(item);
      });
      
      // Auto complete the whole course 2
      app.completeSection(2, 3);
      
      // Show completion screen
      setTimeout(() => {
        document.getElementById('c2-completion-box').classList.remove('hidden');
        window.scrollTo({
          top: document.getElementById('c2-completion-box').offsetTop - 100,
          behavior: 'smooth'
        });
      }, 1000);

    } else {
      resultsContainer.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-circle-question"></i>
          <p>模擬資料庫中沒有關於『${input}』的闢謠報告。</p>
          <p style="margin-top: 4px; font-size: 0.75rem;">請嘗試搜尋熱門關鍵字：<strong>「咖啡」</strong>、<strong>「醋」</strong>、<strong>「地震防震」</strong>或<strong>「免費貼圖」</strong>。</p>
        </div>
      `;
    }
  }

  getWrongAnswersReport() {
    let reports = [];
    if (this.wrongCoffee) {
      reports.push("咖啡立場題選錯");
    }
    if (this.wrongNewsHighlights && this.wrongNewsHighlights.length > 0) {
      reports.push("新聞高亮有錯(" + this.wrongNewsHighlights.join('; ') + ")");
    }
    if (this.wrongRumorsList && this.wrongRumorsList.length > 0) {
      reports.push("謠言判定錯：" + this.wrongRumorsList.join(', '));
    }
    return reports.join('; ') || "全部答對！";
  }

  getQuestionResults() {
    const selectedNews = Array.from(this.selectedSentences || []).sort();
    const correctNews = this.newsBiasedSentences.slice().sort();
    const newsCorrect = selectedNews.length === correctNews.length && selectedNews.every((id, index) => id === correctNews[index]);
    const rumorResults = this.rumors.map((item, index) => ({
      id: `c2-rumor-${index + 1}`,
      label: `謠言 ${index + 1}：${item.text.slice(0, 30)}`,
      correct: Boolean(this.rumorAnswers?.[index]),
      selected: this.rumorSelections?.[index] || '',
      correctAnswer: item.type
    }));
    return [
      {
        id: 'c2-coffee-1',
        label: '媒體立場：咖啡文章的訊息來源',
        correct: this.selectedCoffeeOption === 1,
        selected: String(this.selectedCoffeeOption || ''),
        correctAnswer: '1'
      },
      {
        id: 'c2-news-1',
        label: '新聞偏頗：找出全部主觀立場字句',
        correct: newsCorrect,
        selected: selectedNews.join(','),
        correctAnswer: correctNews.join(',')
      },
      ...rumorResults
    ];
  }

  getScorePercent() {
    const results = this.getQuestionResults();
    return Math.round(results.filter(item => item.correct).length / results.length * 100);
  }
}

// Initializing C2 Controller
window.course2 = new Course2();
