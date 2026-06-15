"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { defaultLang, dirOf, type Lang, type Dir } from "./config";
import { dictionaries, type Dict } from "./translations";

type LanguageContextValue = {
  lang: Lang;
  dir: Dir;
  t: Dict;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "site-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  // نبدأ دائماً باللغة الافتراضية لتفادي اختلاف الـ hydration،
  // ثم نقرأ التفضيل المحفوظ بعد التحميل.
  const [lang, setLangState] = useState<Lang>(defaultLang);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (stored && stored in dictionaries) {
      setLangState(stored);
    }
  }, []);

  // تحديث اتجاه ولغة عنصر html عند كل تغيير
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dirOf(lang);
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  const value: LanguageContextValue = {
    lang,
    dir: dirOf(lang),
    t: dictionaries[lang],
    setLang,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
