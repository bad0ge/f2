(function () {
  "use strict";

  const STORAGE_KEYS = {
    theme: "atg_theme_v1",
    saved: "atg_saved_ids_v1",
    wrong: "atg_wrong_ids_v1",
    attempts: "atg_attempts_v1",
  };

  const DIFF_LABELS = {
    "co-ban": "Cơ bản",
    "van-dung": "Vận dụng",
    "tinh-huong": "Tình huống",
  };

  const LETTERS = ["A", "B", "C", "D"];

  const state = {
    bank: null,
    activeView: "studio",
    savedIds: new Set(),
    wrongIds: new Set(),
    attempts: [],
    selectedChapters: new Set([1, 2, 3, 4, 5]),
    bankShowAllAnswers: false,
    bankRevealedIds: new Set(),
    bankVisibleLimit: 50,
    session: null,
    lastResult: null,
    reviewFilter: "all",
    timerInterval: null,
    pendingConfirm: null,
  };

  const $ = (id) => document.getElementById(id);

  function announce(message) {
    const el = $("live-announcer");
    if (!el) return;
    el.textContent = "";
    requestAnimationFrame(() => {
      el.textContent = message;
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatDuration(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
  }

  function formatDateTime(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    } catch {
      return iso;
    }
  }

  /* ========================================================================
     Storage & Theme
     ======================================================================== */
  function loadPersistence() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.saved) || "[]");
      const wrong = JSON.parse(localStorage.getItem(STORAGE_KEYS.wrong) || "[]");
      const attempts = JSON.parse(localStorage.getItem(STORAGE_KEYS.attempts) || "[]");
      if (Array.isArray(saved)) state.savedIds = new Set(saved);
      if (Array.isArray(wrong)) state.wrongIds = new Set(wrong);
      if (Array.isArray(attempts)) state.attempts = attempts;
    } catch {
      state.savedIds = new Set();
      state.wrongIds = new Set();
      state.attempts = [];
    }
  }

  function savePersistence() {
    try {
      localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify([...state.savedIds]));
      localStorage.setItem(STORAGE_KEYS.wrong, JSON.stringify([...state.wrongIds]));
      localStorage.setItem(STORAGE_KEYS.attempts, JSON.stringify(state.attempts.slice(0, 50)));
    } catch {
      // Ignore quota errors on restricted storage environments
    }
  }

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    const btn = $("theme-toggle");
    const label = $("theme-toggle-text");
    if (btn) {
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối");
    }
    if (label) {
      label.textContent = isDark ? "Sáng" : "Tối";
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, isDark ? "dark" : "light");
    } catch {
      // Ignore
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEYS.theme);
    } catch {
      saved = null;
    }
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }
  }

  /* ========================================================================
     Navigation & Dialogs
     ======================================================================== */
  function openConfirmDialog(title, description, okLabel, onConfirm) {
    const dialog = $("confirm-dialog");
    $("confirm-dialog-title").textContent = title;
    $("confirm-dialog-desc").textContent = description;
    $("btn-confirm-ok").textContent = okLabel || "Xác nhận";
    state.pendingConfirm = onConfirm;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeDialog(dialogId) {
    const dialog = $(dialogId);
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  function switchView(targetView, skipSessionCheck) {
    if (!["studio", "bank", "history"].includes(targetView)) return;

    if (!skipSessionCheck && state.session && !state.session.finished && targetView !== "studio") {
      openConfirmDialog(
        "Rời khỏi bài đang làm?",
        "Bạn đang làm dở một phiên luyện đề. Nếu chuyển sang mục khác, tiến độ bài làm hiện tại sẽ không được lưu.",
        "Chuyển mục",
        () => {
          stopTimer();
          state.session = null;
          showStudioSubView("setup");
          switchView(targetView, true);
        }
      );
      return;
    }

    state.activeView = targetView;

    // Update desktop ARIA tabs
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      const selected = tab.dataset.view === targetView;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });

    // Update mobile bottom nav
    document.querySelectorAll(".mobile-nav-btn").forEach((btn) => {
      const active = btn.dataset.view === targetView;
      btn.classList.toggle("active", active);
      if (active) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    // Toggle panels
    ["studio", "bank", "history"].forEach((view) => {
      const panel = $("panel-" + view);
      if (panel) panel.hidden = view !== targetView;
    });

    if (targetView === "bank") {
      renderBankList();
    } else if (targetView === "history") {
      renderHistoryView();
    } else if (targetView === "studio") {
      updateSetupStats();
    }
  }

  function showStudioSubView(sub) {
    $("studio-setup").hidden = sub !== "setup";
    $("studio-active").hidden = sub !== "active";
    $("studio-result").hidden = sub !== "result";
  }

  /* ========================================================================
     Setup Screen
     ======================================================================== */
  function getChapterById(chId) {
    return state.bank.chapters.find((c) => c.id === chId);
  }

  function getFilteredSetupQuestions() {
    const diff = $("setup-difficulty").value;
    return state.bank.questions.filter((q) => {
      if (!state.selectedChapters.has(q.chapter)) return false;
      if (diff !== "all" && q.difficulty !== diff) return false;
      return true;
    });
  }

  function renderChapterChecklist() {
    const container = $("chapter-checklist");
    const counts = {};
    state.bank.questions.forEach((q) => {
      counts[q.chapter] = (counts[q.chapter] || 0) + 1;
    });

    container.innerHTML = state.bank.chapters
      .map((ch) => {
        const checked = state.selectedChapters.has(ch.id) ? "checked" : "";
        const count = counts[ch.id] || 0;
        return `
          <label class="chapter-item">
            <input type="checkbox" value="${ch.id}" ${checked} data-chapter-checkbox="${ch.id}">
            <div>
              <div class="chapter-title-row">
                <span class="chapter-code">${escapeHtml(ch.code)}</span>
                <span class="chapter-name">${escapeHtml(ch.title)}</span>
              </div>
              <p class="chapter-summary">${escapeHtml(ch.summary)}</p>
            </div>
            <span class="chapter-count">${count} câu</span>
          </label>
        `;
      })
      .join("");

    container.querySelectorAll("input[data-chapter-checkbox]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = Number(cb.value);
        if (cb.checked) state.selectedChapters.add(id);
        else state.selectedChapters.delete(id);
        updateSetupMatchInfo();
      });
    });
  }

  function updateSetupStats() {
    const total = state.bank ? state.bank.questions.length : 0;
    const wrongCount = state.wrongIds.size;
    const savedCount = state.savedIds.size;

    $("bank-meta-sub").textContent = `${total} câu hỏi | 5 chương lý thuyết`;
    $("stat-total-bank").textContent = String(total);
    $("stat-wrong-bank").textContent = String(wrongCount);
    $("stat-saved-bank").textContent = String(savedCount);

    const navWrong = $("nav-wrong-count");
    navWrong.textContent = String(wrongCount);
    navWrong.hidden = wrongCount === 0;

    const btnWrong = $("btn-preset-wrong");
    const metaWrong = $("preset-wrong-meta");
    if (wrongCount > 0) {
      btnWrong.disabled = false;
      metaWrong.textContent = `${wrongCount} câu cần khắc phục ngay`;
    } else {
      btnWrong.disabled = true;
      metaWrong.textContent = "Chưa có câu sai nào được lưu";
    }

    const btnSaved = $("btn-preset-saved");
    const metaSaved = $("preset-saved-meta");
    if (savedCount > 0) {
      btnSaved.disabled = false;
      metaSaved.textContent = `${savedCount} câu đã lưu để xem lại`;
    } else {
      btnSaved.disabled = true;
      metaSaved.textContent = "Chưa có câu đánh dấu nào";
    }

    updateSetupMatchInfo();
  }

  function updateSetupMatchInfo() {
    const matching = getFilteredSetupQuestions();
    const countVal = $("setup-count").value;
    const take = countVal === "all" ? matching.length : Math.min(Number(countVal), matching.length);
    const errEl = $("setup-error-msg");
    const startBtn = $("btn-start-quiz");

    if (matching.length === 0) {
      $("setup-match-info").textContent = "Chưa có câu hỏi nào phù hợp với lựa chọn hiện tại.";
      errEl.textContent = "Hãy chọn ít nhất 1 chương học có câu hỏi phù hợp để bắt đầu.";
      errEl.hidden = false;
      startBtn.disabled = true;
      startBtn.textContent = "Chọn chương để bắt đầu";
    } else {
      errEl.hidden = true;
      $("setup-match-info").textContent = `Tìm thấy ${matching.length} câu phù hợp. Phiên làm bài sẽ gồm ${take} câu.`;
      startBtn.disabled = false;
      const mode = document.querySelector('input[name="study-mode"]:checked').value;
      startBtn.textContent = mode === "exam" ? `Bắt đầu thi thử (${take} câu)` : `Bắt đầu ôn tập (${take} câu)`;
    }
  }

  /* ========================================================================
     Quiz Engine (Practice & Exam)
     ======================================================================== */
  function buildSessionItems(questions, shouldShuffleQ, shouldShuffleOpt) {
    const list = shouldShuffleQ ? shuffleArray(questions) : questions.slice();
    return list.map((q) => {
      let optionOrder = [0, 1, 2, 3];
      if (shouldShuffleOpt) {
        optionOrder = shuffleArray(optionOrder);
      }
      const displayOptions = optionOrder.map((origIdx) => q.options[origIdx]);
      const displayAnswer = optionOrder.indexOf(q.answer);
      return {
        raw: q,
        displayOptions,
        displayAnswer,
        selected: null,
        locked: false,
      };
    });
  }

  function startSession(questions, options) {
    if (!questions || questions.length === 0) return;

    const mode = options.mode || "practice";
    const durationSec = mode === "exam" ? (options.durationMin || 30) * 60 : 0;
    const items = buildSessionItems(questions, options.shuffleQ !== false, options.shuffleOpt !== false);

    stopTimer();
    state.session = {
      mode,
      title: options.title || (mode === "exam" ? "Thi thử tính giờ" : "Ôn tập tức thì"),
      items,
      currentIndex: 0,
      startedAt: Date.now(),
      elapsedSec: 0,
      remainingSec: durationSec,
      paused: false,
      finished: false,
    };

    switchView("studio", true);
    showStudioSubView("active");

    $("active-mode-label").textContent = state.session.title;
    $("btn-finish-session").textContent = mode === "exam" ? "Nộp bài" : "Kết thúc & Xem điểm";
    $("active-timer-group").hidden = mode !== "exam";
    $("pause-overlay").hidden = true;
    $("question-card-body").hidden = false;

    if (mode === "exam") {
      updateTimerDisplay();
      startTimer();
    }

    renderActiveQuestion();
    renderQuestionMatrices();
    announce(`Bắt đầu phiên ${state.session.title} gồm ${items.length} câu hỏi.`);
  }

  function startTimer() {
    stopTimer();
    state.timerInterval = window.setInterval(() => {
      if (!state.session || state.session.finished || state.session.paused) return;
      state.session.elapsedSec += 1;
      if (state.session.mode === "exam") {
        state.session.remainingSec = Math.max(0, state.session.remainingSec - 1);
        updateTimerDisplay();
        if (state.session.remainingSec === 0) {
          finishSession(true);
        }
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    if (!state.session) return;
    const el = $("active-timer-display");
    el.textContent = formatDuration(state.session.remainingSec);
    el.classList.toggle("timer-low", state.session.remainingSec <= 120);
  }

  function togglePauseTimer() {
    if (!state.session || state.session.mode !== "exam" || state.session.finished) return;
    state.session.paused = !state.session.paused;
    $("pause-overlay").hidden = !state.session.paused;
    $("question-card-body").hidden = state.session.paused;
    $("btn-pause-timer").textContent = state.session.paused ? "Tiếp tục" : "Tạm dừng";
    announce(state.session.paused ? "Đã tạm dừng đồng hồ làm bài." : "Đã tiếp tục làm bài.");
  }

  function renderActiveQuestion() {
    const s = state.session;
    if (!s) return;

    const item = s.items[s.currentIndex];
    const q = item.raw;
    const ch = getChapterById(q.chapter);
    const total = s.items.length;
    const answeredCount = s.items.filter((it) => it.selected !== null).length;

    $("active-progress-text").textContent = `${String(s.currentIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    const pct = Math.round((answeredCount / total) * 100);
    $("active-progress-fill").style.width = `${pct}%`;
    $("active-progress-bar").setAttribute("aria-valuenow", String(pct));
    $("sidebar-ratio").textContent = `${answeredCount}/${total}`;
    $("q-answered-count").textContent = `Đã trả lời ${answeredCount}/${total}`;

    // Re-trigger subtle transition on question switch
    const card = $("question-card-body");
    card.style.animation = "none";
    void card.offsetWidth;
    card.style.animation = "";

    $("q-chapter-code").textContent = ch ? ch.code : `CH.0${q.chapter}`;
    const sectionEl = $("q-section-label");
    sectionEl.textContent = q.section;
    sectionEl.hidden = s.mode === "exam";

    const diffEl = $("q-diff-label");
    diffEl.textContent = DIFF_LABELS[q.difficulty] || q.difficulty;
    diffEl.className = "tag tag-diff tag-diff-" + q.difficulty;

    const isFlagged = state.savedIds.has(q.id);
    const flagBtn = $("btn-flag-question");
    flagBtn.setAttribute("aria-pressed", String(isFlagged));
    $("flag-btn-label").textContent = isFlagged ? "Đã đánh dấu" : "Đánh dấu";

    $("q-prompt-text").textContent = `Câu ${s.currentIndex + 1}: ${q.question}`;

    // Render 4 options
    const optList = $("q-options-list");
    optList.innerHTML = item.displayOptions
      .map((optText, idx) => {
        const classes = ["option-btn"];
        let badge = "";
        const disabled = s.mode === "practice" && item.locked;

        if (s.mode === "practice" && item.locked) {
          if (idx === item.displayAnswer) {
            classes.push("is-correct");
            badge = "Đáp án đúng";
          } else if (idx === item.selected) {
            classes.push("is-wrong");
            badge = "Bạn chọn sai";
          }
        } else if (item.selected === idx) {
          classes.push("is-selected");
          badge = "Đã chọn";
        }

        return `
          <button type="button" class="${classes.join(" ")}" data-opt-index="${idx}" ${disabled ? "disabled" : ""}>
            <span class="option-key" aria-hidden="true">${LETTERS[idx]}</span>
            <span class="option-text">${escapeHtml(optText)}</span>
            ${badge ? `<span class="option-badge">${badge}</span>` : ""}
          </button>
        `;
      })
      .join("");

    optList.querySelectorAll("button[data-opt-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectOption(Number(btn.dataset.optIndex));
      });
    });

    // Explanation box in practice mode
    const expBox = $("q-explanation-box");
    if (s.mode === "practice" && item.locked) {
      const isRight = item.selected === item.displayAnswer;
      expBox.hidden = false;
      expBox.className = "explanation-box " + (isRight ? "verdict-ok" : "verdict-err");
      $("q-verdict-label").textContent = isRight
        ? `Chính xác! Đáp án ${LETTERS[item.displayAnswer]}.`
        : `Chưa chính xác. Đáp án đúng là ${LETTERS[item.displayAnswer]}.`;
      const termEl = $("q-term-label");
      if (q.term) {
        termEl.textContent = q.term;
        termEl.hidden = false;
      } else {
        termEl.hidden = true;
      }
      $("q-explanation-text").textContent = q.explanation;
    } else {
      expBox.hidden = true;
    }

    $("btn-prev-q").disabled = s.currentIndex === 0;
    const isLast = s.currentIndex === total - 1;
    $("btn-next-q").textContent = isLast ? (s.mode === "exam" ? "Nộp bài" : "Xem kết quả") : "Câu tiếp theo";
  }

  function selectOption(optIdx) {
    const s = state.session;
    if (!s || s.finished || s.paused) return;
    const item = s.items[s.currentIndex];
    if (s.mode === "practice" && item.locked) return;

    item.selected = optIdx;
    if (s.mode === "practice") {
      item.locked = true;
      const isRight = optIdx === item.displayAnswer;
      if (isRight) {
        state.wrongIds.delete(item.raw.id);
        announce(`Chính xác. Đáp án ${LETTERS[item.displayAnswer]}.`);
      } else {
        state.wrongIds.add(item.raw.id);
        announce(`Chưa đúng. Đáp án đúng là ${LETTERS[item.displayAnswer]}.`);
      }
      savePersistence();
      updateSetupStats();
    } else {
      announce(`Đã chọn phương án ${LETTERS[optIdx]} cho câu ${s.currentIndex + 1}.`);
    }

    renderActiveQuestion();
    renderQuestionMatrices();
  }

  function renderQuestionMatrices() {
    const s = state.session;
    if (!s) return;

    const html = s.items
      .map((item, idx) => {
        const classes = ["matrix-btn"];
        if (idx === s.currentIndex) classes.push("is-current");
        if (s.mode === "practice" && item.locked) {
          classes.push(item.selected === item.displayAnswer ? "is-correct" : "is-wrong");
        } else if (item.selected !== null) {
          classes.push("is-answered");
        }
        if (state.savedIds.has(item.raw.id)) classes.push("is-flagged");
        return `<button type="button" class="${classes.join(" ")}" data-jump-index="${idx}" aria-label="Đi tới câu ${idx + 1}">${idx + 1}</button>`;
      })
      .join("");

    ["question-matrix", "mobile-question-matrix"].forEach((id) => {
      const box = $(id);
      if (!box) return;
      box.innerHTML = html;
      box.querySelectorAll("button[data-jump-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.currentIndex = Number(btn.dataset.jumpIndex);
          renderActiveQuestion();
          renderQuestionMatrices();
          closeDialog("nav-drawer-dialog");
        });
      });
    });
  }

  function toggleCurrentFlag() {
    const s = state.session;
    if (!s || s.finished) return;
    const qId = s.items[s.currentIndex].raw.id;
    toggleBookmarkById(qId);
    renderActiveQuestion();
    renderQuestionMatrices();
  }

  function toggleBookmarkById(qId) {
    if (state.savedIds.has(qId)) {
      state.savedIds.delete(qId);
      announce("Đã bỏ đánh dấu câu hỏi.");
    } else {
      state.savedIds.add(qId);
      announce("Đã đánh dấu câu hỏi để xem lại.");
    }
    savePersistence();
    updateSetupStats();
  }

  function requestFinishSession() {
    const s = state.session;
    if (!s || s.finished) return;
    const unanswered = s.items.filter((it) => it.selected === null).length;
    if (unanswered > 0) {
      openConfirmDialog(
        "Nộp bài khi còn câu chưa chọn?",
        `Bạn còn ${unanswered} câu chưa chọn đáp án. Các câu bỏ trống sẽ tính là chưa đúng. Bạn vẫn muốn nộp bài ngay?`,
        "Nộp bài ngay",
        () => finishSession(false)
      );
    } else {
      finishSession(false);
    }
  }

  function finishSession(isTimeout) {
    const s = state.session;
    if (!s || s.finished) return;
    s.finished = true;
    stopTimer();

    const elapsedSec =
      s.mode === "exam"
        ? s.elapsedSec
        : Math.max(1, Math.round((Date.now() - s.startedAt) / 1000));

    let correctCount = 0;
    const wrongQuestions = [];
    const byChapter = {};

    s.items.forEach((item) => {
      const ch = item.raw.chapter;
      if (!byChapter[ch]) byChapter[ch] = { chapter: ch, correct: 0, total: 0 };
      byChapter[ch].total += 1;

      const isRight = item.selected === item.displayAnswer;
      if (isRight) {
        correctCount += 1;
        byChapter[ch].correct += 1;
        state.wrongIds.delete(item.raw.id);
      } else {
        wrongQuestions.push(item.raw);
        if (item.selected !== null || s.mode === "exam") {
          state.wrongIds.add(item.raw.id);
        }
      }
    });

    const total = s.items.length;
    const percent = Math.round((correctCount / total) * 100);

    const attemptRecord = {
      id: "att-" + Date.now(),
      timestamp: new Date().toISOString(),
      mode: s.mode,
      title: s.title,
      correct: correctCount,
      total,
      percent,
      elapsedSec,
      byChapter: Object.values(byChapter),
    };

    state.attempts.unshift(attemptRecord);
    savePersistence();
    updateSetupStats();

    state.lastResult = {
      session: s,
      attempt: attemptRecord,
      wrongQuestions,
      isTimeout,
    };
    state.reviewFilter = "all";

    renderResultScreen();
    showStudioSubView("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
    announce(`Hoàn thành bài làm: đúng ${correctCount} trên ${total} câu (${percent}%).`);
  }

  /* ========================================================================
     Result & Review Screen
     ======================================================================== */
  function renderResultScreen() {
    const res = state.lastResult;
    if (!res) return;
    const { attempt, wrongQuestions, isTimeout } = res;

    $("result-mode-kicker").textContent = isTimeout
      ? `${attempt.title} (Hết giờ, hệ thống tự nộp)`
      : attempt.title;
    $("result-headline").textContent = `${attempt.correct} / ${attempt.total} câu đúng`;

    if (attempt.percent >= 80) {
      $("result-subtext").textContent = "Bạn nắm chắc phần lớn kiến thức trọng tâm trong phạm vi vừa làm.";
    } else if (attempt.percent >= 50) {
      $("result-subtext").textContent = "Bạn đã nắm khung cơ bản. Hãy xem kỹ lời giải các câu sai và khối Lưu ý ở từng chương.";
    } else {
      $("result-subtext").textContent = "Cần ôn lại kỹ lý thuyết nền và thử chế độ Ôn tập tức thì theo từng chương nhỏ.";
    }

    $("result-percent").textContent = `${attempt.percent}%`;
    $("result-time").textContent = formatDuration(attempt.elapsedSec);
    $("result-wrong-total").textContent = String(attempt.total - attempt.correct);

    const retryBtn = $("btn-retry-wrong-result");
    if (wrongQuestions.length > 0) {
      retryBtn.disabled = false;
      retryBtn.textContent = `Làm lại ${wrongQuestions.length} câu sai`;
    } else {
      retryBtn.disabled = true;
      retryBtn.textContent = "Không có câu sai";
    }

    // Per-chapter breakdown
    const breakdownEl = $("result-chapter-breakdown");
    breakdownEl.innerHTML = attempt.byChapter
      .sort((a, b) => a.chapter - b.chapter)
      .map((row) => {
        const ch = getChapterById(row.chapter);
        const pct = Math.round((row.correct / row.total) * 100);
        const fillClass = pct >= 80 ? "bar-ok" : pct < 50 ? "bar-err" : "";
        return `
          <div class="breakdown-row">
            <div class="breakdown-top">
              <span class="breakdown-name">${escapeHtml(ch.code)}: ${escapeHtml(ch.title)}</span>
              <span class="breakdown-stat mono">${row.correct}/${row.total} (${pct}%)</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill ${fillClass}" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    document.querySelectorAll("[data-review-filter]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.reviewFilter === state.reviewFilter);
    });
    renderReviewList();
  }

  function renderReviewList() {
    const res = state.lastResult;
    if (!res) return;
    const listEl = $("result-review-list");

    const filtered = res.session.items
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        const isRight = item.selected === item.displayAnswer;
        if (state.reviewFilter === "wrong") return !isRight;
        if (state.reviewFilter === "correct") return isRight;
        if (state.reviewFilter === "flagged") return state.savedIds.has(item.raw.id);
        return true;
      });

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="state-card">
          <p class="state-title">Không có câu nào trong nhóm lọc này</p>
          <p class="state-desc">Hãy chọn bộ lọc khác để xem toàn bộ đáp án của lượt làm bài.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered
      .map(({ item, idx }) => {
        const q = item.raw;
        const ch = getChapterById(q.chapter);
        const isRight = item.selected === item.displayAnswer;
        const statusText = item.selected === null ? "Bỏ trống" : isRight ? "Trả lời đúng" : "Trả lời sai";
        const cardClass = isRight ? "is-card-correct" : "is-card-wrong";

        const optsHtml = item.displayOptions
          .map((opt, optIdx) => {
            const cls = ["review-opt"];
            let note = "";
            if (optIdx === item.displayAnswer) {
              cls.push("opt-right");
              note = "Đáp án đúng";
            } else if (optIdx === item.selected) {
              cls.push("opt-user-wrong");
              note = "Bạn đã chọn";
            }
            return `
              <li class="${cls.join(" ")}">
                <span><strong>${LETTERS[optIdx]}.</strong> ${escapeHtml(opt)}</span>
                ${note ? `<span class="mono">${note}</span>` : ""}
              </li>
            `;
          })
          .join("");

        return `
          <article class="review-card ${cardClass}">
            <div class="q-meta-row">
              <div class="q-tags">
                <span class="tag tag-code mono">Câu ${idx + 1}</span>
                <span class="tag">${escapeHtml(ch.code)} · ${escapeHtml(q.section)}</span>
                <span class="tag">${statusText}</span>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" data-toggle-save-review="${q.id}">
                ${state.savedIds.has(q.id) ? "Bỏ đánh dấu" : "Đánh dấu"}
              </button>
            </div>
            <p class="review-q-text">${escapeHtml(q.question)}</p>
            <ul class="review-options">${optsHtml}</ul>
            <p class="review-explain"><strong>Giải thích:</strong> ${escapeHtml(q.explanation)}</p>
          </article>
        `;
      })
      .join("");

    listEl.querySelectorAll("button[data-toggle-save-review]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleBookmarkById(btn.dataset.toggleSaveReview);
        renderReviewList();
      });
    });
  }

  /* ========================================================================
     Workspace 2: Question Bank
     ======================================================================== */
  function populateBankChapterSelect() {
    const select = $("bank-chapter-filter");
    select.innerHTML =
      `<option value="all">Tất cả 5 chương (${state.bank.questions.length} câu)</option>` +
      state.bank.chapters
        .map((ch) => `<option value="${ch.id}">${escapeHtml(ch.code)}: ${escapeHtml(ch.title)}</option>`)
        .join("");
  }

  function getFilteredBankQuestions() {
    const query = $("bank-search").value.trim().toLowerCase();
    const chVal = $("bank-chapter-filter").value;
    const diffVal = $("bank-diff-filter").value;
    const statusVal = $("bank-status-filter").value;

    return state.bank.questions.filter((q) => {
      if (chVal !== "all" && q.chapter !== Number(chVal)) return false;
      if (diffVal !== "all" && q.difficulty !== diffVal) return false;
      if (statusVal === "saved" && !state.savedIds.has(q.id)) return false;
      if (statusVal === "wrong" && !state.wrongIds.has(q.id)) return false;
      if (query) {
        const haystack = [q.question, q.explanation, q.section, q.term || "", ...q.options]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  function renderBankList() {
    if (!state.bank) return;
    const items = getFilteredBankQuestions();
    const listEl = $("bank-list");
    const emptyEl = $("bank-empty");
    const practiceBtn = $("btn-practice-filtered");

    $("btn-clear-search").hidden = $("bank-search").value.trim().length === 0;
    $("bank-count-label").textContent = `Hiển thị ${items.length} / ${state.bank.questions.length} câu hỏi`;
    practiceBtn.disabled = items.length === 0;

    if (items.length === 0) {
      listEl.innerHTML = "";
      emptyEl.hidden = false;
      $("bank-pagination").hidden = true;
      return;
    }

    emptyEl.hidden = true;
    const visibleItems = items.slice(0, state.bankVisibleLimit);
    const remaining = items.length - visibleItems.length;
    const pagEl = $("bank-pagination");
    if (remaining > 0) {
      pagEl.hidden = false;
      $("btn-bank-load-more").textContent = `Xem thêm ${Math.min(50, remaining)} câu (còn ${remaining} câu)`;
      $("btn-bank-show-all").textContent = `Hiện tất cả ${items.length} câu`;
    } else {
      pagEl.hidden = true;
    }

    listEl.innerHTML = visibleItems
      .map((q) => {
        const ch = getChapterById(q.chapter);
        const revealed = state.bankShowAllAnswers || state.bankRevealedIds.has(q.id);
        const isSaved = state.savedIds.has(q.id);
        const isWrong = state.wrongIds.has(q.id);

        const optsHtml = q.options
          .map((opt, idx) => {
            const rightClass = revealed && idx === q.answer ? "opt-right" : "";
            return `
              <li class="review-opt ${rightClass}">
                <span><strong>${LETTERS[idx]}.</strong> ${escapeHtml(opt)}</span>
                ${revealed && idx === q.answer ? `<span class="mono">Đáp án đúng</span>` : ""}
              </li>
            `;
          })
          .join("");

        return `
          <article class="review-card">
            <div class="q-meta-row">
              <div class="q-tags">
                <span class="tag tag-code mono">${escapeHtml(ch.code)}</span>
                <span class="tag">${escapeHtml(q.section)}</span>
                <span class="tag tag-diff-${q.difficulty}">${escapeHtml(DIFF_LABELS[q.difficulty])}</span>
                ${isWrong ? `<span class="tag tag-err">Từng sai</span>` : ""}
              </div>
              <button type="button" class="btn btn-ghost btn-sm flag-btn" aria-pressed="${isSaved}" data-bank-save="${q.id}">
                ${isSaved ? "Đã đánh dấu" : "Đánh dấu"}
              </button>
            </div>
            <p class="review-q-text">${escapeHtml(q.question)}</p>
            <ul class="review-options">${optsHtml}</ul>
            ${
              revealed
                ? `<p class="review-explain"><strong>Giải thích (${escapeHtml(q.term || q.section)}):</strong> ${escapeHtml(q.explanation)}</p>`
                : ""
            }
            <div class="bank-card-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-bank-reveal="${q.id}" aria-expanded="${revealed}">
                ${revealed ? "Ẩn đáp án" : "Xem đáp án và giải thích"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    listEl.querySelectorAll("button[data-bank-reveal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.bankReveal;
        if (state.bankShowAllAnswers) {
          state.bankShowAllAnswers = false;
          state.bankRevealedIds = new Set(items.map((x) => x.id));
          state.bankRevealedIds.delete(id);
          updateToggleAllAnswersBtn();
        } else if (state.bankRevealedIds.has(id)) {
          state.bankRevealedIds.delete(id);
        } else {
          state.bankRevealedIds.add(id);
        }
        renderBankList();
      });
    });

    listEl.querySelectorAll("button[data-bank-save]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleBookmarkById(btn.dataset.bankSave);
        renderBankList();
      });
    });
  }

  function updateToggleAllAnswersBtn() {
    const btn = $("btn-toggle-all-answers");
    btn.setAttribute("aria-pressed", String(state.bankShowAllAnswers));
    btn.textContent = state.bankShowAllAnswers ? "Ẩn tất cả đáp án" : "Hiện tất cả đáp án";
  }

  /* ========================================================================
     Workspace 3: History & Mastery
     ======================================================================== */
  function renderHistoryView() {
    const hasData = state.attempts.length > 0 || state.wrongIds.size > 0 || state.savedIds.size > 0;
    $("history-empty").hidden = hasData;
    $("history-content").hidden = !hasData;
    $("btn-clear-history").hidden = !hasData;

    if (!hasData) return;

    // Aggregate per-chapter accuracy from real attempts
    const agg = {};
    state.bank.chapters.forEach((ch) => {
      agg[ch.id] = { ch, correct: 0, total: 0 };
    });
    state.attempts.forEach((att) => {
      (att.byChapter || []).forEach((row) => {
        if (agg[row.chapter]) {
          agg[row.chapter].correct += row.correct;
          agg[row.chapter].total += row.total;
        }
      });
    });

    $("history-chapter-mastery").innerHTML = Object.values(agg)
      .map(({ ch, correct, total }) => {
        const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
        const fillClass = total === 0 ? "" : pct >= 80 ? "bar-ok" : pct < 50 ? "bar-err" : "";
        const label = total > 0 ? `${correct}/${total} lượt đúng (${pct}%)` : "Chưa làm lượt nào";
        return `
          <div class="breakdown-row">
            <div class="breakdown-top">
              <span class="breakdown-name">${escapeHtml(ch.code)}: ${escapeHtml(ch.title)}</span>
              <span class="breakdown-stat mono">${label}</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill ${fillClass}" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    // Focus queues
    const wCount = state.wrongIds.size;
    const sCount = state.savedIds.size;
    $("history-wrong-summary").textContent = wCount > 0 ? `${wCount} câu cần khắc phục` : "Không có câu sai tồn đọng";
    $("btn-history-retry-wrong").disabled = wCount === 0;
    $("history-saved-summary").textContent = sCount > 0 ? `${sCount} câu đã lưu để xem lại` : "Chưa đánh dấu câu nào";
    $("btn-history-retry-saved").disabled = sCount === 0;

    // Attempt table
    const tbody = $("history-table-body");
    if (state.attempts.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5">Chưa có lượt làm bài hoàn chỉnh nào.</td></tr>`;
    } else {
      tbody.innerHTML = state.attempts
        .map(
          (att) => `
          <tr>
            <td class="mono">${escapeHtml(formatDateTime(att.timestamp))}</td>
            <td>${escapeHtml(att.title)}</td>
            <td class="mono">${att.correct}/${att.total}</td>
            <td class="mono"><strong>${att.percent}%</strong></td>
            <td class="mono">${formatDuration(att.elapsedSec)}</td>
          </tr>
        `
        )
        .join("");
    }
  }

  /* ========================================================================
     Event Binding & Keyboard Shortcuts
     ======================================================================== */
  function bindEvents() {
    $("theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });

    // Desktop tabs + keyboard arrow support (ARIA Tabs pattern)
    const tabs = [...document.querySelectorAll(".nav-tab")];
    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const next = e.key === "ArrowRight" ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
          tabs[next].focus();
          switchView(tabs[next].dataset.view);
        }
      });
    });

    document.querySelectorAll(".mobile-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.querySelector('[data-nav="studio"]').addEventListener("click", (e) => {
      e.preventDefault();
      switchView("studio");
    });

    // Setup controls
    $("btn-select-all-chapters").addEventListener("click", () => {
      state.bank.chapters.forEach((c) => state.selectedChapters.add(c.id));
      renderChapterChecklist();
      updateSetupMatchInfo();
    });

    $("btn-clear-chapters").addEventListener("click", () => {
      state.selectedChapters.clear();
      renderChapterChecklist();
      updateSetupMatchInfo();
    });

    $("setup-difficulty").addEventListener("change", updateSetupMatchInfo);
    $("setup-count").addEventListener("change", updateSetupMatchInfo);

    document.querySelectorAll('input[name="study-mode"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        const isExam = radio.value === "exam" && radio.checked;
        $("exam-timer-row").hidden = !isExam;
        updateSetupMatchInfo();
      });
    });

    $("btn-start-quiz").addEventListener("click", () => {
      const pool = getFilteredSetupQuestions();
      if (pool.length === 0) return;
      const countVal = $("setup-count").value;
      const shuffleQ = $("setup-shuffle-questions").checked;
      const shuffleOpt = $("setup-shuffle-options").checked;
      const mode = document.querySelector('input[name="study-mode"]:checked').value;
      const durationMin = Number($("setup-duration").value);

      const ordered = shuffleQ ? shuffleArray(pool) : pool.slice();
      const chosen = countVal === "all" ? ordered : ordered.slice(0, Number(countVal));
      startSession(chosen, {
        mode,
        durationMin,
        shuffleQ: false,
        shuffleOpt,
        title: mode === "exam" ? `Thi thử (${chosen.length} câu)` : `Ôn tập (${chosen.length} câu)`,
      });
    });

    // Quick presets: balanced 12 questions per chapter = 60 questions
    $("btn-preset-mock").addEventListener("click", () => {
      const chosen = [];
      state.bank.chapters.forEach((ch) => {
        const chPool = shuffleArray(state.bank.questions.filter((q) => q.chapter === ch.id));
        chosen.push(...chPool.slice(0, 12));
      });
      startSession(shuffleArray(chosen), {
        mode: "exam",
        durationMin: 45,
        shuffleQ: false,
        shuffleOpt: true,
        title: "Đề thi tổng hợp 5 chương",
      });
    });

    $("btn-preset-wrong").addEventListener("click", launchWrongPractice);
    $("btn-preset-saved").addEventListener("click", launchSavedPractice);

    // Active session controls
    $("btn-flag-question").addEventListener("click", toggleCurrentFlag);
    $("btn-pause-timer").addEventListener("click", togglePauseTimer);
    $("btn-resume-timer").addEventListener("click", togglePauseTimer);

    $("btn-prev-q").addEventListener("click", () => {
      if (!state.session || state.session.currentIndex <= 0) return;
      state.session.currentIndex -= 1;
      renderActiveQuestion();
      renderQuestionMatrices();
    });

    $("btn-next-q").addEventListener("click", () => {
      if (!state.session) return;
      if (state.session.currentIndex < state.session.items.length - 1) {
        state.session.currentIndex += 1;
        renderActiveQuestion();
        renderQuestionMatrices();
      } else {
        requestFinishSession();
      }
    });

    $("btn-finish-session").addEventListener("click", requestFinishSession);

    $("btn-exit-session").addEventListener("click", () => {
      openConfirmDialog(
        "Thoát phiên làm bài?",
        "Tiến độ của phiên làm bài hiện tại sẽ không được lưu vào lịch sử. Bạn có chắc muốn quay về màn hình chọn đề?",
        "Thoát về chọn đề",
        () => {
          stopTimer();
          state.session = null;
          showStudioSubView("setup");
        }
      );
    });

    $("btn-open-nav-drawer").addEventListener("click", () => {
      const dlg = $("nav-drawer-dialog");
      if (typeof dlg.showModal === "function") dlg.showModal();
      else dlg.setAttribute("open", "");
    });

    document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => closeDialog(btn.dataset.closeDialog));
    });

    // Confirm dialog buttons
    $("btn-confirm-cancel").addEventListener("click", () => {
      state.pendingConfirm = null;
      closeDialog("confirm-dialog");
    });

    $("btn-confirm-ok").addEventListener("click", () => {
      const fn = state.pendingConfirm;
      state.pendingConfirm = null;
      closeDialog("confirm-dialog");
      if (typeof fn === "function") fn();
    });

    // Result screen controls
    $("btn-retry-wrong-result").addEventListener("click", () => {
      if (!state.lastResult || state.lastResult.wrongQuestions.length === 0) return;
      startSession(state.lastResult.wrongQuestions, {
        mode: "practice",
        shuffleQ: true,
        shuffleOpt: true,
        title: `Ôn lại ${state.lastResult.wrongQuestions.length} câu sai`,
      });
    });

    $("btn-new-session").addEventListener("click", () => {
      state.session = null;
      showStudioSubView("setup");
      updateSetupStats();
    });

    document.querySelectorAll("[data-review-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.dataset.reviewFilter;
        document.querySelectorAll("[data-review-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderReviewList();
      });
    });

    // Bank controls
    $("bank-search").addEventListener("input", () => {
      state.bankVisibleLimit = 50;
      renderBankList();
    });
    $("btn-clear-search").addEventListener("click", () => {
      $("bank-search").value = "";
      state.bankVisibleLimit = 50;
      renderBankList();
      $("bank-search").focus();
    });
    $("bank-chapter-filter").addEventListener("change", () => {
      state.bankVisibleLimit = 50;
      renderBankList();
    });
    $("bank-diff-filter").addEventListener("change", () => {
      state.bankVisibleLimit = 50;
      renderBankList();
    });
    $("bank-status-filter").addEventListener("change", () => {
      state.bankVisibleLimit = 50;
      renderBankList();
    });

    $("btn-bank-load-more").addEventListener("click", () => {
      state.bankVisibleLimit += 50;
      renderBankList();
    });

    $("btn-bank-show-all").addEventListener("click", () => {
      state.bankVisibleLimit = state.bank.questions.length;
      renderBankList();
    });

    $("btn-reset-bank-filters").addEventListener("click", () => {
      $("bank-search").value = "";
      $("bank-chapter-filter").value = "all";
      $("bank-diff-filter").value = "all";
      $("bank-status-filter").value = "all";
      state.bankVisibleLimit = 50;
      renderBankList();
    });

    $("btn-toggle-all-answers").addEventListener("click", () => {
      state.bankShowAllAnswers = !state.bankShowAllAnswers;
      if (!state.bankShowAllAnswers) state.bankRevealedIds.clear();
      updateToggleAllAnswersBtn();
      renderBankList();
    });

    $("btn-practice-filtered").addEventListener("click", () => {
      const items = getFilteredBankQuestions();
      if (items.length === 0) return;
      startSession(items, {
        mode: "practice",
        shuffleQ: true,
        shuffleOpt: true,
        title: `Ôn theo bộ lọc (${items.length} câu)`,
      });
    });

    // History controls
    $("btn-go-studio-from-empty").addEventListener("click", () => switchView("studio"));
    $("btn-history-retry-wrong").addEventListener("click", launchWrongPractice);
    $("btn-history-retry-saved").addEventListener("click", launchSavedPractice);

    $("btn-clear-history").addEventListener("click", () => {
      openConfirmDialog(
        "Xóa toàn bộ dữ liệu học tập?",
        "Tất cả lịch sử điểm số, danh sách câu từng làm sai và câu đánh dấu lưu trên trình duyệt này sẽ bị xóa vĩnh viễn.",
        "Xóa dữ liệu",
        () => {
          state.attempts = [];
          state.wrongIds.clear();
          state.savedIds.clear();
          savePersistence();
          updateSetupStats();
          renderHistoryView();
          announce("Đã xóa toàn bộ dữ liệu học tập cục bộ.");
        }
      );
    });

    $("btn-retry-load").addEventListener("click", () => window.location.reload());

    // Keyboard shortcuts during active quiz
    document.addEventListener("keydown", (e) => {
      if (!state.session || state.session.finished || state.session.paused) return;
      if (state.activeView !== "studio") return;
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if ($("confirm-dialog").open || $("nav-drawer-dialog").open) return;

      const key = e.key.toLowerCase();
      if (["1", "2", "3", "4"].includes(key)) {
        e.preventDefault();
        selectOption(Number(key) - 1);
      } else if (["a", "b", "c", "d"].includes(key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        selectOption(["a", "b", "c", "d"].indexOf(key));
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (state.session.currentIndex < state.session.items.length - 1) {
          state.session.currentIndex += 1;
          renderActiveQuestion();
          renderQuestionMatrices();
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (state.session.currentIndex > 0) {
          state.session.currentIndex -= 1;
          renderActiveQuestion();
          renderQuestionMatrices();
        }
      } else if (key === "f" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        toggleCurrentFlag();
      }
    });
  }

  function launchWrongPractice() {
    const wrongList = state.bank.questions.filter((q) => state.wrongIds.has(q.id));
    if (wrongList.length === 0) return;
    startSession(wrongList, {
      mode: "practice",
      shuffleQ: true,
      shuffleOpt: true,
      title: `Ôn câu từng sai (${wrongList.length} câu)`,
    });
  }

  function launchSavedPractice() {
    const savedList = state.bank.questions.filter((q) => state.savedIds.has(q.id));
    if (savedList.length === 0) return;
    startSession(savedList, {
      mode: "practice",
      shuffleQ: false,
      shuffleOpt: true,
      title: `Ôn câu đánh dấu (${savedList.length} câu)`,
    });
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  function init() {
    initTheme();
    loadPersistence();
    bindEvents();

    const bank = window.QUIZ_BANK;
    if (!bank || !Array.isArray(bank.questions) || bank.questions.length === 0) {
      $("app-loading").hidden = true;
      $("app-error").hidden = false;
      $("bank-meta-sub").textContent = "Lỗi tải dữ liệu";
      return;
    }

    state.bank = bank;
    $("app-loading").hidden = true;
    $("app-error").hidden = true;

    renderChapterChecklist();
    populateBankChapterSelect();
    updateSetupStats();
    showStudioSubView("setup");
    switchView("studio", true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
