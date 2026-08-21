/**
 * -------------------------------------------------------------
 * COURSE 1: IT SOCIAL ISSUES & SAFETY
 * -------------------------------------------------------------
 */

class Course1 {
  constructor() {
    this.currentSection = 0;
    
    // 1. Scenario Simulator Data
    this.scenarios = [
      {
        icon: '<i class="fa-solid fa-mobile-screen-button"></i>',
        title: "情境 1：不停滑手機的誘惑 (網路成癮)",
        desc: "你發現自己最近放學回家就一直滑手機，直到半夜兩三點。眼睛又乾又酸，脖子也常常痠痛，且隔天上課精神渙散。這時你該怎麼辦？",
        image: "assets/internet_addiction.jpg",
        options: [
          { text: "這是現代人的正常現象，大家都滑到很晚，不需要調整，繼續滑。", score: 0, feedback: "【不建議】長期低頭滑手機會對頸椎造成負擔，用眼過度更易引發乾眼症、飛蚊症等疾病，甚至造成社交焦慮與生活失衡。" },
          { text: "設定規律生活，吃飯、走路、運動時不用手機，並多參與現實生活人際互動。", score: 10, feedback: "【優秀！】養成良好科技產品使用習慣，定時休息並將生活重心轉移到實體活動（如運動、社團），能有效轉移網路依賴！" },
          { text: "直接把手機摔壞，強迫自己這輩子再也不接觸任何網路與科技產品。", score: 2, feedback: "【過於極端】科技是便利的工具，完全斷絕並不切實際，學會「健康、規律的管理與控制」才是長久之計。" }
        ]
      },
      {
        icon: '<i class="fa-solid fa-comments"></i>',
        title: "情境 2：鍵盤後面的傷害 (網路霸凌)",
        desc: "網路上有人開了一個匿名版，發文猛烈嘲笑你班上的某個同學。大家紛紛在底下按讚並轉發，甚至有人拉你一起留言起鬨。你會？",
        image: "assets/cyberbullying.jpg",
        options: [
          { text: "覺得有趣就順便按個讚或分享，反正又不是我帶頭寫的，無傷大雅。", score: 0, feedback: "【法律警告】按讚或分享形同霸凌共犯，對受害者造成二度傷害。意圖散布損害他人名譽之事者可構成《刑法》第310條誹謗罪！" },
          { text: "不關我的事，默默退出社群視而不見，也不想多管閒事。", score: 4, feedback: "【普通】雖然保護了自己，但受害同學依然需要協助。若可以的話，能提供更多積極援助會更好。" },
          { text: "不參與起鬨，主動關懷陪伴該同學，並協助向學校輔導室通報或向 iWIN 機構提出申訴。", score: 10, feedback: "【優秀！】給予溫暖陪伴，並主動尋求師長協助或通報「iWIN 網路內容防護機構」是面對霸凌最適當且溫暖的處理方式。" }
        ]
      },
      {
        icon: '<i class="fa-regular fa-star-half-stroke"></i>',
        title: "情境 3：惡意的一星評論 (濫用評論)",
        desc: "你聽說某家牛肉麵店老闆態度不好，你甚至沒去吃過，但為了好玩，你決定在 Google Map 上給該店洗了十個帳號的一星惡意造假負評。這會造成什麼後果？",
        image: "assets/media_literacy.jpg",
        options: [
          { text: "網路是言論自由的地方，我想怎麼寫就怎麼寫，店家不能拿我怎麼樣。", score: 0, feedback: "【法律警告】濫用評論造假，若指摘不實內容導致店家名譽或業績受損，同樣觸犯《刑法》第310條誹謗罪，需負起刑事與民事賠償責任。" },
          { text: "我只是一時好玩，而且評論可以增加店家的曝光率，沒什麼大不了的。", score: 2, feedback: "【不正確】惡意評論會損害店家聲譽，亦誤導其他消費者的購買決策。言論應建立在「客觀事實」而非個人情緒發洩。" },
          { text: "保持理性和友善發言，只針對自己實際消費的客觀事實進行真實評分，不人身攻擊。", score: 10, feedback: "【優秀！】善用評論應友善發言、保持理性，反面評價也應檢視，不造假、不洩漏個資，這才是良好的網路素養。" }
        ]
      },
      {
        icon: '<i class="fa-solid fa-user-group"></i>',
        title: "情境 4：面具下的網友 (網路交友)",
        desc: "在線上遊戲認識的網友對你非常溫柔體貼，還送你許多遊戲虛寶。今天他突然邀請你單獨去他家玩，還說要幫你保密，不能告訴父母。你會怎麼做？",
        image: "assets/online_dating.jpg",
        options: [
          { text: "他送我那麼多東西，一定是好人！我會依照約定瞞著父母，單獨前往他家。", score: 0, feedback: "【極度危險】網路世界真偽難辨，單獨赴約面臨極高的綁架、非法限制自由等安全隱患（涉及《刑法》第302條妨害自由罪）。" },
          { text: "拒絕私下單獨見面。如要見面，必先告知父母，且一定要結伴同行、選擇公開場合。", score: 10, feedback: "【優秀！】牢記網路交友安全守則：不輕易透露個資、避免單獨赴約，見面需遵守 APPLE 原則（Accompany 結伴、Proper 端莊、Public 公開、Leader 主導、Eat 注意飲食）。" },
          { text: "直接在網路上用極其難聽、充滿攻擊性的髒話辱罵對方，然後將他封鎖。", score: 3, feedback: "【不恰當】雖然警覺性高，但使用攻擊性或不雅言論也是網路失禮的行為。直接拒絕並封鎖，或向家長老師報告即可。" }
        ]
      },
      {
        icon: '<i class="fa-solid fa-money-bill-transfer"></i>',
        title: "情境 5：親友急需匯款？ (網路詐騙)",
        desc: "你收到好朋友在 LINE 上傳來的訊息：「我出車禍了急需醫藥費，你可以幫忙去超商買5000元遊戲點數，並拍照把序號傳給我嗎？拜託！下午就還你！」你會？",
        image: "assets/online_fraud.jpg",
        options: [
          { text: "既然是最好的朋友，二話不說，立刻用自己的零用錢去超商買點數傳過去。", score: 0, feedback: "【面臨受騙】這極可能是帳號被盜用的「遊戲點數詐騙」！一旦把序號密碼拍給對方，錢就再也拿不回來了。" },
          { text: "打電話報警，並上網把這件事公告出去，讓全校都知道他這個人很愛借錢。", score: 3, feedback: "【不合適】在未確認事實前，公開指控朋友會傷害其名譽。這只是朋友帳號被盜，並非他本人要借錢。" },
          { text: "保持警覺，立刻撥打 165 反詐騙專線，或透過電話、面對面等其他管道直接聯絡朋友本人確認。", score: 10, feedback: "【優秀！】遇到任何匯款、借錢或可疑簡訊，應落實「一聽二掛三查證」，直接與本人聯絡，或撥打「165 反詐騙專線」求助！" }
        ]
      },
      {
        icon: '<i class="fa-solid fa-mask"></i>',
        title: "情境 6：真假難辨的影片 (AI深偽/換臉)",
        desc: "網路上瘋傳一段某明星向粉絲借錢、語氣誠懇的影片。但有新聞指出這其實是利用 Deepfake 技術製作的「AI換臉與聲音仿造」。你對這項技術的法律和倫理限制看法是？",
        image: "assets/ai_deepfake.jpg",
        options: [
          { text: "AI技術真神奇，只要好玩，拿同學的臉合成搞笑影片分享給大家也是言論自由。", score: 0, feedback: "【法律警告】未經授權使用他人肖像營利或製造虚假內容，違反《肖像權》與《個資法》。若利用AI深偽進行詐欺，觸犯《刑法》第339-4條加重詐欺罪，最重可處7年有期徒刑！" },
          { text: "不盡信 AI 內容，不將 AI 用於非法用途，在 AI 工具中輸入資訊時避免輸入個資與機密。", score: 10, feedback: "【優秀！】良好的 AI 工具使用原則包括：不透露隱私與機密個資、審慎查證 AI 產出的內容、絕不用於非法或製造虚假影像。" },
          { text: "反正都是假的，以後網路上所有影片我都一律當作是 AI 偽造的，全部不相信。", score: 4, feedback: "【過於消極】保持合理的懷疑與思辨是好事，但不需要全盤否定。學會多方交叉比對、確認資訊來源才是健康的科技態度。" }
        ]
      },
      {
        icon: '<i class="fa-solid fa-bug"></i>',
        title: "情境 7：免費的盜版遊戲 (惡意程式)",
        desc: "你想玩一款熱門的付費遊戲，但不想花錢。你在論壇上看到有人分享「破解版/免安裝免費下載」的壓縮檔，但底下防毒軟體提示有木馬威脅。你會？",
        image: "assets/online_fraud.jpg",
        options: [
          { text: "破解版就是省錢！防毒軟體的警示都是誤報，關掉防毒軟體直接下載安裝。", score: 0, feedback: "【資安威脅】使用盜版軟體極易感染惡意程式（木馬、勒索軟體），導致個資外洩或系統癱瘓（涉及《刑法》第360條干擾電腦設備罪），且侵害智慧財產權。" },
          { text: "支持正版授權，從官方合法管道下載，並維持防毒軟體和系統的定期更新與掃描。", score: 10, feedback: "【優秀！】維護資安的良好習慣：不下載來歷不明檔案、不隨意點擊不明連結、定期變更密碼及備份，並安裝且更新防毒軟體。" },
          { text: "下載到同學的電腦上試運行，如果同學的電腦沒有中毒，我再複製到自己的電腦上玩。", score: 1, feedback: "【不可行且自私】這不僅將風險轉嫁給同學，且依然是在傳播並使用侵權的盜版軟體，不符合資訊倫理。" }
        ]
      }
    ];
    this.scenarioIndex = 0;
    this.scenarioScore = 0;

    // 2. PAPA Theory Data
    this.papaCases = [
      { text: "政府編列上億元預算，建置偏鄉學校的資訊硬體與校園網路設備，縮短數位落差。", type: "A_access", desc: "這屬於【資訊可及性 Accessibility】。每個人都應享有平等取得與使用資訊科技的權利，改善城鄉資訊不平等。" },
      { text: "抄襲、剽竊他人辛苦編寫的軟體程式碼，重製後作為自己的作品公開發布或營利。", type: "P_prop", desc: "這侵害了【資訊所有權 Property】。這涉及智慧財產權與著作權法，我們必須尊重創作者的作品產出。" },
      { text: "車輛駕駛完全依照 GPS 導航指示開車，但因為圖資錯誤，竟然一路開到深山荒野而受困。", type: "A_acc", desc: "這違反了【資訊準確性 Accuracy】。資訊提供者有義務確保資料的正確度，避免讓使用者權益因錯誤資訊而受損。" },
      { text: "駭客利用木馬病毒侵入受害者主機，暗中開啟對方的網路攝影機，監控並記錄私生活隱私。", type: "P", desc: "這嚴重侵害了【資訊隱私權 Privacy】。每個人都有權決定自己的個人資料與生活隱私是否被他人收集或處理。" },
      { text: "未經查證便在 LINE 群組隨意轉傳『某地發生大地震、核電廠輻射外洩』等謠言，造成居民恐慌。", type: "A_acc", desc: "這屬於【資訊準確性 Accuracy】。散布謠言足以影響公共安寧者，可能違反《社會秩序維護法》，甚至觸犯刑責。" },
      { text: "為同學拍攝搞笑照片，未取得同學同意，擅自將照片分享到公開的網路論壇讓大家點閱評論。", type: "P", desc: "這侵害了【資訊隱私權 Privacy】。涉及肖像權與個人資料保護法，未取得當事人同意，不可隨意使用或傳播其個資。" },
      { text: "在網路上非法下載並使用未授權的作業系統或文書處理軟體破解檔。", type: "P_prop", desc: "這侵害了【資訊所有權 Property】。使用盜版軟體即侵害了他人的著作權，會受到智慧財產相關法律的制裁。" },
      { text: "開展偏鄉圖書與行動科技數位載具借用服務，讓偏遠山區的學童能透過平板看電子書。", type: "A_access", desc: "這屬於【資訊可及性 Accessibility】。旨在確保不同地區、背景的人，都有公平接觸數位學習資源的管道。" }
    ];
    this.papaIndex = 0;
    this.papaCorrectCount = 0;
    this.papaGameAnswers = []; // Save user answers to check for perfect score

    // 3. Quiz MCQ Data
    this.quizQuestions = [
      {
        question: "1. 網路交友跨越時空限制，風氣也隨著網路普及而盛行。下列關於網路交友時的心態與認知，何者正確？",
        options: [
          "(A) 只有笨蛋才會被交友詐騙，聰明的人不會受到影響",
          "(B) 結交新朋友時應開誠佈公，提供真實個資以示誠意",
          "(C) 為了避免被詐騙，應該使用假資料、假帳號來交友",
          "(D) 要有「害人之心不可有、防人之心不可無」的認知"
        ],
        correct: 3,
        desc: "答案是 (D)。網路交友應保持戒備，不輕易透露真實個資，見面遵守安全防護原則，切勿過度信任陌生網友。"
      },
      {
        question: "2. 在網站上看到一篇惡意批評、用詞偏激的某藝人負面文章，我們應該怎麼做比較恰當？",
        options: [
          "(A) 留言加入批評的行列",
          "(B) 審慎判斷文章內容的真實性，不隨意亂傳",
          "(C) 不管文章的內容寫什麼，一律先按讚分享",
          "(D) 趕快轉發給朋友，讓大家知道這位藝人的真面目"
        ],
        correct: 1,
        desc: "答案是 (B)。「謠言止於智者」，不輕易轉發未經證實的訊息。惡意留言或盲目分享可能成為誹謗罪的共犯。"
      },
      {
        question: "3. 若收到網路霸凌的訊息或遭遇不當對待時，下列哪一種處理方式不恰當？",
        options: [
          "(A) 躲在房間裡自怨自艾，不與任何人接觸",
          "(B) 報告學校輔導室或導師，尋求輔導與協助",
          "(C) 關閉霸凌者與自己的聯繫管道，避免與他們持續對話",
          "(D) 將霸凌的圖文等內容截圖存證，並通報「iWIN 網路內容防護機構」"
        ],
        correct: 0,
        desc: "答案是 (A)。面對網路霸凌不應獨自承受。正確做法是截圖存證、關閉通訊管道、向親友師長求助，或向 iWIN 機構提出申訴。"
      },
      {
        question: "4. 若收到好朋友傳來的通訊軟體訊息，說目前有急事、想要請你幫忙匯款或借錢，下列何種作法較好？",
        options: [
          "(A) 既然是朋友，二話不說馬上匯款",
          "(B) 這一定是詐騙，馬上打電話報警",
          "(C) 網路上真偽難辨，當作沒看到就好",
          "(D) 利用其他管道聯絡朋友本人，確認訊息真偽"
        ],
        correct: 3,
        desc: "答案是 (D)。通報帳號常有被盜用的風險，收到借錢或購買點數的要求，必須藉由電話或當面聯絡朋友本人核實。"
      },
      {
        question: "5. 當我們接到疑似詐騙電話，或對可疑的中獎、扣款通知簡訊有疑慮時，可撥打下列哪一個電話協助求證？",
        options: [
          "(A) 165",
          "(B) 168",
          "(C) 1980",
          "(D) 1995"
        ],
        correct: 0,
        desc: "答案是 (A)。「165」是內政部警政署的國家反詐騙專線。註：1980為張老師輔導專線，1995為生命線求救專線。"
      }
    ];
    this.quizIndex = 0;

    // Quiz Matching Game Data (Behavior -> Law/Penalty)
    this.matchPairs = [
      { id: "m1", text: "意圖散布於眾，而指摘或傳述足以毀損他人名譽之事者", matchId: "law1" },
      { id: "m2", text: "以非法方法，剝奪人之行動自由者 (如網友見面誘拐囚禁)", matchId: "law2" },
      { id: "m3", text: "意圖為自己不法之所有，以詐術使人將本人之物交付者", matchId: "law3" },
      { id: "m4", text: "以電腦合成(如AI換臉)不實影像或聲音等方法犯詐欺罪者", matchId: "law4" },
      { id: "m5", text: "無故以電腦程式或其他電磁方式干擾他人電腦設備，致損害者", matchId: "law5" }
    ];
    this.lawOptions = [
      { id: "law1", text: "誹謗罪 (刑法第310條)" },
      { id: "law2", text: "剝奪他人行動自由罪 (刑法第302條)" },
      { id: "law3", text: "普通詐欺罪 (刑法第339條)" },
      { id: "law4", text: "加重詐欺罪 (刑法第339-4條)" },
      { id: "law5", text: "干擾電腦與設備罪 (刑法第360條)" }
    ];
    this.selectedMatchSource = null;
    this.selectedMatchTarget = null;
    this.userMatchAnswers = {}; // Map of sourceId -> targetId
  }

