import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(Backend) // لتحميل ملفات الترجمة JSON من مجلد public
  .use(LanguageDetector) // لكشف لغة متصفح المستخدم تلقائياً
  .use(initReactI18next) // لربط المكتبة بـ React
  .init({
    fallbackLng: "en",
    debug: false, // إيقاف رسائل التتبع لمنع زحمة الكونسول
    interpolation: {
      escapeValue: false, // غير مطلوب في React لأنها تحمي من XSS تلقائياً
    },
  });

export default i18n;
