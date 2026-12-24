/**
 * وحدة التحكم بصفحة الأدمن (admin.html)
 * عرض صور أكواد الحلول، نتائج الاختياري، التقييم، الاستيراد/التصدير، والمزامنة السحابية.
 */
(function () {
  const Storage = window.StorageService;
  const ALL_SESSIONS = window.PYTHON_SESSIONS || [];
  const SESSIONS = ALL_SESSIONS.filter((s) => s.visible !== false);
  const DEFAULT_STUDENT = Storage.getDefaultStudentName();
  const AUTH_KEY = "pyblue_admin_authed_v1";

  let allSubmissions = [];
  let activeInspectId = null;

  const $ = (id) => document.getElementById(id);

  function showToast(msg, type = "info") {
    const container = $("toastContainer");
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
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

  function formatDate(iso) {
    try {
      return new Intl.DateTimeFormat("ar-EG", {
        dateStyle: "medium",
        timeStyle: "short"
      }).format(new Date(iso));
    } catch {
      return iso || "-";
    }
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

  // ---- Auth ----
  function checkAuth() {
    if (sessionStorage.getItem(AUTH_KEY) === "1") {
      showDashboard();
    } else {
      $("adminLoginSection").classList.remove("hidden");
      $("adminDashboardSection").classList.add("hidden");
      $("logoutBtn").classList.add("hidden");
      $("cloudSettingsBtn").classList.add("hidden");
    }
  }

  function showDashboard() {
    $("adminLoginSection").classList.add("hidden");
    $("adminDashboardSection").classList.remove("hidden");
    $("logoutBtn").classList.remove("hidden");
    $("cloudSettingsBtn").classList.remove("hidden");
    populateSessionFilter();
    loadSubmissions();
  }

  function populateSessionFilter() {
    const sel = $("filterSession");
    if (sel.options.length > 1) return;
    SESSIONS.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = String(s.id);
      opt.textContent = `سيشن ${s.id}: ${s.title}`;
      sel.appendChild(opt);
    });
  }

  // ---- Data Loading & Rendering ----
  async function loadSubmissions() {
    const { submissions, source } = await Storage.fetchAllSubmissions();
    allSubmissions = submissions;

    const labelMap = {
      cloud: "☁️ متصل بـ Firebase السحابي (مزامنة تلقائية)",
      "local-fallback": "⚠️ تعذر الاتصال بالسحابة — عرض التخزين المحلي",
      local: "💾 التخزين المحلي للمتصفح (localStorage)"
    };
    $("syncSourceLabel").textContent = labelMap[source] || labelMap.local;

    renderKpis();
    renderTable();
  }

  function renderKpis() {
    $("kpiTotal").textContent = allSubmissions.length;

    const uniqueSessions = new Set(allSubmissions.map((s) => s.sessionId));
    $("kpiSessions").textContent = `${uniqueSessions.size}/${SESSIONS.length}`;

    const codeSubs = allSubmissions.filter((s) => s.type === "code");
    $("kpiCodeCount").textContent = codeSubs.length;

    const mcqSubs = allSubmissions.filter((s) => s.type === "mcq" && s.totalQuestions > 0);
    if (mcqSubs.length) {
      const avg =
        mcqSubs.reduce((acc, s) => acc + (s.score / s.totalQuestions) * 100, 0) / mcqSubs.length;
      $("kpiAvgMcq").textContent = `${Math.round(avg)}%`;
    } else {
      $("kpiAvgMcq").textContent = "-";
    }
  }

  function getFilteredSubmissions() {
    const q = ($("searchInput").value || "").trim().toLowerCase();
    const sess = $("filterSession").value;
    const type = $("filterType").value;

    return allSubmissions.filter((s) => {
      if (sess !== "all" && String(s.sessionId) !== sess) return false;
      if (type !== "all" && s.type !== type) return false;
      if (q) {
        const hay = `${s.studentName || DEFAULT_STUDENT} ${s.taskTitle} ${s.sessionTitle} سيشن ${s.sessionId}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderTable() {
    const list = getFilteredSubmissions();
    const tbody = $("submissionsTableBody");
    const empty = $("emptyTableState");

    if (list.length === 0) {
      tbody.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    tbody.innerHTML = list
      .map((s) => {
        const isCode = s.type === "code";
        const typeBadge = isCode
          ? `<span class="type-badge code">🖼️ صورة كود</span>`
          : `<span class="type-badge mcq">✅ اختياري</span>`;

        const resultCell = isCode
          ? s.imageDataUrl
            ? `<img src="${s.imageDataUrl}" class="table-thumb" alt="صورة" />`
            : `<span class="score-pill pass">✔ تم التسليم</span>`
          : `<span class="score-pill ${s.score / s.totalQuestions >= 0.6 ? "pass" : "warn"}">${s.score} / ${s.totalQuestions}</span>`;

        const gradeDisplay = s.teacherGrade
          ? `<strong style="color:var(--primary);">${escapeHtml(s.teacherGrade)}</strong>`
          : `<span style="color:var(--text-muted); font-size:0.82rem;">لم يُقيَّم</span>`;

        return `
          <tr>
            <td><strong>${escapeHtml(s.studentName || DEFAULT_STUDENT)}</strong></td>
            <td>
              <div style="font-weight:700;">سيشن ${s.sessionId}</div>
              <small style="color:var(--text-secondary);">${escapeHtml(s.taskTitle || s.sessionTitle)}</small>
            </td>
            <td>${typeBadge}</td>
            <td>${resultCell}</td>
            <td>${gradeDisplay}</td>
            <td style="font-size:0.82rem; color:var(--text-muted); white-space:nowrap;">${formatDate(s.createdAt)}</td>
            <td>
              <button class="btn btn-primary btn-sm inspect-btn" data-id="${s.id}">
                ${isCode ? "👁️ عرض الصورة" : "👁️ التفاصيل"}
              </button>
            </td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll(".inspect-btn").forEach((btn) => {
      btn.addEventListener("click", () => openInspectModal(btn.dataset.id));
    });
  }

  // ---- Inspect Modal (Image Viewer + Grading) ----
  function openInspectModal(id) {
    const sub = allSubmissions.find((s) => s.id === id);
    if (!sub) return;
    activeInspectId = id;

    $("inspectTitle").textContent =
      sub.type === "code"
        ? `🖼️ ${sub.taskTitle}`
        : `✅ نتيجة الاختياري — سيشن ${sub.sessionId}`;

    $("inspectMeta").innerHTML = `
      <span>📚 <strong>السيشن:</strong> سيشن ${sub.sessionId}</span>
      <span>🕒 <strong>الوقت:</strong> ${formatDate(sub.createdAt)}</span>
    `;

    const isCode = sub.type === "code";
    $("inspectCodeSection").classList.toggle("hidden", !isCode);
    $("inspectMcqSection").classList.toggle("hidden", isCode);

    if (isCode) {
      const imgEl = $("inspectCodeImg");
      const preEl = $("inspectCodePre");
      const noteEl = $("inspectStudentNote");

      if (sub.imageDataUrl) {
        imgEl.src = sub.imageDataUrl;
        imgEl.classList.remove("hidden");
        preEl.classList.add("hidden");
        $("adminOpenImageBtn").classList.remove("hidden");
        $("adminDownloadImageBtn").classList.remove("hidden");
      } else {
        imgEl.classList.add("hidden");
        preEl.textContent = sub.code || "(لا توجد صورة)";
        preEl.classList.remove("hidden");
        $("adminOpenImageBtn").classList.add("hidden");
        $("adminDownloadImageBtn").classList.add("hidden");
      }

      if (sub.studentNote) {
        noteEl.textContent = "💬 ملاحظة مع الحل: " + sub.studentNote;
        noteEl.classList.remove("hidden");
      } else {
        noteEl.classList.add("hidden");
      }
    } else {
      const list = $("inspectMcqList");
      const details = sub.mcqDetails || [];
      if (details.length) {
        list.innerHTML = details
          .map(
            (d, i) => `
          <div class="mcq-feedback ${d.isCorrect ? "correct" : "wrong"}" style="margin-top:0;">
            <span>${d.isCorrect ? "✅" : "❌"}</span>
            <div>
              <strong>${i + 1}. ${escapeHtml(d.question)}</strong>
              <div style="font-size:0.84rem; margin-top:3px;">
                الإجابة: <strong>${escapeHtml(d.chosen)}</strong>
                ${!d.isCorrect ? ` | الصحيح: <strong>${escapeHtml(d.correct)}</strong>` : ""}
              </div>
            </div>
          </div>`
          )
          .join("");
      } else {
        list.innerHTML = `<p>الدرجة: <strong>${sub.score} / ${sub.totalQuestions}</strong></p>`;
      }
    }

    $("teacherGradeInput").value = sub.teacherGrade || "";
    $("teacherNoteInput").value = sub.teacherNote || "";
    $("inspectModal").classList.remove("hidden");
  }

  // ---- Export CSV & JSON ----
  function exportCsv() {
    const list = getFilteredSubmissions();
    if (!list.length) {
      showToast("لا توجد بيانات لتصديرها.", "error");
      return;
    }
    const headers = [
      "السيشن",
      "المهمة",
      "النوع",
      "النتيجة",
      "تقييم المدرس",
      "ملاحظة المدرس",
      "وقت التسليم"
    ];
    const rows = list.map((s) => [
      `سيشن ${s.sessionId}`,
      s.taskTitle || s.sessionTitle,
      s.type === "code" ? "صورة كود" : "اختياري",
      s.type === "code" ? (s.imageName || "صورة مرفوعة") : `${s.score}/${s.totalQuestions}`,
      s.teacherGrade || "",
      s.teacherNote || "",
      formatDate(s.createdAt)
    ]);

    const csvCell = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const csvContent =
      "\uFEFF" + [headers.map(csvCell).join(","), ...rows.map((r) => r.map(csvCell).join(","))].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pyblue_submissions_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("📊 تم تصدير ملف Excel (CSV)!", "success");
  }

  function exportJson() {
    const list = getFilteredSubmissions();
    const blob = new Blob([JSON.stringify(list, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pyblue_submissions_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("⬇ تم تصدير ملف JSON.", "success");
  }

  // ---- Helper: Create a sample code screenshot image for Demo Data ----
  function makeSampleCodeImage(lines) {
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 240;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0b132b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#1e2f5c";
    ctx.fillRect(0, 0, canvas.width, 36);
    ctx.fillStyle = "#93c5fd";
    ctx.font = "bold 15px monospace";
    ctx.fillText("solution.py", 18, 23);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "18px monospace";
    lines.forEach((line, i) => {
      ctx.fillText(line, 24, 78 + i * 32);
    });
    return canvas.toDataURL("image/jpeg", 0.85);
  }

  // ---- Demo Data Generator ----
  async function loadDemoData() {
    const demoItems = [
      {
        id: "demo_1",
        type: "code",
        studentName: DEFAULT_STUDENT,
        sessionId: 1,
        sessionTitle: "السيشن الأولى: print • input • data types • var • comments",
        taskId: "s1_t2",
        taskTitle: "Task 2: Variables & Sum",
        imageDataUrl: makeSampleCodeImage([
          "# Sum of two variables",
          "a = 15",
          "b = 25",
          "print(a + b)  # Output: 40"
        ]),
        imageName: "task2_solution.jpg",
        teacherGrade: "10/10",
        teacherNote: "حل ممتاز ومرتب",
        createdAt: new Date(Date.now() - 3600 * 1000 * 2).toISOString()
      },
      {
        id: "demo_2",
        type: "mcq",
        studentName: DEFAULT_STUDENT,
        sessionId: 1,
        sessionTitle: "السيشن الأولى: print • input • data types • var • comments",
        taskId: "s1_mcq",
        taskTitle: "اختبار الاختياري — سيشن 1",
        score: 23,
        totalQuestions: 25,
        mcqDetails: [
          { question: "ما هي الدالة المستخدمة لطباعة المخرجات؟", chosen: "print()", correct: "print()", isCorrect: true },
          { question: "ما هو ناتج print('A','B','C', sep='-')؟", chosen: "A-B-C", correct: "A-B-C", isCorrect: true },
          { question: "ما نوع القيمة التي ترجعها input() دائماً؟", chosen: "str", correct: "str", isCorrect: true }
        ],
        createdAt: new Date(Date.now() - 600 * 1000).toISOString()
      }
    ];

    Storage.importSubmissionsList(demoItems);
    await loadSubmissions();
    showToast("✨ تم تحميل بيانات تجريبية بنجاح!", "success");
  }

  // ---- Events ----
  function bindEvents() {
    $("themeToggleBtn").addEventListener("click", toggleTheme);

    $("adminLoginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = $("adminPasswordInput").value;
      if (entered === window.PLATFORM_CONFIG.adminPassword) {
        sessionStorage.setItem(AUTH_KEY, "1");
        $("loginErrorMsg").classList.add("hidden");
        showDashboard();
        showToast("مرحباً بك في صفحة الأدمن!", "success");
      } else {
        $("loginErrorMsg").classList.remove("hidden");
      }
    });

    $("logoutBtn").addEventListener("click", () => {
      sessionStorage.removeItem(AUTH_KEY);
      $("adminPasswordInput").value = "";
      checkAuth();
    });

    $("searchInput").addEventListener("input", renderTable);
    $("filterSession").addEventListener("change", renderTable);
    $("filterType").addEventListener("change", renderTable);

    $("refreshDataBtn").addEventListener("click", () => {
      loadSubmissions();
      showToast("تم التحديث.", "info");
    });

    $("loadDemoBtn").addEventListener("click", loadDemoData);
    $("exportCsvBtn").addEventListener("click", exportCsv);
    $("exportJsonBtn").addEventListener("click", exportJson);

    $("clearAllBtn").addEventListener("click", () => {
      if (!confirm("هل أنت متأكد من مسح جميع التسليمات المحلية؟")) return;
      Storage.saveLocalSubmissions([]);
      loadSubmissions();
      showToast("تم مسح جميع التسليمات.", "info");
    });

    // Inspect modal events
    const closeInspect = () => $("inspectModal").classList.add("hidden");
    $("closeInspectModalBtn").addEventListener("click", closeInspect);
    $("cancelInspectBtn").addEventListener("click", closeInspect);

    function openImageFullSize() {
      const sub = allSubmissions.find((s) => s.id === activeInspectId);
      if (!sub || !sub.imageDataUrl) return;
      const win = window.open();
      if (win) {
        win.document.write(
          `<body style="margin:0;background:#0b132b;display:flex;justify-content:center;align-items:center;min-height:100vh;"><img src="${sub.imageDataUrl}" style="max-width:100%;max-height:100vh;" /></body>`
        );
      }
    }

    $("adminOpenImageBtn").addEventListener("click", openImageFullSize);
    $("inspectCodeImg").addEventListener("click", openImageFullSize);

    $("adminDownloadImageBtn").addEventListener("click", () => {
      const sub = allSubmissions.find((s) => s.id === activeInspectId);
      if (!sub || !sub.imageDataUrl) return;
      const a = document.createElement("a");
      a.href = sub.imageDataUrl;
      a.download = sub.imageName || `${sub.taskId || "code"}.jpg`;
      a.click();
    });

    $("saveReviewBtn").addEventListener("click", async () => {
      if (!activeInspectId) return;
      await Storage.updateSubmissionReview(
        activeInspectId,
        $("teacherGradeInput").value.trim(),
        $("teacherNoteInput").value.trim()
      );
      closeInspect();
      await loadSubmissions();
      showToast("💾 تم حفظ التقييم بنجاح!", "success");
    });

    $("deleteSubmissionBtn").addEventListener("click", async () => {
      if (!activeInspectId) return;
      if (!confirm("هل تريد حذف هذا التسليم؟")) return;
      await Storage.deleteSubmission(activeInspectId);
      closeInspect();
      await loadSubmissions();
      showToast("🗑️ تم حذف التسليم.", "info");
    });

    // Import modal events
    const closeImport = () => $("importModal").classList.add("hidden");
    $("openImportModalBtn").addEventListener("click", () => {
      $("importCodeInput").value = "";
      $("importFileInput").value = "";
      $("importModal").classList.remove("hidden");
    });
    $("closeImportModalBtn").addEventListener("click", closeImport);
    $("cancelImportBtn").addEventListener("click", closeImport);

    $("confirmImportBtn").addEventListener("click", async () => {
      const text = $("importCodeInput").value.trim();
      const files = $("importFileInput").files;
      let totalAdded = 0;

      try {
        if (text) {
          const items = Storage.decodeSubmissionToken(text);
          totalAdded += Storage.importSubmissionsList(items).added;
        }
        if (files && files.length) {
          for (const file of files) {
            const content = await file.text();
            const items = Storage.decodeSubmissionToken(content);
            totalAdded += Storage.importSubmissionsList(items).added;
          }
        }
        if (!text && (!files || !files.length)) {
          showToast("الصق كود التسليم أو اختر ملف JSON أولاً.", "error");
          return;
        }
        closeImport();
        await loadSubmissions();
        showToast(`✅ تم الاستيراد بنجاح (جديد: ${totalAdded})!`, "success");
      } catch (err) {
        showToast("❌ كود التسليم أو الملف غير صالح: " + err.message, "error");
      }
    });

    // Cloud Sync Settings Modal
    const closeCloud = () => $("cloudModal").classList.add("hidden");
    $("cloudSettingsBtn").addEventListener("click", () => {
      $("firebaseUrlInput").value = Storage.getFirebaseUrl();
      $("cloudModal").classList.remove("hidden");
    });
    $("closeCloudModalBtn").addEventListener("click", closeCloud);
    $("clearCloudBtn").addEventListener("click", () => {
      Storage.setFirebaseUrl("");
      closeCloud();
      loadSubmissions();
      showToast("تم إيقاف المزامنة السحابية.", "info");
    });
    $("saveCloudBtn").addEventListener("click", () => {
      const url = $("firebaseUrlInput").value.trim();
      Storage.setFirebaseUrl(url);
      closeCloud();
      loadSubmissions();
      showToast("☁️ تم حفظ رابط Firebase وتحديث البيانات!", "success");
    });

    // Live sync across tabs
    window.addEventListener("storage", (e) => {
      if (e.key === window.PLATFORM_CONFIG.storageKeys.submissions) {
        loadSubmissions();
        showToast("🔔 وصل تسليم جديد!", "success");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    bindEvents();
    checkAuth();
  });
})();
