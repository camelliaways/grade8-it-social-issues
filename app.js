/**
 * -------------------------------------------------------------
 * GLOBAL APP CONTROLLER
 * -------------------------------------------------------------
 */

class App {
  constructor() {
    this.progress = {
      course1: [false, false, false],       // 3 sections
      course2: [false, false, false, false],  // 4 sections
      achievements: [false, false, false, false] // 4 badges
    };

    this.studentInfo = {
      classNum: '',
      seatNum: '',
      name: ''
    };

    this.siteVersion = 'gwjh-2026-v3';
    this.pendingSubmissionKey = 'gwjh_pending_submissions_v1';
    this.sectionNames = {
      1: ['實戰情境挑戰', 'PAPA 分類挑戰', '單元評量'],
      2: ['媒體與廣告立場', '新聞偏頗分析', '網路謠言查核', '完成總結']
    };

    this.readPanels = {
      course1: [false, false, false, false, false, false],
      course2: [false, false, false, false]
    };

    // ==========================================
    // ⚠️ 老師請在此配置您的班級學生名單名冊 ⚠️
    // 格式為 "班級": { "座號": "姓名" }
    // ==========================================
    this.studentRoster = {};

    // ==========================================
    // ⚠️ 老師請在此配置您的 Google Apps Script 網址 ⚠️
    // ==========================================
    this.googleSheetsSettings = {
      // 部署後只需修改 config.js；未設定時網站仍可離線體驗，但不會上傳資料。
      webAppUrl: window.GWJH_CONFIG?.webAppUrl || "YOUR_APPS_SCRIPT_URL_HERE"
    };
    
    this.init();
  }

  init() {
    // Check student registration on startup (progress will load after student is loaded)
    this.loadStudentInfo();

    // Fetch roster from Google Sheets in background
    this.fetchRosterFromGoogleSheets();
    window.addEventListener('online', () => this.flushPendingSubmissions());
    this.flushPendingSubmissions();
  }

  save() {
    if (this.studentInfo && this.studentInfo.classNum && this.studentInfo.seatNum) {
      const progressKey = `it_progress_${this.studentInfo.classNum}_${this.studentInfo.seatNum}`;
      localStorage.setItem(progressKey, JSON.stringify(this.progress));
    }
  }

  // -----------------------------------------------------------
  // STUDENT INFO REGISTRATION LOGIC
  // -----------------------------------------------------------
  fetchRosterFromGoogleSheets() {
    const settings = this.googleSheetsSettings;
    if (settings.webAppUrl === "YOUR_APPS_SCRIPT_URL_HERE") return;

    fetch(`${settings.webAppUrl}?action=getRoster`)
      .then(res => res.json())
      .then(data => {
        if (data && Object.keys(data).length > 0) {
          this.studentRoster = data;
          console.log("[Google Sheets] 學生名冊載入成功，共 " + Object.keys(data).length + " 個班級");
          
          // Re-initialize dropdowns if modal is open
          const modal = document.getElementById('student-modal');
          if (modal && !modal.classList.contains('hidden')) {
            this.initRosterDropdowns();
          }
        }
      })
      .catch(err => {
        console.warn("[Google Sheets] 班級座號清單同步失敗：", err);
      });
  }

  loadStudentInfo() {
    const savedStudent = localStorage.getItem('it_student_info');
    if (savedStudent) {
      try {
        this.studentInfo = JSON.parse(savedStudent);
        this.updateStudentHeader();
        this.loadProgressForStudent(); // Load progress specifically for this student
      } catch (e) {
        console.error("Failed to parse student info", e);
        this.showStudentModal();
      }
    } else {
      this.showStudentModal();
    }
  }

  loadProgressForStudent() {
    if (!this.studentInfo || !this.studentInfo.classNum || !this.studentInfo.seatNum) {
      // Fallback default empty progress
      this.progress = {
        course1: [false, false, false],
        course2: [false, false, false, false],
        achievements: [false, false, false, false]
      };
      this.updateProgressUI();
      this.renderAchievements();
      return;
    }

    const progressKey = `it_progress_${this.studentInfo.classNum}_${this.studentInfo.seatNum}`;
    const saved = localStorage.getItem(progressKey);
    if (saved) {
      try {
        this.progress = JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse student progress", e);
        this.progress = {
          course1: [false, false, false],
          course2: [false, false, false, false],
          achievements: [false, false, false, false]
        };
      }
    } else {
      // Clear progress for new login
      this.progress = {
        course1: [false, false, false],
        course2: [false, false, false, false],
        achievements: [false, false, false, false]
      };
    }

    this.updateProgressUI();
    this.renderAchievements();
  }

  initRosterDropdowns() {
    const classSelect = document.getElementById('select-class');
    if (!classSelect) return;

    // Reset dropdown
    classSelect.innerHTML = '<option value="">-- 請選擇班級 --</option>';
    
    // Add classes from roster
    Object.keys(this.studentRoster).forEach(cls => {
      const opt = document.createElement('option');
      opt.value = cls;
      opt.innerText = `${cls} 班`;
      classSelect.appendChild(opt);
    });

  }

  onRosterClassChange() {
    const classSelect = document.getElementById('select-class');
    const seatSelect = document.getElementById('select-seat');
    const nameInput = document.getElementById('input-name');
    
    const selectedClass = classSelect.value;
    
    // Clear seat dropdown
    seatSelect.innerHTML = '<option value="">-- 請選擇座號 --</option>';
    nameInput.value = '';
    nameInput.readOnly = true;
    nameInput.style.background = 'rgba(255, 255, 255, 0.02)';
    nameInput.style.color = 'var(--text-secondary)';
    nameInput.style.cursor = 'not-allowed';
    nameInput.placeholder = '選擇班級座號後自動產生';

    if (!selectedClass) {
      seatSelect.disabled = true;
      return;
    }

    seatSelect.disabled = false;

    const seats = this.studentRoster[selectedClass] || {};
    Object.keys(seats).forEach(seat => {
      const opt = document.createElement('option');
      opt.value = seat;
      opt.innerText = `${seat} 號`;
      seatSelect.appendChild(opt);
    });
  }

