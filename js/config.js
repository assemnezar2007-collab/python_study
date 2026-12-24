/**
 * إعدادات منصة بايثون التعليمية (PyBlue Academy)
 * يمكنك تعديل هذه الإعدادات بسهولة قبل الرفع على GitHub Pages
 */
window.PLATFORM_CONFIG = {
  // اسم المنصة
  siteName: "PyBlue Academy",
  siteSubtitle: "منصة تعلم البرمجة بلغة بايثون",

  // اسم افتراضي للتسليمات (بدون الحاجة لتسجيل دخول)
  studentName: "الطالب",

  // كلمة مرور صفحة الأدمن (admin.html) — يمكنك تغييرها من هنا
  adminPassword: "admin123",

  // مفتاح التخزين المحلي في المتصفح
  storageKeys: {
    student: "pyblue_student_profile_v1",
    progress: "pyblue_student_progress_v1",
    submissions: "pyblue_submissions_v1",
    theme: "pyblue_theme_v1",
    cloudConfig: "pyblue_cloud_config_v1"
  },

  /**
   * المزامنة السحابية الاختيارية (للربط بين الأجهزة وصفحة الأدمن على GitHub Pages بدون سيرفر):
   * ضع رابط Firebase Realtime Database هنا (مثال: "https://your-project-default-rtdb.firebaseio.com")
   * أو اتركه فارغاً "" لاستخدام التخزين المحلي + كود/ملف التسليم اليدوي.
   */
  firebaseDatabaseUrl: ""
};