  start() {
    this.switchSection(0);
    this.initScenario();
    this.initPapaGame();
    this.initQuiz();
  }

  switchSection(idx) {
    this.currentSection = idx;
    
    // Update sidebar items UI
    const steps = document.querySelectorAll('#c1-steps .step-item');
    steps.forEach((step, i) => {
      if (i === idx) step.classList.add('active');
      else step.classList.remove('active');
    });

    // Toggle panes
    document.querySelectorAll('#view-course-1 .pane-section').forEach((pane, i) => {
      if (i === idx) pane.classList.add('active');
      else pane.classList.remove('active');
    });
  }

  // -----------------------------------------------------------
  // SECTION 1: SCENARIO SIMULATOR LOGIC
  // -----------------------------------------------------------
  initScenario() {
    this.scenarioIndex = 0;
    this.scenarioScore = 0;
    this.wrongScenarios = [];
    this.scenarioAnswers = [];
    this.showScenario();
  }

  showScenario() {
    const scen = this.scenarios[this.scenarioIndex];
    document.getElementById('scen-current').innerText = this.scenarioIndex + 1;
    document.getElementById('scen-total').innerText = this.scenarios.length;
    document.getElementById('scen-icon').innerHTML = scen.icon;
    document.getElementById('scen-title').innerText = scen.title;
    document.getElementById('scen-desc').innerText = scen.desc;

    // Show scenario image if available
    const imgBox = document.getElementById('scen-image-box');
    const imgEl = document.getElementById('scen-img');
    if (scen.image) {
      imgEl.src = scen.image;
      imgBox.classList.remove('hidden');
    } else {
      imgBox.classList.add('hidden');
    }

    const optionsContainer = document.getElementById('scen-options');
    optionsContainer.innerHTML = '';
    
    scen.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'scen-opt-btn';
      btn.innerHTML = `
        <span class="opt-marker">${String.fromCharCode(65 + idx)}</span>
        <span>${opt.text}</span>
      `;
      btn.onclick = () => this.selectScenarioOption(idx);
      optionsContainer.appendChild(btn);
    });

    // Reset feedback
    document.getElementById('scen-feedback').classList.add('hidden');
    optionsContainer.style.pointerEvents = 'auto';
  }

  selectScenarioOption(optIdx) {
    const scen = this.scenarios[this.scenarioIndex];
    const selected = scen.options[optIdx];
    this.scenarioScore += selected.score;
    this.scenarioAnswers.push({ selected: optIdx, correct: selected.score === 10 });

    const optionsContainer = document.getElementById('scen-options');
    optionsContainer.style.pointerEvents = 'none';

    // Highlight chosen option
    const btns = optionsContainer.querySelectorAll('.scen-opt-btn');
    btns.forEach((btn, idx) => {
      if (idx === optIdx) {
        btn.style.borderColor = selected.score === 10 ? 'var(--green)' : 'var(--red)';
        btn.style.background = selected.score === 10 ? 'rgba(74, 222, 128, 0.08)' : 'rgba(239, 71, 111, 0.08)';
      }
    });

    const feedbackBox = document.getElementById('scen-feedback');
    feedbackBox.className = 'scenario-feedback';
    
    if (selected.score === 10) {
      feedbackBox.classList.add('correct');
      feedbackBox.querySelector('.feedback-status').innerText = '決策正確！';
    } else {
      feedbackBox.classList.add('wrong');
      feedbackBox.querySelector('.feedback-status').innerText = '決策存有風險！';
      this.wrongScenarios.push(`情境${this.scenarioIndex + 1}(選了${String.fromCharCode(65 + optIdx)})`);
    }
    
    feedbackBox.querySelector('.feedback-text').innerText = selected.feedback;
    feedbackBox.classList.remove('hidden');

    const nextBtn = document.getElementById('btn-next-scen');
    if (this.scenarioIndex === this.scenarios.length - 1) {
      nextBtn.innerHTML = `完成情境模擬挑戰 <i class="fa-solid fa-flag-checkered"></i>`;
    } else {
      nextBtn.innerHTML = `下一步 <i class="fa-solid fa-arrow-right"></i>`;
    }
    
    nextBtn.onclick = () => this.nextScenario();
  }

  nextScenario() {
    if (this.scenarioIndex < this.scenarios.length - 1) {
      this.scenarioIndex++;
      this.showScenario();
    } else {
      // Completed Scenario section
      app.completeSection(1, 0); // complete section 0
      this.switchSection(1); // auto advance to section 1
    }
  }

  // -----------------------------------------------------------
  // SECTION 2: PAPA THEORY GAME LOGIC
  // -----------------------------------------------------------
  initPapaGame() {
    this.papaIndex = 0;
    this.papaCorrectCount = 0;
    this.papaGameAnswers = [];
    this.papaSelections = [];
    this.wrongPapaCases = [];
    this.showPapaCase();
  }

  showPapaCase() {
    const item = this.papaCases[this.papaIndex];
    document.getElementById('papa-progress').innerText = `${this.papaIndex + 1}/${this.papaCases.length}`;
    document.getElementById('papa-correct').innerText = this.papaCorrectCount;
    document.getElementById('papa-case-text').innerText = item.text;
    document.getElementById('papa-game-feedback').classList.add('hidden');
    
    // Reset target buttons styling
    const btns = document.querySelectorAll('.papa-target-btn');
    btns.forEach(btn => btn.style.pointerEvents = 'auto');
  }

  classifyPapa(chosenType) {
    const item = this.papaCases[this.papaIndex];
    const isCorrect = item.type === chosenType;
    this.papaGameAnswers.push(isCorrect);
    this.papaSelections.push(chosenType);
    
    if (isCorrect) {
      this.papaCorrectCount++;
    }

    const fb = document.getElementById('papa-game-feedback');
    fb.className = 'papa-feedback';
    
    if (isCorrect) {
      fb.classList.add('correct');
      fb.querySelector('#papa-feedback-title').innerHTML = `<i class="fa-regular fa-circle-check"></i> 分類正確！`;
    } else {
      fb.classList.add('wrong');
      fb.querySelector('#papa-feedback-title').innerHTML = `<i class="fa-regular fa-circle-xmark"></i> 分類錯誤！`;
      const typeNames = { 'P': 'Privacy隱私', 'A_acc': 'Accuracy準確', 'P_prop': 'Property所有', 'A_access': 'Accessibility可及' };
      fb.wrongLabel = typeNames[item.type] || item.type;
      this.wrongPapaCases.push(`PAPA案例${this.papaIndex + 1}(應為${fb.wrongLabel})`);
    }

    fb.querySelector('#papa-feedback-desc').innerText = item.desc;
    fb.classList.remove('hidden');

    // Disable targets during feedback
    const btns = document.querySelectorAll('.papa-target-btn');
    btns.forEach(btn => btn.style.pointerEvents = 'none');

    const nextBtn = fb.querySelector('button');
    if (this.papaIndex === this.papaCases.length - 1) {
      nextBtn.innerHTML = `進入知識評量測驗 <i class="fa-solid fa-circle-arrow-right"></i>`;
    } else {
      nextBtn.innerHTML = `下一個案例 <i class="fa-solid fa-arrow-right"></i>`;
    }
  }

  nextPapaCase() {
    if (this.papaIndex < this.papaCases.length - 1) {
      this.papaIndex++;
      this.showPapaCase();
    } else {
      // Completed PAPA section
      app.completeSection(1, 1); // complete section 1
      
      // Check for Perfect Score Badge
      if (this.papaGameAnswers.every(ans => ans === true)) {
        app.unlockAchievement(1); // Unlock "倫理大師"
      }
      
      this.switchSection(2); // auto advance to section 2 (Quiz)
    }
  }

  // -----------------------------------------------------------
  // SECTION 3: KNOWLEDGE QUIZ LOGIC
  // -----------------------------------------------------------
  initQuiz() {
    this.quizIndex = 0;
    this.selectedMatchSource = null;
    this.selectedMatchTarget = null;
    this.userMatchAnswers = {};
    this.wrongQuizMc = [];
    this.wrongMatchDetails = [];
    this.quizAnswers = [];
    this.showQuizQuestion();
  }

  showQuizQuestion() {
    // Hide feedback box
    document.getElementById('q-feedback').classList.add('hidden');

    if (this.quizIndex < this.quizQuestions.length) {
      // Show MCQ area, hide Match game area
      document.getElementById('quiz-mc-area').classList.remove('hidden');
      document.getElementById('quiz-match-area').classList.add('hidden');

      const q = this.quizQuestions[this.quizIndex];
      document.getElementById('q-current').innerText = this.quizIndex + 1;
      document.getElementById('q-total').innerText = this.quizQuestions.length + 1; // MCQ + 1 match question
      document.getElementById('q-text').innerText = q.question;

      const optsContainer = document.getElementById('q-options');
      optsContainer.innerHTML = '';
      optsContainer.style.pointerEvents = 'auto';

      q.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'q-opt-btn';
        btn.innerText = optText;
        btn.onclick = () => this.selectQuizOption(idx);
        optsContainer.appendChild(btn);
      });
    } else {
      // Last question: Show Drag/Click Matching Game
      document.getElementById('quiz-mc-area').classList.add('hidden');
      document.getElementById('quiz-match-area').classList.remove('hidden');
      
      document.getElementById('q-current').innerText = this.quizQuestions.length + 1;
      document.getElementById('q-total').innerText = this.quizQuestions.length + 1;

      this.renderMatchGame();
    }
  }

  selectQuizOption(optIdx) {
    const q = this.quizQuestions[this.quizIndex];
    const isCorrect = optIdx === q.correct;
    this.quizAnswers.push({ selected: optIdx, correct: isCorrect });
    
    const optsContainer = document.getElementById('q-options');
    optsContainer.style.pointerEvents = 'none';

    const btns = optsContainer.querySelectorAll('.q-opt-btn');
    btns.forEach((btn, idx) => {
      if (idx === q.correct) {
        btn.classList.add('correct');
      } else if (idx === optIdx) {
        btn.classList.add('wrong');
      }
    });

    const fbBox = document.getElementById('q-feedback');
    fbBox.className = 'quiz-feedback-box';
    
    if (isCorrect) {
      fbBox.classList.add('correct');
      fbBox.querySelector('#q-feedback-status').innerText = '回答正確！';
      fbBox.querySelector('i').className = 'fa-regular fa-circle-check';
    } else {
      fbBox.classList.add('wrong');
      fbBox.querySelector('#q-feedback-status').innerText = '回答錯誤！';
      fbBox.querySelector('i').className = 'fa-regular fa-circle-xmark';
      this.wrongQuizMc.push(`選擇第${this.quizIndex + 1}題`);
    }

    fbBox.querySelector('#q-feedback-desc').innerText = q.desc;
    fbBox.classList.remove('hidden');

    const nextBtn = document.getElementById('btn-next-q');
    nextBtn.onclick = () => this.nextQuizQuestion();
  }

  nextQuizQuestion() {
    this.quizIndex++;
    this.showQuizQuestion();
  }

  // Matching Game Renderer & Handlers
  renderMatchGame() {
    const sourcesContainer = document.getElementById('match-sources');
    const targetsContainer = document.getElementById('match-targets');

    sourcesContainer.innerHTML = '';
    targetsContainer.innerHTML = '';

    // Render Behavior items
    this.matchPairs.forEach(src => {
      const div = document.createElement('div');
      div.className = 'match-item';
      div.id = `src-${src.id}`;
      div.innerText = src.text;
      
      if (this.userMatchAnswers[src.id]) {
        div.classList.add('matched');
      } else {
        div.onclick = () => this.selectMatchItem('source', src.id);
      }
      
      sourcesContainer.appendChild(div);
    });

    // Render Law items
    this.lawOptions.forEach(trg => {
      const div = document.createElement('div');
      div.className = 'match-item';
      div.id = `trg-${trg.id}`;
      div.innerText = trg.text;
      
      const isAlreadyMatched = Object.values(this.userMatchAnswers).includes(trg.id);
      if (isAlreadyMatched) {
        div.classList.add('matched');
      } else {
        div.onclick = () => this.selectMatchItem('target', trg.id);
      }

      targetsContainer.appendChild(div);
    });

    // Check if submit button should show
    const matchedCount = Object.keys(this.userMatchAnswers).length;
    const submitBtn = document.getElementById('btn-submit-match');
    
    if (matchedCount === this.matchPairs.length) {
      submitBtn.classList.remove('hidden');
    } else {
      submitBtn.classList.add('hidden');
    }
  }

  selectMatchItem(type, id) {
    if (type === 'source') {
      // Toggle selection or select
      if (this.selectedMatchSource === id) {
        this.selectedMatchSource = null;
      } else {
        this.selectedMatchSource = id;
      }
    } else {
      if (this.selectedMatchTarget === id) {
        this.selectedMatchTarget = null;
      } else {
        this.selectedMatchTarget = id;
      }
    }

    // Refresh highlight classes
    document.querySelectorAll('.match-source-column .match-item').forEach(el => {
      el.classList.remove('selected');
      if (el.id === `src-${this.selectedMatchSource}`) el.classList.add('selected');
    });

    document.querySelectorAll('.match-target-column .match-item').forEach(el => {
      el.classList.remove('selected');
      if (el.id === `trg-${this.selectedMatchTarget}`) el.classList.add('selected');
    });

    // If both are selected, create temporary pairing
    if (this.selectedMatchSource && this.selectedMatchTarget) {
      this.userMatchAnswers[this.selectedMatchSource] = this.selectedMatchTarget;
      
      // Reset selections
      this.selectedMatchSource = null;
      this.selectedMatchTarget = null;

      // Re-render
      this.renderMatchGame();
    }
  }

  checkMatchAnswers() {
    let allCorrect = true;
    
    this.matchPairs.forEach(src => {
      const userLawMatched = this.userMatchAnswers[src.id];
      const srcEl = document.getElementById(`src-${src.id}`);
      const trgEl = document.getElementById(`trg-${userLawMatched}`);

      if (src.matchId === userLawMatched) {
        srcEl.className = "match-item matched";
        if (trgEl) trgEl.className = "match-item matched";
      } else {
        allCorrect = false;
        srcEl.className = "match-item match-error";
        srcEl.style.borderColor = "var(--red)";
        srcEl.style.background = "rgba(239, 71, 111, 0.08)";
        
        if (trgEl) {
          trgEl.className = "match-item match-error";
          trgEl.style.borderColor = "var(--red)";
          trgEl.style.background = "rgba(239, 71, 111, 0.08)";
        }
        
        const shortBehaviorText = src.text.substring(0, 10) + "...";
        this.wrongMatchDetails.push(shortBehaviorText);
      }
    });

    const fbBox = document.getElementById('q-feedback');
    fbBox.className = 'quiz-feedback-box';
    
    if (allCorrect) {
      fbBox.classList.add('correct');
      fbBox.querySelector('#q-feedback-status').innerText = '配對完全正確！';
      fbBox.querySelector('i').className = 'fa-regular fa-circle-check';
      fbBox.querySelector('#q-feedback-desc').innerHTML = "恭喜你！將所有網路行為精準配對了對應的《刑法》法條罪名！對於資訊法律規範掌握非常扎實。";
    } else {
      fbBox.classList.add('wrong');
      fbBox.querySelector('#q-feedback-status').innerText = '有部分配對錯誤！';
      fbBox.querySelector('i').className = 'fa-regular fa-circle-xmark';
      fbBox.querySelector('#q-feedback-desc').innerHTML = "請查看紅框標示的部分！<br>正確配對關係為：<br>" +
        "1. 毀損名譽 -> <strong>誹謗罪</strong><br>" +
        "2. 剝奪行動自由(網友誘拐) -> <strong>剝奪他人行動自由罪</strong><br>" +
        "3. 詐術欺騙財物 -> <strong>普通詐欺罪</strong><br>" +
        "4. AI合成影像詐欺 -> <strong>加重詐欺罪</strong><br>" +
        "5. 干擾他人電腦設備損害者 -> <strong>干擾電腦與設備罪</strong>。";
    }

    // Hide match submit button
    document.getElementById('btn-submit-match').classList.add('hidden');
    fbBox.classList.remove('hidden');

    const nextBtn = document.getElementById('btn-next-q');
    nextBtn.innerHTML = `完成課程一：社會議題 <i class="fa-solid fa-check-double"></i>`;
    
    nextBtn.onclick = () => {
      // Completed Quiz section
      app.completeSection(1, 2);
      app.goDashboard(); // return to lobby
    };
  }

  getWrongAnswersReport() {
    let reports = [];
    if (this.wrongScenarios && this.wrongScenarios.length > 0) {
      reports.push("情境選錯：" + this.wrongScenarios.join(', '));
    }
    if (this.wrongPapaCases && this.wrongPapaCases.length > 0) {
      reports.push("PAPA分類錯：" + this.wrongPapaCases.join(', '));
    }
    if (this.wrongQuizMc && this.wrongQuizMc.length > 0) {
      reports.push("選擇題答錯：" + this.wrongQuizMc.join(', '));
    }
    if (this.wrongMatchDetails && this.wrongMatchDetails.length > 0) {
      reports.push("連連看配對錯：" + this.wrongMatchDetails.join(', '));
    }
    return reports.join('; ') || "全部答對！";
  }

  getQuestionResults() {
    const scenarioResults = this.scenarios.map((item, index) => ({
      id: `c1-scenario-${index + 1}`,
      label: item.title,
      correct: Boolean(this.scenarioAnswers?.[index]?.correct),
      selected: this.scenarioAnswers?.[index] ? String.fromCharCode(65 + this.scenarioAnswers[index].selected) : '',
      correctAnswer: String.fromCharCode(65 + item.options.findIndex(option => option.score === 10))
    }));
    const papaResults = this.papaCases.map((item, index) => ({
      id: `c1-papa-${index + 1}`,
      label: `PAPA ${index + 1}：${item.text.slice(0, 28)}`,
      correct: Boolean(this.papaGameAnswers?.[index]),
      selected: this.papaSelections?.[index] || '',
      correctAnswer: item.type
    }));
    const quizResults = this.quizQuestions.map((item, index) => ({
      id: `c1-quiz-${index + 1}`,
      label: item.question,
      correct: Boolean(this.quizAnswers?.[index]?.correct),
      selected: this.quizAnswers?.[index] ? String.fromCharCode(65 + this.quizAnswers[index].selected) : '',
      correctAnswer: String.fromCharCode(65 + item.correct)
    }));
    const matchResults = this.matchPairs.map((item, index) => ({
      id: `c1-match-${index + 1}`,
      label: `法律配對 ${index + 1}：${item.text.slice(0, 28)}`,
      correct: this.userMatchAnswers?.[item.id] === item.matchId,
      selected: this.userMatchAnswers?.[item.id] || '',
      correctAnswer: item.matchId
    }));
    return [...scenarioResults, ...papaResults, ...quizResults, ...matchResults];
  }

  getScorePercent() {
    const results = this.getQuestionResults();
    return Math.round(results.filter(item => item.correct).length / results.length * 100);
  }
}

// Initializing C1 Controller
window.course1 = new Course1();