  onRosterSeatChange() {
    const classSelect = document.getElementById('select-class');
    const seatSelect = document.getElementById('select-seat');
    const nameInput = document.getElementById('input-name');

    const selectedClass = classSelect.value;
    const selectedSeat = seatSelect.value;

    if (selectedClass && selectedSeat) {
      nameInput.value = `${selectedClass}-${selectedSeat}`;
    } else {
      nameInput.value = '';
    }
  }

  showStudentModal() {
    this.initRosterDropdowns();
    
    const modal = document.getElementById('student-modal');
    if (modal) {
      modal.classList.remove('hidden');
      
      // If we have saved data, pre-fill it
      if (this.studentInfo.classNum) {
        const classSelect = document.getElementById('select-class');
        classSelect.value = this.studentInfo.classNum;
        
        // Trigger change to populate seats
        this.onRosterClassChange();
        
        const seatSelect = document.getElementById('select-seat');
        seatSelect.value = this.studentInfo.seatNum;
        
        // Trigger change to load name
        this.onRosterSeatChange();
        
        if (this.studentInfo.classNum === "guest") {
          document.getElementById('input-name').value = this.studentInfo.name;
        }

        // Show Reset Progress button since student already logged in
        const resetBtn = document.getElementById('btn-reset-student');
        if (resetBtn) resetBtn.style.display = 'inline-flex';
      } else {
        const resetBtn = document.getElementById('btn-reset-student');
        if (resetBtn) resetBtn.style.display = 'none';
      }
      
      document.getElementById('modal-error-msg').classList.add('hidden');
      setTimeout(() => document.getElementById('select-class')?.focus(), 0);
    }
  }

  saveStudentInfo() {
    const classSelect = document.getElementById('select-class');
    const seatSelect = document.getElementById('select-seat');
    const nameInput = document.getElementById('input-name');
    const errorMsg = document.getElementById('modal-error-msg');

    const classNum = classSelect.value;
    const seatNum = seatSelect.value;
    const name = nameInput.value.trim();

    if (!classNum || !seatNum) {
      if (errorMsg) errorMsg.classList.remove('hidden');
      classSelect.setAttribute('aria-invalid', String(!classNum));
      seatSelect.setAttribute('aria-invalid', String(!seatNum));
      return;
    }

    classSelect.removeAttribute('aria-invalid');
    seatSelect.removeAttribute('aria-invalid');

    this.studentInfo = { classNum, seatNum, name: name || `${classNum}-${seatNum}` };
    localStorage.setItem('it_student_info', JSON.stringify(this.studentInfo));
    
    this.updateStudentHeader();
    
    // Load student specific progress
    this.loadProgressForStudent();

    // Hide modal
    const modal = document.getElementById('student-modal');
    if (modal) modal.classList.add('hidden');

    this.triggerScannerOverlay();
  }

  resetCurrentStudentProgress() {
    if (!this.studentInfo || !this.studentInfo.classNum || !this.studentInfo.seatNum) return;

    if (confirm(`確定要清除 [${this.studentInfo.classNum}班 ${this.studentInfo.seatNum}號 ${this.studentInfo.name}] 的所有課程進度與徽章，重新開始嗎？`)) {
      this.progress = {
        course1: [false, false, false],
        course2: [false, false, false, false],
        achievements: [false, false, false, false]
      };
      
      // Save cleared progress
      this.save();
      this.updateProgressUI();
      this.renderAchievements();

      // Reset course states to prevent active screen residues
      if (window.course1) {
        course1.initScenario();
        course1.initPapaGame();
        course1.initQuiz();
      }
      if (window.course2) {
        course2.initCoffeeQuiz();
        course2.initNewsAnalysis();
        course2.initRumorBuster();
        course2.initFactSearch();
      }

      // Hide modal
      const modal = document.getElementById('student-modal');
      if (modal) modal.classList.add('hidden');

      this.showToastNotification("已成功重置該學生的所有進度！");
    }
  }

  updateStudentHeader() {
    const headerName = document.getElementById('header-student-name');
    if (headerName) {
      headerName.innerHTML = `<i class="fa-solid fa-user-pen" aria-hidden="true"></i> ${this.studentInfo.classNum}班 ${this.studentInfo.seatNum}號`;
    }
  }

  // -----------------------------------------------------------
  // GOOGLE SHEET SUBMISSION LOGIC
  // -----------------------------------------------------------
  submitToGoogleSheets(courseName, scoreDetail, wrongAnswers = "", percentage = "", questionResults = []) {
    const settings = this.googleSheetsSettings;
    
    // If WebApp URL is default, log mock result in console
    if (settings.webAppUrl === "YOUR_APPS_SCRIPT_URL_HERE") {
      console.warn("=== Google Sheets成績上傳模擬 ===");
      console.log("學生資訊：", `${this.studentInfo.classNum}班 ${this.studentInfo.seatNum}號`);
      console.log("課程名稱：", courseName);
      console.log("完成詳情：", scoreDetail);
      console.log("答錯明細：", wrongAnswers || "無");
      console.log("提示：老師請在 app.js 中配置真實的 Google Apps Script 部署網址，即可將上述資料自動存入 Google Sheet。");
      this.showToastNotification("成果已保存在這台電腦；老師尚未設定收件網址。", 'warning');
      return Promise.resolve({ queued: true });
    }

    const payload = {
      action: 'submit',
      submissionId: this.createSubmissionId(courseName),
      submittedAt: new Date().toISOString(),
      classNum: this.studentInfo.classNum,
      seatNum: this.studentInfo.seatNum,
      course: courseName,
      score: scoreDetail,
      wrongAnswers,
      percentage: String(percentage),
      questionDetails: JSON.stringify(questionResults),
      siteVersion: this.siteVersion
    };
    this.queueSubmission(payload);
    return this.sendSubmission(payload);
  }

