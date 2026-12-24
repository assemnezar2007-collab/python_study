/**
 * محرك تشغيل واختبار كود بايثون داخل المتصفح (100% Frontend via Pyodide WebAssembly)
 * يدعم:
 *  - تشغيل Python 3.12 حقيقي بالكامل بدون أي سيرفر
 *  - التقاط المخرجات (stdout / stderr) والمدخلات (input / stdin)
 *  - مترجم ذكي لأخطاء بايثون باللغة العربية
 *  - فحص الكود تلقائياً ضد حالات اختبار (Automated Test Runner)
 */
(function () {
  let pyodideInstance = null;
  let loadPromise = null;
  let status = "idle"; // idle | loading | ready | error
  const listeners = new Set();

  function setStatus(newStatus, message) {
    status = newStatus;
    listeners.forEach((cb) => {
      try {
        cb({ status, message });
      } catch (e) {
        console.error(e);
      }
    });
  }

  function onStatusChange(cb) {
    listeners.add(cb);
    cb({ status, message: "" });
    return () => listeners.delete(cb);
  }

  /**
   * تحميل محرك Pyodide (يُحمّل مرة واحدة فقط ويبقى مخزناً في المتصفح)
   */
  async function initPyodide() {
    if (pyodideInstance) return pyodideInstance;
    if (loadPromise) return loadPromise;

    setStatus("loading", "جاري تجهيز بيئة بايثون 3...");

    loadPromise = (async () => {
      try {
        if (typeof window.loadPyodide !== "function") {
          throw new Error("مكتبة Pyodide لم يتم تحميلها. تأكد من اتصالك بالإنترنت.");
        }
        pyodideInstance = await window.loadPyodide({
          indexURL: window.PLATFORM_CONFIG.pyodideIndexURL
        });

        // تعريف دالة التنفيذ المعزولة داخل بايثون مرة واحدة
        pyodideInstance.runPython(`
import sys, io, traceback, builtins

def __pyblue_exec(user_code, stdin_text="", allow_prompt=False, prompt_fn=None, assert_code=""):
    lines = stdin_text.splitlines() if stdin_text else []
    line_idx = [0]

    def custom_input(prompt_msg=""):
        if prompt_msg:
            sys.stdout.write(str(prompt_msg))
        if line_idx[0] < len(lines):
            val = lines[line_idx[0]]
            line_idx[0] += 1
            return val
        if allow_prompt and prompt_fn is not None:
            res = prompt_fn(str(prompt_msg) if prompt_msg else "أدخل قيمة لـ input():")
            if res is None:
                raise EOFError("تم إلغاء الإدخال من المستخدم")
            return str(res)
        raise EOFError("البرنامج ينتظر مدخلاً عبر input() لكن لم يتم إدخال قيمة كافية في خانة المدخلات (stdin).")

    stdout_buf = io.StringIO()
    stderr_buf = io.StringIO()
    old_stdout, old_stderr, old_input = sys.stdout, sys.stderr, builtins.input
    sys.stdout = stdout_buf
    sys.stderr = stderr_buf
    builtins.input = custom_input

    ns = {"__name__": "__main__"}
    error_text = ""
    error_type = ""
    ok = True

    try:
        compiled = compile(user_code, "<student_code.py>", "exec")
        exec(compiled, ns, ns)
        if assert_code:
            compiled_assert = compile(assert_code, "<test_case>", "exec")
            exec(compiled_assert, ns, ns)
    except Exception as exc:
        ok = False
        error_type = type(exc).__name__
        tb_lines = traceback.format_exception(type(exc), exc, exc.__traceback__)
        # تبسيط الـ traceback لإخفاء السطور الداخلية للمحرك
        cleaned = [ln for ln in tb_lines if "__pyblue_exec" not in ln]
        error_text = "".join(cleaned).strip()
    finally:
        sys.stdout = old_stdout
        sys.stderr = old_stderr
        builtins.input = old_input

    return {
        "ok": ok,
        "stdout": stdout_buf.getvalue(),
        "stderr": stderr_buf.getvalue(),
        "error": error_text,
        "errorType": error_type
    }
`);
        setStatus("ready", "بايثون 3.12 جاهز");
        return pyodideInstance;
      } catch (err) {
        loadPromise = null;
        setStatus("error", "تعذر تحميل بايثون");
        throw err;
      }
    })();

    return loadPromise;
  }

  /**
   * مترجم ذكي لأخطاء بايثون بالعربية لمساعدة الطالب
   */
  function explainPythonError(errorType, errorText) {
    const map = {
      SyntaxError: "خطأ في بناء الجملة (SyntaxError): راجع الأقواس () وعلامات التنصيص \" \" والنقطتين : في نهاية جمل if / for / def.",
      IndentationError: "خطأ في المسافات البادئة (IndentationError): تأكد من ترك 4 مسافات متناسقة داخل جمل if و for و while و def.",
      NameError: "اسم غير معرّف (NameError): استخدمت متغيراً أو دالة قبل تعريفها أو يوجد خطأ إملائي في الاسم (تذكّر أن بايثون حساسة لحالة الأحرف).",
      TypeError: "خطأ في نوع البيانات (TypeError): ربما تحاول جمع نص مع رقم مباشرة! استخدم int() أو str() للتحويل.",
      ValueError: "قيمة غير صالحة (ValueError): ربما مررت نصاً لا يمثل رقماً لدالة int() أو float().",
      ZeroDivisionError: "القسمة على صفر غير مسموحة رياضياً (ZeroDivisionError).",
      IndexError: "فهرس خارج النطاق (IndexError): حاولت الوصول لعنصر غير موجود في القائمة أو النص.",
      KeyError: "مفتاح غير موجود في القاموس (KeyError): تأكد من كتابة اسم المفتاح بشكل مطابق تماماً.",
      EOFError: "نقص في المدخلات (EOFError): الكود يستدعي input() — أدخل القيم المطلوبة في خانة المدخلات (stdin) بالأسفل، كل مدخل في سطر أو مفصول بفاصلة/سطر.",
      AssertionError: "فشل أحد شروط الاختبار: الكود عمل بدون أخطاء تقنية لكن النتيجة لم تطابق المطلوب."
    };
    if (errorType && map[errorType]) return map[errorType];
    if (errorText && errorText.includes("AssertionError")) return map.AssertionError;
    return "";
  }

  /**
   * تشغيل كود بايثون عادي (Run)
   */
  async function runCode(code, stdinText = "", allowPrompt = true) {
    const py = await initPyodide();
    const fn = py.globals.get("__pyblue_exec");
    const promptWrapper = allowPrompt
      ? (msg) => window.prompt(msg || "أدخل قيمة لـ input():", "")
      : null;

    const pyRes = fn(code, stdinText || "", !!allowPrompt, promptWrapper, "");
    const result = pyRes.toJs({ dict_converter: Object.fromEntries });
    pyRes.destroy();
    fn.destroy();

    result.arabicHint = result.ok ? "" : explainPythonError(result.errorType, result.error);
    return result;
  }

  /**
   * تطبيع المخرجات لمقارنة عادلة (إزالة المسافات الزائدة في نهاية السطور)
   */
  function normalizeOutput(str) {
    return (str || "")
      .replace(/\r\n/g, "\n")
      .split("\n")
      .map((l) => l.trimEnd())
      .join("\n")
      .trim();
  }

  /**
   * تشغيل حالات الاختبار التلقائية لمهمة برمجية (Check Solution)
   */
  async function runTestCases(code, tests) {
    const py = await initPyodide();
    const fn = py.globals.get("__pyblue_exec");
    const results = [];
    let passedCount = 0;

    try {
      for (const tc of tests) {
        const assertCode = tc.checkType === "python_assert" ? tc.assertCode : "";
        const pyRes = fn(code, tc.stdin || "", false, null, assertCode);
        const execRes = pyRes.toJs({ dict_converter: Object.fromEntries });
        pyRes.destroy();

        let passed = false;
        let detail = "";

        if (!execRes.ok) {
          passed = false;
          detail = execRes.error || "Runtime error";
        } else if (tc.checkType === "stdout_exact") {
          const actual = normalizeOutput(execRes.stdout);
          const expected = normalizeOutput(tc.expected);
          passed = actual.toLowerCase() === expected.toLowerCase();
          detail = passed
            ? `Output matched: ${actual}`
            : `Expected: "${expected}" | Got: "${actual || "(empty)"}"`;
        } else if (tc.checkType === "python_assert") {
          passed = true;
          detail = "Assertion passed";
        }

        if (passed) passedCount++;
        results.push({
          name: tc.name,
          passed,
          detail,
          stdout: execRes.stdout,
          error: execRes.error,
          arabicHint: execRes.ok ? "" : explainPythonError(execRes.errorType, execRes.error)
        });
      }
    } finally {
      fn.destroy();
    }

    return {
      allPassed: passedCount === tests.length && tests.length > 0,
      passedCount,
      totalCount: tests.length,
      results
    };
  }

  window.PythonEngine = {
    initPyodide,
    runCode,
    runTestCases,
    onStatusChange,
    getStatus: () => status
  };
})();
