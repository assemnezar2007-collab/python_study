/**
 * طبقة التخزين والمزامنة الموحدة (Storage & Sync Layer)
 * - تعمل 100% على الفرونت إند (localStorage) مباشرة بدون أي سيرفر
 * - تدعم توليد كود تسليم Base64 وملفات JSON للتسليم بين أجهزة مختلفة
 * - تدعم المزامنة السحابية الاختيارية عبر Firebase Realtime Database REST API (مجاني وبدون باك إند)
 */
(function () {
  const KEYS = window.PLATFORM_CONFIG.storageKeys;

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function getFirebaseUrl() {
    const saved = safeParse(localStorage.getItem(KEYS.cloudConfig), null);
    const url = (saved && saved.firebaseDatabaseUrl) || window.PLATFORM_CONFIG.firebaseDatabaseUrl || "";
    return url.trim().replace(/\/+$/, "");
  }

  function setFirebaseUrl(url) {
    const clean = (url || "").trim().replace(/\/+$/, "");
    localStorage.setItem(KEYS.cloudConfig, JSON.stringify({ firebaseDatabaseUrl: clean }));
    return clean;
  }

  // ---- Default Student Name ----
  function getDefaultStudentName() {
    return window.PLATFORM_CONFIG.studentName || "الطالب";
  }

  // ---- Progress ----
  function getProgress() {
    return safeParse(localStorage.getItem(KEYS.progress), {
      mcqAnswers: {}, // { [questionId]: selectedIndex }
      solvedTasks: {}, // { [taskId]: { code, passedAt, output } }
      draftCodes: {} // { [taskId]: code }
    });
  }

  function saveProgress(progress) {
    localStorage.setItem(KEYS.progress, JSON.stringify(progress));
  }

  function saveDraftCode(taskId, code) {
    const progress = getProgress();
    progress.draftCodes = progress.draftCodes || {};
    progress.draftCodes[taskId] = code;
    saveProgress(progress);
  }

  function getDraftCode(taskId) {
    const progress = getProgress();
    return (progress.draftCodes && progress.draftCodes[taskId]) || null;
  }

  // ---- Submissions (Shared between Student & Admin) ----
  function getLocalSubmissions() {
    const list = safeParse(localStorage.getItem(KEYS.submissions), []);
    return Array.isArray(list) ? list : [];
  }

  function saveLocalSubmissions(list) {
    localStorage.setItem(KEYS.submissions, JSON.stringify(list));
  }

  function generateId() {
    return "sub_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
  }

  /**
   * حفظ تسليم جديد (كود برمجي أو نتيجة اختياري) محلياً وسحابياً (إن وُجد رابط Firebase)
   */
  async function addSubmission(payload) {
    const submission = {
      id: payload.id || generateId(),
      type: payload.type, // "code" | "mcq"
      studentName: payload.studentName || getDefaultStudentName(),
      sessionId: payload.sessionId,
      sessionTitle: payload.sessionTitle,
      taskId: payload.taskId || null,
      taskTitle: payload.taskTitle || "",
      code: payload.code || "",
      imageDataUrl: payload.imageDataUrl || "",
      imageName: payload.imageName || "",
      studentNote: payload.studentNote || "",
      output: payload.output || "",
      testsPassed: payload.testsPassed ?? null,
      testsTotal: payload.testsTotal ?? null,
      score: payload.score ?? null,
      totalQuestions: payload.totalQuestions ?? null,
      mcqDetails: payload.mcqDetails || null,
      teacherGrade: payload.teacherGrade || "",
      teacherNote: payload.teacherNote || "",
      createdAt: payload.createdAt || new Date().toISOString()
    };

    // 1. Save locally (upsert per session + type + taskId)
    const all = getLocalSubmissions();
    const existingIdx = all.findIndex(
      (s) =>
        s.sessionId === submission.sessionId &&
        s.type === submission.type &&
        s.taskId === submission.taskId
    );
    if (existingIdx >= 0) {
      submission.id = all[existingIdx].id;
      submission.teacherGrade = all[existingIdx].teacherGrade || "";
      submission.teacherNote = all[existingIdx].teacherNote || "";
      all[existingIdx] = submission;
    } else {
      all.unshift(submission);
    }
    saveLocalSubmissions(all);

    // 2. Optional Cloud Sync (Firebase Realtime DB REST API)
    let cloudSynced = false;
    const fbUrl = getFirebaseUrl();
    if (fbUrl) {
      try {
        const res = await fetch(`${fbUrl}/submissions/${encodeURIComponent(submission.id)}.json`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submission)
        });
        cloudSynced = res.ok;
      } catch (err) {
        console.warn("Cloud sync failed (saved locally):", err);
      }
    }

    return { submission, cloudSynced };
  }

  /**
   * جلب كل التسليمات لصفحة الأدمن (تدمج المحلي مع السحابي إن وُجد)
   */
  async function fetchAllSubmissions() {
    const local = getLocalSubmissions();
    const fbUrl = getFirebaseUrl();
    if (!fbUrl) {
      return { submissions: local, source: "local" };
    }

    try {
      const res = await fetch(`${fbUrl}/submissions.json`);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const cloudList = data ? Object.values(data).filter(Boolean) : [];

      // Merge by id (cloud wins on tie if newer)
      const map = new Map();
      local.forEach((item) => map.set(item.id, item));
      cloudList.forEach((item) => {
        const prev = map.get(item.id);
        if (!prev || new Date(item.createdAt) >= new Date(prev.createdAt)) {
          map.set(item.id, item);
        }
      });

      const merged = Array.from(map.values()).sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      saveLocalSubmissions(merged);
      return { submissions: merged, source: "cloud" };
    } catch (err) {
      console.warn("Cloud fetch failed, using local data:", err);
      return { submissions: local, source: "local-fallback" };
    }
  }

  async function updateSubmissionReview(id, teacherGrade, teacherNote) {
    const all = getLocalSubmissions();
    const idx = all.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    all[idx].teacherGrade = teacherGrade;
    all[idx].teacherNote = teacherNote;
    saveLocalSubmissions(all);

    const fbUrl = getFirebaseUrl();
    if (fbUrl) {
      try {
        await fetch(`${fbUrl}/submissions/${encodeURIComponent(id)}.json`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ teacherGrade, teacherNote })
        });
      } catch (err) {
        console.warn("Cloud review patch failed:", err);
      }
    }
    return all[idx];
  }

  async function deleteSubmission(id) {
    const all = getLocalSubmissions().filter((s) => s.id !== id);
    saveLocalSubmissions(all);

    const fbUrl = getFirebaseUrl();
    if (fbUrl) {
      try {
        await fetch(`${fbUrl}/submissions/${encodeURIComponent(id)}.json`, {
          method: "DELETE"
        });
      } catch (err) {
        console.warn("Cloud delete failed:", err);
      }
    }
  }

  // ---- Shareable Base64 Code (للتسليم بين أجهزة الطلاب والأدمن بدون سيرفر) ----
  function encodeSubmissionToken(submission) {
    const json = JSON.stringify(submission);
    const bytes = new TextEncoder().encode(json);
    let binary = "";
    bytes.forEach((b) => (binary += String.fromCharCode(b)));
    return "PYBLUE1:" + btoa(binary);
  }

  function decodeSubmissionToken(token) {
    const trimmed = (token || "").trim();
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      const parsed = JSON.parse(trimmed);
      return Array.isArray(parsed) ? parsed : [parsed];
    }
    const clean = trimmed.startsWith("PYBLUE1:") ? trimmed.slice(8) : trimmed;
    const binary = atob(clean);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) ? parsed : [parsed];
  }

  function importSubmissionsList(items) {
    const all = getLocalSubmissions();
    const map = new Map(all.map((s) => [s.id, s]));
    let added = 0;
    items.forEach((item) => {
      if (!item || !item.sessionId || !item.type) return;
      const id = item.id || generateId();
      if (!map.has(id)) added++;
      map.set(id, { ...item, id });
    });
    const merged = Array.from(map.values()).sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
    saveLocalSubmissions(merged);
    return { added, total: merged.length };
  }

  // ---- Theme ----
  function getTheme() {
    return localStorage.getItem(KEYS.theme) || "light";
  }

  function setTheme(theme) {
    localStorage.setItem(KEYS.theme, theme);
    document.documentElement.setAttribute("data-theme", theme);
  }

  window.StorageService = {
    getFirebaseUrl,
    setFirebaseUrl,
    getDefaultStudentName,
    getProgress,
    saveProgress,
    saveDraftCode,
    getDraftCode,
    getLocalSubmissions,
    saveLocalSubmissions,
    addSubmission,
    fetchAllSubmissions,
    updateSubmissionReview,
    deleteSubmission,
    encodeSubmissionToken,
    decodeSubmissionToken,
    importSubmissionsList,
    getTheme,
    setTheme
  };
})();