  submitProgressCheckpoint(courseId, secIndex) {
    const total = this.progress[`course${courseId}`].length;
    const completed = this.progress[`course${courseId}`].filter(Boolean).length;
    const courseName = courseId === 1
      ? '課程一：社會議題與安全防護'
      : '課程二：媒體識讀與真偽查核';
    const activityName = this.sectionNames[courseId][secIndex] || `活動 ${secIndex + 1}`;
    const settings = this.googleSheetsSettings;

    if (!settings.webAppUrl || settings.webAppUrl === "YOUR_APPS_SCRIPT_URL_HERE") {
      return Promise.resolve({ queued: true });
    }

    const payload = {
      action: 'checkpoint',
      submissionId: `${this.siteVersion}-${this.studentInfo.classNum}-${this.studentInfo.seatNum}-c${courseId}-s${secIndex + 1}`,
      submittedAt: new Date().toISOString(),
      classNum: this.studentInfo.classNum,
      seatNum: this.studentInfo.seatNum,
      course: courseName,
      activityIndex: String(secIndex + 1),
      activityName,
      progress: `${completed}/${total}`,
      status: completed === total ? '課程已完成' : '進行中',
      siteVersion: this.siteVersion,
      recordType: 'checkpoint'
    };
    this.queueSubmission(payload);
    return this.sendSubmission(payload);
  }

  createSubmissionId(courseName) {
    const normalizedCourse = courseName.includes('課程一') ? 'c1' : courseName.includes('課程二') ? 'c2' : 'other';
    return `${this.siteVersion}-${this.studentInfo.classNum}-${this.studentInfo.seatNum}-${normalizedCourse}-${Date.now()}`;
  }

  getPendingSubmissions() {
    try { return JSON.parse(localStorage.getItem(this.pendingSubmissionKey) || '[]'); }
    catch (_) { return []; }
  }

  queueSubmission(payload) {
    const queue = this.getPendingSubmissions().filter(item => item.submissionId !== payload.submissionId);
    queue.push(payload);
    localStorage.setItem(this.pendingSubmissionKey, JSON.stringify(queue));
  }

  removePendingSubmission(submissionId) {
    const queue = this.getPendingSubmissions().filter(item => item.submissionId !== submissionId);
    localStorage.setItem(this.pendingSubmissionKey, JSON.stringify(queue));
  }

