/**
 * وحدة التحكم الرئيسية للمنصة (index.html)
 * الشرح + الاختياري بتصحيح فوري + مسائل الكود برفع صورة وإرسالها لصفحة الأدمن
 */
(function () {
  const SESSIONS = (window.PYTHON_SESSIONS || []).filter((s) => s.visible !== false);
  const Storage = window.StorageService;
  const STUDENT_NAME = Storage.getDefaultStudentName();

  // State
  let currentSessionId = null;
  let currentTab = "lessons";
  let currentTaskId = null;
  let pendingImageDataUrl = null;
  let pendingImageName = "";
  let lastSavedSubmission = null;

  const $ = (id) => document.getElementById(id);

  function showToast(msg, type = "info") {
    const container = $("toastContainer");
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---- Theme ----
  function initTheme() {
    const theme = Storage.getTheme();
    Storage.setTheme(theme);
    $("themeToggleBtn").textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function toggleTheme() {
    const next = Storage.getTheme() === "dark" ? "light" : "dark";
    Storage.setTheme(next);
    $("themeToggleBtn").textContent = next === "dark" ? "☀️" : "🌙";
  }

  // ---- Image Compression Helper (keeps localStorage & Firebase fast and light) ----
  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith("image/")) {
        reject(new Error("يرجى اختيار ملف صورة صالح (PNG / JPG / WebP)."));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("تعذر قراءة الصورة."));
      reader.onload = (e) => {
        const img = new Image();
        img.onerror = () => reject(new Error("ملف الصورة غير صالح."));
        img.onload = () => {
          const MAX_W = 1280;
          const MAX_H = 1280;
          let { width, height } = img;
          if (width > MAX_W || height > MAX_H) {
            const ratio = Math.min(MAX_W / width, MAX_H / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);

          const dataUrl = canvas.toDataURL("image/jpeg", 0.78);
          const kb = Math.round((dataUrl.length * 3) / 4 / 1024);
          resolve({ dataUrl, width, height, kb, name: file.name || "screenshot.jpg" });
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // ---- Stats, Progress & Badges ----
  function computeStats() {
    const progress = Storage.getProgress();
    let totalMcqs = 0;
    let correctMcqs = 0;
    let totalTasks = 0;
    let solvedTasks = 0;

    SESSIONS.forEach((s) => {
      s.mcqs.forEach((q) => {
        totalMcqs++;
        if (progress.mcqAnswers[q.id] === q.correctIndex) correctMcqs++;
      });
      s.codingTasks.forEach((t) => {
        totalTasks++;
        if (progress.solvedTasks[t.id]) solvedTasks++;
      });
    });

    const totalItems = totalMcqs + totalTasks;
    const completedItems = correctMcqs + solvedTasks;
    const percent = totalItems ? Math.round((completedItems / totalItems) * 100) : 0;
    const xp = correctMcqs * 20 + solvedTasks * 50;

    return { totalMcqs, correctMcqs, totalTasks, solvedTasks, percent, xp };
  }

  function renderHomeStatsAndBadges() {
    const stats = computeStats();
    $("overallPercent").textContent = `${stats.percent}%`;
    $("overallProgressBar").style.width = `${stats.percent}%`;
    $("statSolvedCode").textContent = `${stats.solvedTasks}/${stats.totalTasks}`;
    $("statCorrectMcq").textContent = `${stats.correctMcqs}/${stats.totalMcqs}`;
    $("statXp").textContent = `${stats.xp} XP`;

    const badges = [
      { icon: "🚀", title: "البداية القوية", unlocked: stats.xp >= 20 },
      { icon: "🖼️", title: "أول تسليم كود", unlocked: stats.solvedTasks >= 1 },
      { icon: "🎯", title: "بطل الاختياري (10+)", unlocked: stats.correctMcqs >= 10 },
      { icon: "🔥", title: "أنهيت كل مسائل الكود", unlocked: stats.totalTasks > 0 && stats.solvedTasks >= stats.totalTasks },
      { icon: "🏆", title: "إتقان السيشن 100%", unlocked: stats.percent === 100 }
    ];

    $("badgesStrip").innerHTML = badges
      .map(
        (b) => `
      <div class="badge-item ${b.unlocked ? "unlocked" : ""}">
        <span>${b.icon}</span>
        <span>${b.title}</span>
      </div>`
      )
      .join("");
  }

  function getSessionProgress(session) {
    const progress = Storage.getProgress();
    const total = session.mcqs.length + session.codingTasks.length;
    let done = 0;
    session.mcqs.forEach((q) => {
      if (progress.mcqAnswers[q.id] === q.correctIndex) done++;
    });
    session.codingTasks.forEach((t) => {
      if (progress.solvedTasks[t.id]) done++;
    });
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }

  function renderSessionsGrid() {
    renderHomeStatsAndBadges();
    const grid = $("sessionsGrid");
    grid.innerHTML = SESSIONS.map((s) => {
      const prog = getSessionProgress(s);
      const statusClass = prog.pct === 100 ? "done" : prog.done > 0 ? "in-progress" : "new";
      const statusText = prog.pct === 100 ? "✅ مكتمل" : prog.done > 0 ? "⏳ جاري العمل" : "جديد";

      return `
        <article class="session-card ${prog.pct === 100 ? "completed" : ""}" data-session-id="${s.id}">
          <div class="session-card-top">
            <span class="session-num">${s.icon} سيشن ${s.id}</span>
            <span class="session-status ${statusClass}">${statusText}</span>
          </div>
          <h4>${escapeHtml(s.title)}</h4>
          <div class="session-card-progress">
            <div class="bar"><div class="bar-fill" style="width:${prog.pct}%"></div></div>
            <small>${prog.pct}%</small>
          </div>
          <div class="session-meta">
            <span>📖 ${s.lessons.length} دروس</span>
            <span>✅ ${s.mcqs.length} اختياري</span>
            <span>🖼️ ${s.codingTasks.length} كود</span>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".session-card").forEach((card) => {
      card.addEventListener("click", () => {
        openSession(Number(card.dataset.sessionId));
      });
    });
  }

  // ---- Navigation ----
  function showHome() {
    currentSessionId = null;
    $("sessionView").classList.add("hidden");
    $("homeView").classList.remove("hidden");
    renderSessionsGrid();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openSession(sessionId, tabName = "lessons") {
    const session = SESSIONS.find((s) => s.id === sessionId);
    if (!session) return;

    currentSessionId = sessionId;
    $("homeView").classList.add("hidden");
    $("sessionView").classList.remove("hidden");

    $("wsSessionBadge").textContent = `${session.icon} سيشن ${session.id}`;
    $("wsSessionTitle").textContent = session.title;
    $("tabCountLessons").textContent = session.lessons.length;
    $("tabCountMcq").textContent = session.mcqs.length;
    $("tabCountCoding").textContent = session.codingTasks.length;

    const idx = SESSIONS.findIndex((s) => s.id === sessionId);
    const hasMultiple = SESSIONS.length > 1;
    $("prevSessionBtn").classList.toggle("hidden", !hasMultiple);
    $("nextSessionBtn").classList.toggle("hidden", !hasMultiple);
    $("prevSessionBtn").disabled = idx <= 0;
    $("nextSessionBtn").disabled = idx >= SESSIONS.length - 1;

    renderLessons(session);
    renderMcqs(session);
    renderCodingSection(session);
    switchTab(tabName);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchTab(tabName) {
    currentTab = tabName;
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    $("tabLessons").classList.toggle("hidden", tabName !== "lessons");
    $("tabMcq").classList.toggle("hidden", tabName !== "mcq");
    $("tabCoding").classList.toggle("hidden", tabName !== "coding");
  }

  // ---- Tab 1: Lessons ----
  function renderLessons(session) {
    const container = $("lessonsContainer");
    container.innerHTML = session.lessons
      .map(
        (lesson) => `
      <div class="lesson-card">
        <h3>📘 ${escapeHtml(lesson.title)}</h3>
        <div class="lesson-body">${lesson.content}</div>
        ${
          lesson.exampleCode
            ? `
          <div class="code-example-box">
            <div class="code-example-header">
              <span>Python Example</span>
            </div>
            <pre class="code-example-pre">${escapeHtml(lesson.exampleCode)}</pre>
          </div>`
            : ""
        }
      </div>`
      )
      .join("");

    container.innerHTML += `
      <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap; margin-top:8px;">
        <button class="btn btn-primary" id="jumpToMcqBtn">✅ أسئلة الاختياري</button>
        <button class="btn btn-sky" id="jumpToCodingBtn">🖼️ مسائل الكود</button>
      </div>
    `;

    $("jumpToMcqBtn").addEventListener("click", () => switchTab("mcq"));
    $("jumpToCodingBtn").addEventListener("click", () => switchTab("coding"));
  }

  // ---- Tab 2: MCQ Quiz ----
  function renderMcqs(session) {
    const progress = Storage.getProgress();
    const container = $("mcqContainer");

    let correctCount = 0;
    session.mcqs.forEach((q) => {
      if (progress.mcqAnswers[q.id] === q.correctIndex) correctCount++;
    });

    const letters = ["أ", "ب", "ج", "د"];

    const bannerHtml = `
      <div class="quiz-summary-banner">
        <div>
          <h3 style="font-size:1.15rem; margin:0;">
            📝 الاختياري — سيشن ${session.id}
            <span style="margin-right:10px; font-size:0.95rem; opacity:0.92;">(${correctCount} / ${session.mcqs.length})</span>
          </h3>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-white btn-sm" id="saveMcqResultBtn" style="background:#fff; color:#1e40af; font-weight:800;">
            💾 حفظ النتيجة للأدمن
          </button>
          <button class="btn btn-outline-white btn-sm" id="resetMcqBtn" style="background:rgba(255,255,255,0.15); color:#fff; border:1px solid rgba(255,255,255,0.35);">
            ↺ إعادة المحاولة
          </button>
        </div>
      </div>
    `;

    const cardsHtml = session.mcqs
      .map((q, qIdx) => {
        const chosen = progress.mcqAnswers[q.id];
        const isAnswered = chosen !== undefined;
        const isCorrect = chosen === q.correctIndex;

        const optionsHtml = q.options
          .map((opt, optIdx) => {
            let cls = "mcq-option";
            if (isAnswered) {
              if (optIdx === q.correctIndex) cls += " correct";
              else if (optIdx === chosen) cls += " wrong";
            }
            return `
              <button class="${cls}" data-qid="${q.id}" data-opt="${optIdx}" ${isAnswered ? "disabled" : ""}>
                <span class="mcq-option-letter">${letters[optIdx] || optIdx + 1}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          })
          .join("");

        const feedbackHtml = isAnswered
          ? `
            <div class="mcq-feedback ${isCorrect ? "correct" : "wrong"}">
              <span>${isCorrect ? "✅" : "❌"}</span>
              <div>
                <strong>${isCorrect ? "إجابة صحيحة!" : `إجابة خاطئة! الصحيح: "${escapeHtml(q.options[q.correctIndex])}"`}</strong>
                <div style="margin-top:4px; font-weight:600;">${escapeHtml(q.explanation)}</div>
              </div>
            </div>`
          : "";

        return `
          <div class="mcq-card">
            <div class="mcq-question-header">
              <span class="mcq-q-num">${qIdx + 1}</span>
              <div class="mcq-question-text">${escapeHtml(q.question)}</div>
            </div>
            ${q.code ? `<pre class="mcq-code-snippet">${escapeHtml(q.code)}</pre>` : ""}
            <div class="mcq-options">${optionsHtml}</div>
            ${feedbackHtml}
          </div>
        `;
      })
      .join("");

    container.innerHTML = bannerHtml + cardsHtml;

    container.querySelectorAll(".mcq-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.qid;
        const opt = Number(btn.dataset.opt);
        const prog = Storage.getProgress();
        prog.mcqAnswers[qid] = opt;
        Storage.saveProgress(prog);
        renderMcqs(session);
      });
    });

    $("resetMcqBtn").addEventListener("click", () => {
      const prog = Storage.getProgress();
      session.mcqs.forEach((q) => delete prog.mcqAnswers[q.id]);
      Storage.saveProgress(prog);
      renderMcqs(session);
      showToast("تمت إعادة تعيين الاختياري.", "info");
    });

    $("saveMcqResultBtn").addEventListener("click", async () => {
      const prog = Storage.getProgress();
      let answered = 0;
      let score = 0;
      const details = session.mcqs.map((q) => {
        const chosen = prog.mcqAnswers[q.id];
        if (chosen !== undefined) answered++;
        const ok = chosen === q.correctIndex;
        if (ok) score++;
        return {
          question: q.question,
          chosen: chosen !== undefined ? q.options[chosen] : "لم يُجب",
          correct: q.options[q.correctIndex],
          isCorrect: ok
        };
      });

      if (answered < session.mcqs.length) {
        showToast(`أكمل الإجابة على جميع الأسئلة أولاً (${answered}/${session.mcqs.length}).`, "error");
        return;
      }

      const { submission, cloudSynced } = await Storage.addSubmission({
        type: "mcq",
        studentName: STUDENT_NAME,
        sessionId: session.id,
        sessionTitle: session.title,
        taskId: `s${session.id}_mcq`,
        taskTitle: `اختبار الاختياري — سيشن ${session.id}`,
        score,
        totalQuestions: session.mcqs.length,
        mcqDetails: details
      });

      lastSavedSubmission = submission;
      showToast(
        cloudSynced
          ? `✅ تم حفظ النتيجة (${score}/${session.mcqs.length}) ومزامنتها للأدمن!`
          : `✅ تم حفظ النتيجة (${score}/${session.mcqs.length}) في صفحة الأدمن!`,
        "success"
      );
    });
  }

  // ---- Tab 3: Coding Tasks (Image Upload) ----
  function renderCodingSection(session) {
    const progress = Storage.getProgress();
    const selector = $("codingTaskSelector");
    selector.innerHTML = session.codingTasks
      .map((t) => {
        const solved = Boolean(progress.solvedTasks[t.id]);
        return `
          <button class="task-pill ${solved ? "solved" : ""}" data-task-id="${t.id}">
            <span>${solved ? "✅" : "🖼️"}</span>
            <span>${escapeHtml(t.title)}</span>
          </button>
        `;
      })
      .join("");

    selector.querySelectorAll(".task-pill").forEach((btn) => {
      btn.addEventListener("click", () => selectCodingTask(session, btn.dataset.taskId));
    });

    const firstTask = session.codingTasks[0];
    if (firstTask) {
      selectCodingTask(session, firstTask.id);
    }
  }

  function getCurrentTask() {
    const session = SESSIONS.find((s) => s.id === currentSessionId);
    if (!session) return null;
    return session.codingTasks.find((t) => t.id === currentTaskId) || null;
  }

  function setPreviewImage(dataUrl, metaText) {
    pendingImageDataUrl = dataUrl;
    if (dataUrl) {
      $("uploadPreviewImg").src = dataUrl;
      $("uploadImageMeta").textContent = metaText || "صورة جاهزة للإرسال";
      $("uploadPreviewBox").classList.remove("hidden");
      $("uploadDropzone").classList.add("hidden");
      $("saveSolutionBtn").disabled = false;
    } else {
      $("uploadPreviewImg").src = "";
      $("uploadPreviewBox").classList.add("hidden");
      $("uploadDropzone").classList.remove("hidden");
      $("saveSolutionBtn").disabled = true;
    }
  }

  function selectCodingTask(session, taskId) {
    const task = session.codingTasks.find((t) => t.id === taskId);
    if (!task) return;

    currentTaskId = taskId;
    pendingImageDataUrl = null;
    pendingImageName = "";
    $("codeImageInput").value = "";

    lastSavedSubmission =
      Storage.getLocalSubmissions().find(
        (s) => s.type === "code" && s.taskId === taskId
      ) || null;

    document.querySelectorAll("#codingTaskSelector .task-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.taskId === taskId);
    });

    const progress = Storage.getProgress();
    const solvedInfo = progress.solvedTasks[taskId];

    $("taskDifficulty").textContent = task.difficulty;
    $("taskTitle").textContent = task.title;
    $("taskDescription").textContent = task.description;
    $("taskSampleInput").textContent = task.sampleInput || "None";
    $("taskSampleOutput").textContent = task.sampleOutput || "-";

    $("taskHintBox").textContent = "💡 " + task.hint;
    $("taskHintBox").classList.add("hidden");
    $("toggleHintBtn").textContent = "💡 Show Hint";

    $("uploadNoteInput").value = (lastSavedSubmission && lastSavedSubmission.studentNote) || "";

    if (lastSavedSubmission && lastSavedSubmission.imageDataUrl) {
      setPreviewImage(lastSavedSubmission.imageDataUrl, "تم التسليم مسبقاً ✅");
      $("saveStatusMsg").textContent = "✅ تم حفظ صورة الحل في صفحة الأدمن.";
      $("saveStatusMsg").style.color = "var(--success)";
    } else {
      setPreviewImage(null, "");
      $("saveStatusMsg").textContent = "ارفع صورة الكود ثم اضغط حفظ.";
      $("saveStatusMsg").style.color = "var(--text-muted)";
    }

    updateSolvedBadge(Boolean(solvedInfo));
    $("shareSolutionBtn").classList.toggle("hidden", !lastSavedSubmission);
  }

  function updateSolvedBadge(isSolved) {
    const badge = $("taskSolvedBadge");
    if (isSolved) {
      badge.className = "session-status done";
      badge.textContent = "✅ Submitted";
    } else {
      badge.className = "session-status new";
      badge.textContent = "Not Submitted";
    }
  }

  async function handleImageSelected(file) {
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      pendingImageName = compressed.name;
      setPreviewImage(
        compressed.dataUrl,
        `${compressed.name} (${compressed.width}×${compressed.height} • ${compressed.kb} KB)`
      );
      $("saveStatusMsg").textContent = "الصورة جاهزة — اضغط \"حفظ وإرسال للأدمن\"";
      $("saveStatusMsg").style.color = "var(--primary)";
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  async function handleSaveSolution() {
    const task = getCurrentTask();
    const session = SESSIONS.find((s) => s.id === currentSessionId);
    if (!task || !session) return;

    if (!pendingImageDataUrl) {
      showToast("يرجى رفع صورة الكود أولاً!", "error");
      return;
    }

    const note = ($("uploadNoteInput").value || "").trim();

    try {
      const { submission, cloudSynced } = await Storage.addSubmission({
        type: "code",
        studentName: STUDENT_NAME,
        sessionId: session.id,
        sessionTitle: session.title,
        taskId: task.id,
        taskTitle: task.title,
        imageDataUrl: pendingImageDataUrl,
        imageName: pendingImageName || `${task.id}.jpg`,
        studentNote: note
      });

      // Mark solved in progress
      const progress = Storage.getProgress();
      progress.solvedTasks[task.id] = {
        submittedAt: new Date().toISOString()
      };
      Storage.saveProgress(progress);

      lastSavedSubmission = submission;
      updateSolvedBadge(true);

      const pill = document.querySelector(`#codingTaskSelector .task-pill[data-task-id="${task.id}"]`);
      if (pill) {
        pill.classList.add("solved");
        pill.querySelector("span").textContent = "✅";
      }

      $("shareSolutionBtn").classList.remove("hidden");
      $("saveStatusMsg").textContent = cloudSynced
        ? "✅ تم حفظ الصورة وإرسالها للأدمن (سحابياً)!"
        : "✅ تم حفظ الصورة في صفحة الأدمن!";
      $("saveStatusMsg").style.color = "var(--success)";

      showToast("💾 تم رفع وحفظ صورة الكود في صفحة الأدمن بنجاح!", "success");
    } catch (err) {
      showToast("تعذر حفظ الصورة (ربما مساحة المتصفح ممتلئة): " + err.message, "error");
    }
  }

  // ---- Share Modal ----
  function openShareModal() {
    if (!lastSavedSubmission) return;
    const token = Storage.encodeSubmissionToken(lastSavedSubmission);
    $("shareCodeText").textContent = token;
    const fbUrl = Storage.getFirebaseUrl();
    $("shareCloudNote").textContent = fbUrl ? "(وتمت مزامنتها سحابياً)" : "";
    $("shareModal").classList.remove("hidden");
  }

  // ---- Events ----
  function bindEvents() {
    $("themeToggleBtn").addEventListener("click", toggleTheme);
    $("brandHomeBtn").addEventListener("click", showHome);
    $("backToHomeBtn").addEventListener("click", showHome);

    $("heroStartBtn").addEventListener("click", () => {
      if (SESSIONS[0]) openSession(SESSIONS[0].id, "lessons");
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    $("prevSessionBtn").addEventListener("click", () => {
      const idx = SESSIONS.findIndex((s) => s.id === currentSessionId);
      if (idx > 0) openSession(SESSIONS[idx - 1].id);
    });
    $("nextSessionBtn").addEventListener("click", () => {
      const idx = SESSIONS.findIndex((s) => s.id === currentSessionId);
      if (idx < SESSIONS.length - 1) openSession(SESSIONS[idx + 1].id);
    });

    // Hint toggle
    $("toggleHintBtn").addEventListener("click", () => {
      const box = $("taskHintBox");
      const hidden = box.classList.toggle("hidden");
      $("toggleHintBtn").textContent = hidden ? "💡 Show Hint" : "🙈 Hide Hint";
    });

    // Image Upload Click / Drag & Drop / Paste
    const dropzone = $("uploadDropzone");
    const fileInput = $("codeImageInput");

    dropzone.addEventListener("click", () => fileInput.click());
    $("changeImageBtn").addEventListener("click", () => fileInput.click());
    $("removeImageBtn").addEventListener("click", () => {
      fileInput.value = "";
      setPreviewImage(null, "");
      $("saveStatusMsg").textContent = "ارفع صورة الكود ثم اضغط حفظ.";
      $("saveStatusMsg").style.color = "var(--text-muted)";
    });

    fileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        handleImageSelected(e.target.files[0]);
      }
    });

    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });
    dropzone.addEventListener("dragleave", () => {
      dropzone.classList.remove("dragover");
    });
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleImageSelected(e.dataTransfer.files[0]);
      }
    });

    // Paste screenshot directly with Ctrl+V while on coding tab!
    document.addEventListener("paste", (e) => {
      if (currentTab !== "coding" || !currentSessionId) return;
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (const item of items) {
        if (item.type && item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            handleImageSelected(file);
            showToast("📋 تم لصق صورة الكود!", "info");
            break;
          }
        }
      }
    });

    $("saveSolutionBtn").addEventListener("click", handleSaveSolution);
    $("shareSolutionBtn").addEventListener("click", openShareModal);

    // Share Modal
    $("closeShareModalBtn").addEventListener("click", () => $("shareModal").classList.add("hidden"));
    $("copyShareCodeBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("shareCodeText").textContent);
        showToast("📋 تم نسخ كود التسليم!", "success");
      } catch {
        showToast("انسخ الكود يدوياً (Ctrl+C).", "info");
      }
    });
    $("downloadSubmissionJsonBtn").addEventListener("click", () => {
      if (!lastSavedSubmission) return;
      const blob = new Blob([JSON.stringify(lastSavedSubmission, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `pyblue_${lastSavedSubmission.taskId}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  function boot() {
    $("navSiteName").textContent = window.PLATFORM_CONFIG.siteName;
    initTheme();
    bindEvents();
    renderSessionsGrid();
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
