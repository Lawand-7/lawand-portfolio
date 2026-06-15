// 🌐 إعدادات اللغات — أضف أو احذف لغة من هنا

export const languages = [
  { code: "ar", label: "العربية", dir: "rtl" },
  { code: "en", label: "English", dir: "ltr" },
  { code: "de", label: "Deutsch", dir: "ltr" },
  { code: "ku", label: "Kurdî", dir: "ltr" }, // الكردية الكرمانجية (لاتينية)
] as const;

export type Lang = (typeof languages)[number]["code"];
export type Dir = "rtl" | "ltr";

// اللغة الافتراضية عند أول زيارة
export const defaultLang: Lang = "ar";

export function dirOf(lang: Lang): Dir {
  return languages.find((l) => l.code === lang)?.dir ?? "rtl";
}

// روابط شريط التنقل — الـ href يطابق id الأقسام، والـ key يطابق مفاتيح الترجمة nav
export const navLinks = [
  { key: "home", href: "#hero" },
  { key: "services", href: "#services" },
  { key: "blog", href: "#blog" },
  { key: "about", href: "#footer" },
] as const;