  sendSubmission(payload) {
    const settings = this.googleSheetsSettings;
    if (!settings.webAppUrl || settings.webAppUrl === "YOUR_APPS_SCRIPT_URL_HERE") return Promise.resolve(false);

    const postData = new URLSearchParams(payload);
    return fetch(settings.webAppUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: postData
    })
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(result => {
      if (!result.ok) throw new Error(result.message || '收件端拒絕資料');
      this.removePendingSubmission(payload.submissionId);
      const message = payload.recordType === 'checkpoint'
        ? '這個活動的進度已記錄。'
        : `成果已送出，繳交編號：${payload.submissionId}`;
      this.showToastNotification(message, 'success');
      return result;
    })
    .catch(err => {
      console.error("[Google Sheets] 上傳失敗：", err);
      this.showToastNotification("目前無法送出；成果已保存在這台電腦，連線恢復後會再試一次。", 'warning');
      return { ok: false, queued: true };
    });
  }

  flushPendingSubmissions() {
    const settings = this.googleSheetsSettings;
    if (!settings.webAppUrl || settings.webAppUrl === "YOUR_APPS_SCRIPT_URL_HERE") return;
    this.getPendingSubmissions().forEach((payload, index) => {
      setTimeout(() => this.sendSubmission(payload), index * 350);
    });
  }

  showToastNotification(message, type = 'success') {
    // Check if toast container exists
    let toast = document.getElementById('app-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'app-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.style.position = 'fixed';
      toast.style.bottom = '30px';
      toast.style.right = '30px';
      toast.style.background = 'rgba(6, 214, 160, 0.9)';
      toast.style.color = '#0a0e1a';
      toast.style.padding = '1rem 1.5rem';
      toast.style.borderRadius = '8px';
      toast.style.fontWeight = '700';
      toast.style.boxShadow = '0 8px 30px rgba(0,0,0,0.3)';
      toast.style.zIndex = '10000';
      toast.style.transition = 'opacity 0.3s ease';
      toast.style.opacity = '0';
      document.body.appendChild(toast);
    }
    toast.style.background = type === 'warning' ? 'rgba(255, 209, 102, 0.96)' : 'rgba(6, 214, 160, 0.95)';
    toast.innerText = message;
    toast.style.opacity = '1';
    setTimeout(() => {
      toast.style.opacity = '0';
    }, 4000);
  }

  // -----------------------------------------------------------
  // APP ROUTING & PROGRESS CONTROL
  // -----------------------------------------------------------
  showView(viewId) {
    document.querySelectorAll('.view-section').forEach(view => {
      view.classList.remove('active');
    });
    const target = document.getElementById(viewId);
    if (target) {
      target.classList.add('active');
      window.scrollTo(0, 0);
    }
    
    // Update active nav button
    const navDashboardBtn = document.getElementById('btn-nav-dashboard');
    const navTeacherBtn = document.getElementById('btn-nav-teacher');
    if (viewId === 'view-dashboard') {
      if (navDashboardBtn) navDashboardBtn.classList.add('active');
      if (navTeacherBtn) navTeacherBtn.classList.remove('active');
    } else if (viewId === 'view-teacher') {
      if (navDashboardBtn) navDashboardBtn.classList.remove('active');
      if (navTeacherBtn) navTeacherBtn.classList.add('active');
    } else {
      if (navDashboardBtn) navDashboardBtn.classList.remove('active');
      if (navTeacherBtn) navTeacherBtn.classList.remove('active');
    }
  }

  goDashboard() {
    this.showView('view-dashboard');
    this.updateProgressUI();
    this.renderAchievements();
  }

  startCourse(courseId) {
    // If student info is empty, force prompt before entering any course
    if (!this.studentInfo.name) {
      this.showStudentModal();
      return;
    }

    if (courseId === 1) {
      this.showView('view-comic-1');
    } else if (courseId === 2) {
      this.showView('view-comic-2');
    }
  }

  startCourseFromComic(courseId) {
    if (courseId === 1) {
      this.showView('view-course-1');
      course1.start();
    } else if (courseId === 2) {
      this.showView('view-course-2');
      course2.start();
    }
  }

  readComicPanel(element, courseId, panelIndex) {
    if (!element.classList.contains('is-read')) {
      element.classList.add('is-read');
      this.readPanels[`course${courseId}`][panelIndex] = true;
      
      this.showToastNotification(`已讀過第 ${panelIndex + 1} 格故事！`);
      
      const allRead = this.readPanels[`course${courseId}`].every(val => val === true);
      if (allRead) {
        const btn = document.getElementById(`btn-start-c${courseId}-comic`);
        if (btn) {
          btn.removeAttribute('disabled');
          btn.style.opacity = '1';
          btn.style.cursor = 'pointer';
          btn.style.background = '';
          btn.style.borderColor = '';
          
          if (courseId === 1) {
            btn.innerHTML = `我複習完了！開始實戰情境挑戰 <i class="fa-solid fa-circle-play"></i>`;
          } else {
            btn.innerHTML = `我複習完了！開始實戰媒體識讀挑戰 <i class="fa-solid fa-circle-play"></i>`;
          }
          
          this.triggerCelebration();
        }
      }
    }
  }

  completeSection(courseId, secIndex) {
    if (courseId === 1) {
      this.progress.course1[secIndex] = true;
      
      // Update steps sidebar UI
      const sidebarItems = document.querySelectorAll('#c1-steps .step-item');
      if (sidebarItems[secIndex]) {
        sidebarItems[secIndex].classList.add('complete');
      }

      this.submitProgressCheckpoint(courseId, secIndex);
      
      // Check for Course 1 complete
      if (this.progress.course1.every(val => val === true)) {
        this.unlockAchievement(0); // Unlock "資安守護者"
        
        // Auto submit Course 1 score
        const scenarioScore = course1.scenarioScore;
        const papaCorrect = course1.papaCorrectCount;
        const wrongList = course1.getWrongAnswersReport();
        const percentage = course1.getScorePercent();
        const questionResults = course1.getQuestionResults();
        this.submitToGoogleSheets(
          "課程一：社會議題與安全防護", 
          `成績: ${percentage}%, 情境得分: ${scenarioScore}/70, PAPA遊戲答對: ${papaCorrect}/8`,
          wrongList,
          percentage,
          questionResults
        );
      }
    } else if (courseId === 2) {
      this.progress.course2[secIndex] = true;
      
      // Update steps sidebar UI
      const sidebarItems = document.querySelectorAll('#c2-steps .step-item');
      if (sidebarItems[secIndex]) {
        sidebarItems[secIndex].classList.add('complete');
      }

      this.submitProgressCheckpoint(courseId, secIndex);
      
      // Check for Course 2 complete
      if (this.progress.course2.every(val => val === true)) {
        this.unlockAchievement(2); // Unlock "真相破譯家"
        
        // Auto submit Course 2 score
        const rumorCorrect = course2.rumorAnswers.filter(Boolean).length;
        const wrongList = course2.getWrongAnswersReport();
        const percentage = course2.getScorePercent();
        const questionResults = course2.getQuestionResults();
        this.submitToGoogleSheets(
          "課程二：媒體識讀與真偽查核", 
          `成績: ${percentage}%, 謠言答對: ${rumorCorrect}/4`,
          wrongList,
          percentage,
          questionResults
        );
      }
    }
    
    this.save();
    this.updateProgressUI();
  }

  unlockAchievement(badgeIdx) {
    if (!this.progress.achievements[badgeIdx]) {
      this.progress.achievements[badgeIdx] = true;
      this.save();
      
      // Play confetti celebration!
      this.triggerCelebration();
      this.renderAchievements();
    }
  }

  updateProgressUI() {
    // Course 1 percentage
    const c1Done = this.progress.course1.filter(Boolean).length;
    const c1Pct = Math.round((c1Done / this.progress.course1.length) * 100);
    const c1Fill = document.getElementById('c1-progress-fill');
    if (c1Fill) c1Fill.style.width = `${c1Pct}%`;
    
    const c1Status = document.getElementById('c1-status-badge');
    if (c1Status) {
      if (c1Pct === 100) {
        c1Status.className = "card-status complete";
        c1Status.innerHTML = `<i class="fa-solid fa-circle-check"></i> 已完成`;
      } else if (c1Pct > 0) {
        c1Status.className = "card-status in-progress";
        c1Status.innerHTML = `<i class="fa-solid fa-spinner"></i> 進行中 (${c1Pct}%)`;
      } else {
        c1Status.className = "card-status";
        c1Status.innerHTML = `<i class="fa-regular fa-circle"></i> 未開始`;
      }
    }

    // Course 2 percentage
    const c2Done = this.progress.course2.filter(Boolean).length;
    const c2Pct = Math.round((c2Done / this.progress.course2.length) * 100);
    const c2Fill = document.getElementById('c2-progress-fill');
    if (c2Fill) c2Fill.style.width = `${c2Pct}%`;

    const c2Status = document.getElementById('c2-status-badge');
    if (c2Status) {
      if (c2Pct === 100) {
        c2Status.className = "card-status complete";
        c2Status.innerHTML = `<i class="fa-solid fa-circle-check"></i> 已完成`;
      } else if (c2Pct > 0) {
        c2Status.className = "card-status in-progress";
        c2Status.innerHTML = `<i class="fa-solid fa-spinner"></i> 進行中 (${c2Pct}%)`;
      } else {
        c2Status.className = "card-status";
        c2Status.innerHTML = `<i class="fa-regular fa-circle"></i> 未開始`;
      }
    }

    // Overall percentage
    const totalSteps = this.progress.course1.length + this.progress.course2.length;
    const totalDone = c1Done + c2Done;
    const overallPct = Math.round((totalDone / totalSteps) * 100);
    
    const barFill = document.getElementById('overall-progress-bar');
    const textFill = document.getElementById('overall-progress-text');
    if (barFill) barFill.style.width = `${overallPct}%`;
    if (textFill) textFill.innerText = `${overallPct}%`;
  }

  renderAchievements() {
    const ids = ['badge-c1-complete', 'badge-papa-master', 'badge-c2-complete', 'badge-rumor-buster'];
    ids.forEach((id, idx) => {
      const el = document.getElementById(id);
      if (el) {
        if (this.progress.achievements[idx]) {
          el.classList.remove('locked');
          el.classList.add('unlocked');
        } else {
          el.classList.remove('unlocked');
          el.classList.add('locked');
        }
      }
    });
  }

  triggerCelebration() {
    if (window.confetti) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
      }, 250);
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 250);
    }
  }

  triggerScannerOverlay() {
    if (document.getElementById('scanner-overlay-container')) return;

    const overlay = document.createElement('div');
    overlay.id = 'scanner-overlay-container';
    overlay.className = 'scanner-overlay';
    
    const classText = this.studentInfo.classNum === 'guest' ? '測試訪客' : `${this.studentInfo.classNum} 班`;
    const seatText = this.studentInfo.classNum === 'guest' ? 'N/A' : `${this.studentInfo.seatNum} 號`;

    overlay.innerHTML = `
      <div class="scanner-box">
        <div class="scanner-laser"></div>
        <div class="scanner-icon" id="scan-icon-box" style="margin-bottom: 1.2rem; transition: color 0.3s ease;">
          <i class="fa-solid fa-fingerprint"></i>
        </div>
        <div class="scanner-title" id="scan-title-text" style="transition: color 0.3s ease;">[ IDENTITY VERIFYING ]</div>
        <div class="scanner-details">
          <div class="scanner-detail-row">
            <span class="scanner-detail-label">CLASS:</span>
            <span class="scanner-detail-value">${classText}</span>
          </div>
          <div class="scanner-detail-row">
            <span class="scanner-detail-label">SEAT:</span>
            <span class="scanner-detail-value">${seatText}</span>
          </div>
          <div class="scanner-detail-row">
            <span class="scanner-detail-label">USER:</span>
            <span class="scanner-detail-value" style="color: #06d6a0;">${this.studentInfo.name}</span>
          </div>
        </div>
        <div class="scanner-status" id="scan-status-text" style="transition: color 0.3s ease;">Analyzing Security Token...</div>
      </div>
    `;

    document.body.appendChild(overlay);

    // Fade in overlay
    setTimeout(() => {
      overlay.classList.add('active');
    }, 20);

    // Step 2: Verification Granted Phase
    setTimeout(() => {
      const iconBox = document.getElementById('scan-icon-box');
      const titleText = document.getElementById('scan-title-text');
      const statusText = document.getElementById('scan-status-text');
      const laser = overlay.querySelector('.scanner-laser');
      
      if (iconBox) {
        iconBox.innerHTML = '<i class="fa-solid fa-shield-halved"></i>';
        iconBox.style.color = '#00f2fe';
      }
      if (titleText) {
        titleText.innerText = '[ ACCESS GRANTED ]';
        titleText.style.color = '#00f2fe';
      }
      if (statusText) {
        statusText.innerText = 'Identity Verified';
        statusText.style.color = '#00f2fe';
      }
      if (laser) {
        // Freeze laser speed or styling
        laser.style.background = 'linear-gradient(90deg, transparent, #00f2fe, transparent)';
        laser.style.boxShadow = '0 0 15px #00f2fe';
      }
    }, 1100);

    // Step 3: Fade out and clean up
    setTimeout(() => {
      overlay.classList.remove('active');
      setTimeout(() => {
        overlay.remove();
      }, 300);
    }, 2000);

    // Play programmatic high-tech scanner audio sweep and success chime
    this.playScanSound();
  }

  playScanSound() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      // Part 1: Futuristic cybernetic sweeping scan sound (low to mid pitch sweep)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sawtooth';
      
      // Low pass filter to make the saw wave sound like a high-tech hum
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(300, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1000, ctx.currentTime + 1.1);

      osc1.frequency.setValueAtTime(80, ctx.currentTime);
      osc1.frequency.linearRampToValueAtTime(350, ctx.currentTime + 1.1);
      
      gain1.gain.setValueAtTime(0.08, ctx.currentTime);
      gain1.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 1.1);
      
      osc1.connect(filter);
      filter.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start();
      osc1.stop(ctx.currentTime + 1.15);

      // Part 2: High-tech double chirp success chime (at 1.1 seconds)
      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        
        // Double chirp: 880Hz -> 1320Hz (A5 -> E6)
        osc2.frequency.setValueAtTime(880, ctx.currentTime);
        osc2.frequency.setValueAtTime(1320, ctx.currentTime + 0.08);
        
        gain2.gain.setValueAtTime(0.1, ctx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start();
        osc2.stop(ctx.currentTime + 0.45);
      }, 1100);
    } catch (e) {
      console.warn("Audio Context blocked or failed:", e);
    }
  }

  // -----------------------------------------------------------
  // TEACHER CONSOLE & DIAGNOSTICS ANALYTICS
  // -----------------------------------------------------------
  showTeacherConsole() {
    if (!this.teacherAccessKey) {
      const key = window.prompt('請輸入教師檢視碼。此代碼只保留在目前分頁，關閉後即清除。');
      if (!key) return;
      this.teacherAccessKey = key.trim();
    }
    this.showView('view-teacher');
    
    const settings = this.googleSheetsSettings;
    if (settings.webAppUrl !== "YOUR_APPS_SCRIPT_URL_HERE") {
      // If WebApp URL is configured, automatically fetch fresh data
      this.refreshTeacherData();
    } else {
      // Set to offline / mock waiting state
      const indicator = document.getElementById('connection-status');
      const desc = document.getElementById('connection-desc');
      if (indicator) {
        indicator.className = "status-indicator offline";
        indicator.innerHTML = `<i class="fa-solid fa-circle"></i> 尚未連接試算表`;
      }
      if (desc) {
        desc.innerText = "目前無資料。請點擊「載入模擬測試數據」以預覽分析畫面，或在 app.js 中配置部署網址。";
      }
    }
  }

  loadMockTeacherData() {
    this.submissionRecords = [
      { timestamp: "2026-07-15 08:32", classSeat: "801班 02號", name: "王品傑", course: "課程一：社會議題與安全防護", score: "情境得分: 70/70, PAPA答對: 8/8", wrongAnswers: "全部答對！" },
      { timestamp: "2026-07-15 08:35", classSeat: "801班 15號", name: "李佳欣", course: "課程一：社會議題與安全防護", score: "情境得分: 50/70, PAPA答對: 6/8", wrongAnswers: "情境2(選了A), 情境4(選了C); PAPA分類錯：PAPA案例2" },
      { timestamp: "2026-07-15 08:40", classSeat: "802班 07號", name: "張峻豪", course: "課程一：社會議題與安全防護", score: "情境得分: 60/70, PAPA答對: 7/8", wrongAnswers: "情境6(選了A); PAPA分類錯：PAPA案例5" },
      { timestamp: "2026-07-15 08:42", classSeat: "802班 22號", name: "林語彤", course: "課程二：媒體識讀與真偽查核", score: "謠言答對: 3/4", wrongAnswers: "謠言2(選了greed)" },
      { timestamp: "2026-07-15 08:45", classSeat: "803班 05號", name: "陳冠宇", course: "課程一：社會議題與安全防護", score: "情境得分: 40/70, PAPA答對: 5/8", wrongAnswers: "情境4(選了A), 情境7(選了C); 選擇題答錯：選擇第3題; 連連看配對錯：毀損名譽..." },
      { timestamp: "2026-07-15 08:48", classSeat: "803班 11號", name: "曾美玲", course: "課程二：媒體識讀與真偽查核", score: "謠言答對: 2/4", wrongAnswers: "咖啡立場題選錯; 謠言4(選了terror)" },
      { timestamp: "2026-07-15 08:52", classSeat: "804班 01號", name: "許志明", course: "課程一：社會議題與安全防護", score: "情境得分: 70/70, PAPA答對: 8/8", wrongAnswers: "全部答對！" },
      { timestamp: "2026-07-15 08:55", classSeat: "804班 18號", name: "蔡佩珊", course: "課程一：社會議題與安全防護", score: "情境得分: 60/70, PAPA答對: 7/8", wrongAnswers: "情境4(選了A); PAPA分類錯：PAPA案例2" },
      { timestamp: "2026-07-15 08:57", classSeat: "805班 31號", name: "鄭雅婷", course: "課程一：社會議題與安全防護", score: "情境得分: 30/70, PAPA答對: 4/8", wrongAnswers: "情境2(選了A), 情境4(選了C), 情境6(選了A); 選擇題答錯：選擇第3題" },
      { timestamp: "2026-07-15 09:02", classSeat: "805班 08號", name: "黃奕翔", course: "課程二：媒體識讀與真偽查核", score: "謠言答對: 4/4", wrongAnswers: "全部答對！" },
      { timestamp: "2026-07-15 09:05", classSeat: "808班 12號", name: "趙家豪", course: "課程一：社會議題與安全防護", score: "情境得分: 60/70, PAPA答對: 7/8", wrongAnswers: "情境4(選了A); 選擇題答錯：選擇第3題" },
      { timestamp: "2026-07-15 09:10", classSeat: "812班 04號", name: "劉哲宇", course: "課程二：媒體識讀與真偽查核", score: "謠言答對: 3/4", wrongAnswers: "謠言2(選了greed)" },
      { timestamp: "2026-07-15 09:12", classSeat: "816班 25號", name: "楊巧恩", course: "課程一：社會議題與安全防護", score: "情境得分: 70/70, PAPA答對: 8/8", wrongAnswers: "全部答對！" },
      { timestamp: "2026-07-15 09:15", classSeat: "818班 09號", name: "施宏霖", course: "課程一：社會議題與安全防護", score: "情境得分: 50/70, PAPA答對: 5/8", wrongAnswers: "情境4(選了A), 情境6(選了C); 選擇題答錯：選擇第3題" },
      { timestamp: "2026-07-15 09:20", classSeat: "818班 16號", name: "吳淑芬", course: "課程二：媒體識讀與真偽查核", score: "謠言答對: 2/4", wrongAnswers: "咖啡立場題選錯; 謠言4(選了terror)" }
    ];

    // Update Connection UI
    const indicator = document.getElementById('connection-status');
    const desc = document.getElementById('connection-desc');
    if (indicator) {
      indicator.className = "status-indicator online";
      indicator.innerHTML = `<i class="fa-solid fa-circle"></i> 模擬測試狀態`;
    }
    if (desc) {
      desc.innerText = "目前載入測試資料 (共15筆提交紀錄，橫跨8個班級)，隨時可寫入真實 WebApp URL。";
    }

    this.processAnalytics();
    this.showToastNotification("已加載模擬填答測試數據！");
  }

  refreshTeacherData() {
    const settings = this.googleSheetsSettings;
    if (settings.webAppUrl === "YOUR_APPS_SCRIPT_URL_HERE") {
      this.showToastNotification("請先在 app.js 中配置您的 WebApp 部署 URL！");
      return;
    }

    const indicator = document.getElementById('connection-status');
    const desc = document.getElementById('connection-desc');
    if (indicator) {
      indicator.className = "status-indicator offline";
      indicator.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> 正在自 Google 試算表同步資料...`;
    }

    const url = `${settings.webAppUrl}?action=teacher&key=${encodeURIComponent(this.teacherAccessKey || '')}`;
    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (!data.ok) throw new Error(data.message || '教師檢視碼錯誤');
        this.submissionRecords = data.records || [];
        
        if (indicator) {
          indicator.className = "status-indicator online";
          indicator.innerHTML = `<i class="fa-solid fa-circle"></i> 連線成功 (已同步)`;
        }
        if (desc) {
          desc.innerText = `成功自 Google Sheet 同步 ${this.submissionRecords.length} 筆學生成績紀錄。`;
        }

        this.processAnalytics();
        this.showToastNotification("試算表數據同步完成！");
      })
      .catch(err => {
        console.error("Fetch sheet data failed:", err);
        if (indicator) {
          indicator.className = "status-indicator offline";
          indicator.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> 同步失敗`;
        }
        if (desc) {
          desc.innerText = "無法自 Google Sheet 讀取資料。請確認您的 Apps Script 部署 URL 是否設定正確，且設為「所有人」存取。";
        }
        this.showToastNotification("資料同步失敗，請確認連線網址！");
      });
  }

  processAnalytics() {
    if (!this.submissionRecords || this.submissionRecords.length === 0) {
      this.renderQuestionRates([]);
      return;
    }

    this.populateTeacherClassFilter();
    const selectedClass = document.getElementById('teacher-class-filter')?.value || 'all';
    const filteredRecords = this.submissionRecords.filter(record => selectedClass === 'all' || String(record.classNum) === selectedClass);
    const records = this.getLatestCourseRecords(filteredRecords);
    const totalCount = records.length;

    let scenarioTotalScore = 0;
    let scenarioCount = 0;
    let papaTotalCorrect = 0;
    let papaCount = 0;
    let rumorTotalCorrect = 0;
    let rumorCount = 0;

    // Grouping by class (801 - 818)
    const classCounts = {};
    for (let c = 801; c <= 818; c++) {
      classCounts[c] = 0;
    }

    // Diagnostics (Wrong concepts ranking parser)
    const conceptCounter = {};

    records.forEach(r => {
      if (!r) return;

      // 1. Class parser (e.g. "805班 08號" or "805班" -> 805)
      const classSeatStr = r.classSeat || "";
      const classMatch = typeof classSeatStr === 'string' ? classSeatStr.match(/(\d+)班/) : null;
      if (classMatch) {
        const clsNum = parseInt(classMatch[1]);
        if (classCounts[clsNum] !== undefined) {
          classCounts[clsNum]++;
        }
      }

      // 2. Score Parser
      const scoreStr = r.score || "";
      if (typeof scoreStr === 'string') {
        // Parse scenario score e.g. "情境得分: 60/70"
        const scenMatch = scoreStr.match(/情境得分:\s*(\d+)/);
        if (scenMatch) {
          scenarioTotalScore += parseInt(scenMatch[1]);
          scenarioCount++;
        }
        
        // Parse PAPA score e.g. "PAPA答對: 7/8"
        const papaMatch = scoreStr.match(/PAPA.*答對:\s*(\d+)/);
        if (papaMatch) {
          papaTotalCorrect += parseInt(papaMatch[1]);
          papaCount++;
        }

        // Parse Rumor score e.g. "謠言答對: 3/4"
        const rumorMatch = scoreStr.match(/謠言答對:\s*(\d+)/);
        if (rumorMatch) {
          rumorTotalCorrect += parseInt(rumorMatch[1]);
          rumorCount++;
        }
      }

      // 3. Wrong concepts extraction
      if (r.wrongAnswers && r.wrongAnswers !== "全部答對！" && r.wrongAnswers !== "無") {
        // Split by commas and semicolons
        const parts = r.wrongAnswers.split(/[;,]/);
        parts.forEach(part => {
          let cleaned = part.trim();
          if (!cleaned) return;
          
          // Simplify common errors for readable rank mapping
          let concept = cleaned;
          if (cleaned.includes("情境4") || cleaned.includes("情境四")) {
            concept = "情境 4：網友面見安全 (網路交友)";
          } else if (cleaned.includes("情境2") || cleaned.includes("情境二")) {
            concept = "情境 2：網路留言起鬨 (網路霸凌)";
          } else if (cleaned.includes("情境6") || cleaned.includes("情境六")) {
            concept = "情境 6：AI肖像與深偽 (AI深偽/換臉)";
          } else if (cleaned.includes("情境7") || cleaned.includes("情境七")) {
            concept = "情境 7：盜版與木馬 (惡意程式)";
          } else if (cleaned.includes("選擇第3題")) {
            concept = "選擇 3：網路霸凌處理方式";
          } else if (cleaned.includes("選擇第4題")) {
            concept = "選擇 4：網友借錢驗證管道";
          } else if (cleaned.includes("PAPA案例2")) {
            concept = "PAPA 2：剽竊軟體 (Property所有權)";
          } else if (cleaned.includes("PAPA案例5")) {
            concept = "PAPA 5：傳播天災謠言 (Accuracy準確性)";
          } else if (cleaned.includes("咖啡立場")) {
            concept = "咖啡觀點：製造商偏向利益 (媒體立場)";
          } else if (cleaned.includes("謠言2")) {
            concept = "謠言 2：LINE轉傳自動捐款 (憐憫型)";
          } else if (cleaned.includes("謠言4")) {
            concept = "謠言 4：空腹蘋果醋抗癌 (偏方恐怖型)";
          } else {
            // Keep original if not matched, truncate if too long
            if (concept.length > 28) concept = concept.substring(0, 25) + "...";
          }

          conceptCounter[concept] = (conceptCounter[concept] || 0) + 1;
        });
      }
    });

    // Calculate Averages
    const avgScen = scenarioCount > 0 ? Math.round(scenarioTotalScore / scenarioCount) : 0;
    const avgPapaVal = papaCount > 0 ? Math.round((papaTotalCorrect / (papaCount * 8)) * 100) : 0;
    const avgRumorVal = rumorCount > 0 ? Math.round((rumorTotalCorrect / (rumorCount * 4)) * 100) : 0;

    // Update Overview Cards
    document.getElementById('stat-total-students').innerText = `${totalCount} 人次`;
    const percentageValues = records
      .filter(record => record.percentage !== null && record.percentage !== '')
      .map(record => Number(record.percentage))
      .filter(value => Number.isFinite(value) && value >= 0);
    const overallAvgCompletion = percentageValues.length
      ? Math.round(percentageValues.reduce((sum, value) => sum + value, 0) / percentageValues.length)
      : 0;
    document.getElementById('stat-completion-rate').innerText = `${overallAvgCompletion}%`;
    document.getElementById('stat-avg-scenario').innerText = `${avgScen} 分`;
    document.getElementById('stat-avg-papa').innerText = `${papaCount > 0 ? Math.round(papaTotalCorrect / papaCount) : 0} / 8 題`;

    // 4. Render Class Bar Chart
    const barChart = document.getElementById('class-bar-chart');
    barChart.innerHTML = ''; // Clear

    // Find max value for scaling bar height
    const countsArray = Object.values(classCounts);
    const maxCount = Math.max(...countsArray, 1);

    for (let c = 801; c <= 818; c++) {
      const count = classCounts[c];
      // Scale height relative to max (max height 200px)
      const heightPx = Math.round((count / maxCount) * 180);
      
      const barItem = document.createElement('div');
      barItem.className = 'bar-item';
      barItem.innerHTML = `
        <div class="bar-fill" style="height: ${heightPx}px;" data-count="${count}"></div>
        <div class="bar-label">${c.toString().substring(1)}班</div>
      `;
      barChart.appendChild(barItem);
    }

    // 5. Render Diagnostics Ranking List (Top 5)
    const rankingList = document.getElementById('wrong-ranking-list');
    rankingList.innerHTML = ''; // Clear

    const sortedConcepts = Object.entries(conceptCounter)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    if (sortedConcepts.length > 0) {
      sortedConcepts.forEach((item, index) => {
        const conceptName = item[0];
        const count = item[1];
        
        const rankItem = document.createElement('div');
        rankItem.className = 'ranking-item';
        rankItem.innerHTML = `
          <div class="rank-label-block">
            <span class="rank-num">${index + 1}</span>
            <span class="rank-title">${conceptName}</span>
          </div>
          <span class="rank-value">${count} 人次</span>
        `;
        rankingList.appendChild(rankItem);
      });
    } else {
      rankingList.innerHTML = `<div class="chart-empty-msg"><i class="fa-regular fa-circle-check text-green"></i> 學生表現極佳，目前無常錯概念！</div>`;
    }

    // 6. Render Data Table Rows
    const tableBody = document.getElementById('submission-table-body');
    tableBody.innerHTML = ''; // Clear

    // Show recent 10 records first to prevent overflow
    records.slice().reverse().forEach(r => {
      const tr = document.createElement('tr');
      const timeStr = r.timestamp || '剛剛';
      const wrongStr = r.wrongAnswers || '全部答對！';
      const wrongClass = wrongStr === '全部答對！' ? 'text-green' : 'wrong-col';
      
      tr.innerHTML = `
        <td>${timeStr}</td>
        <td><strong>${r.classSeat}</strong></td>
        <td>${r.name}</td>
        <td style="color: var(--text-secondary); font-size: 0.8rem;">${r.course}</td>
        <td><span class="badge badge-outline">${r.score}</span></td>
        <td class="${wrongClass}" title="${wrongStr}">${wrongStr}</td>
      `;
      tableBody.appendChild(tr);
    });

    this.renderQuestionRates(records);
  }

  populateTeacherClassFilter() {
    const select = document.getElementById('teacher-class-filter');
    if (!select || select.options.length > 1) return;
    for (let classNum = 801; classNum <= 818; classNum++) {
      const option = document.createElement('option');
      option.value = String(classNum);
      option.textContent = `${classNum} 班`;
      select.appendChild(option);
    }
  }

  getLatestCourseRecords(records) {
    const latest = new Map();
    records.forEach(record => {
      const key = `${record.classNum}-${record.seatNum}-${record.course}`;
      latest.set(key, record);
    });
    return Array.from(latest.values());
  }

  renderQuestionRates(records) {
    const body = document.getElementById('question-rate-table-body');
    if (!body) return;
    const stats = new Map();
    records.forEach(record => {
      (record.questionResults || []).forEach(result => {
        if (!stats.has(result.id)) {
          stats.set(result.id, {
            course: record.course,
            label: result.label,
            total: 0,
            correct: 0,
            wrongSelections: {}
          });
        }
        const item = stats.get(result.id);
        item.total++;
        if (result.correct) item.correct++;
        else {
          const selected = result.selected || '未作答';
          item.wrongSelections[selected] = (item.wrongSelections[selected] || 0) + 1;
        }
      });
    });

    const rows = Array.from(stats.values()).sort((a, b) => {
      const rateA = a.total ? a.correct / a.total : 0;
      const rateB = b.total ? b.correct / b.total : 0;
      return rateA - rateB;
    });
    if (!rows.length) {
      body.innerHTML = '<tr><td colspan="6" class="table-empty-cell">尚無新版逐題資料；學生完成課程後會自動出現。</td></tr>';
      return;
    }

    body.innerHTML = rows.map(item => {
      const rate = item.total ? Math.round(item.correct / item.total * 100) : 0;
      const commonWrong = Object.entries(item.wrongSelections).sort((a, b) => b[1] - a[1])[0];
      const commonWrongText = commonWrong ? `${commonWrong[0]}（${commonWrong[1]}人）` : '—';
      const shortCourse = item.course.includes('課程一') ? '課程一' : '課程二';
      return `
        <tr>
          <td><span class="badge badge-outline">${shortCourse}</span></td>
          <td class="question-label-cell">${this.escapeHtml(item.label)}</td>
          <td>${item.total}</td>
          <td>${item.correct}</td>
          <td>
            <div class="accuracy-cell">
              <strong>${rate}%</strong>
              <span class="accuracy-track"><span style="width:${rate}%"></span></span>
            </div>
          </td>
          <td>${this.escapeHtml(commonWrongText)}</td>
        </tr>`;
    }).join('');
  }

  escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[char]);
  }

  sendTestRecord() {
    const settings = this.googleSheetsSettings;
    if (settings.webAppUrl === "YOUR_APPS_SCRIPT_URL_HERE") {
      this.showToastNotification("請先配置您的 WebApp 部署 URL！");
      return;
    }
    
    // Generate a random seat number for testing variety
    const randomSeat = Math.floor(Math.random() * 50) + 1;
    const seatStr = randomSeat < 10 ? "0" + randomSeat : randomSeat;
    
    this.showToastNotification("正在向 Google 試算表發送測試資料...");
    
    const postData = new URLSearchParams();
    postData.append('classSeat', `800班 ${seatStr}號`);
    postData.append('name', "測試機器人");
    postData.append('course', "連線測試單元");
    postData.append('score', "通關成功 (分數: 100)");
    postData.append('wrongAnswers', "情境3選錯, 選擇第4題答錯");

    fetch(settings.webAppUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: postData
    })
    .then(() => {
      this.showToastNotification("測試資料已成功送出！請至 Google Sheet 查看！");
      // Wait 1.5 seconds then refresh
      setTimeout(() => {
        this.refreshTeacherData();
      }, 1500);
    })
    .catch(err => {
      console.error("Test send failed:", err);
      this.showToastNotification("測試發送失敗，請確認網址！");
    });
  }
}

// Global initialization
window.app = new App();
