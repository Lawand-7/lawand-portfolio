"use client";

import { useEffect, useRef, useState } from "react";
import { languages, type Lang } from "@/i18n/config";
import { useLanguage } from "@/i18n/LanguageProvider";
import { GlobeIcon } from "./icons";

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = languages.find((l) => l.code === lang) ?? languages[0];

  // إغلاق القائمة عند الضغط خارجها
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const choose = (code: Lang) => {
    setLang(code);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="تغيير اللغة"
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:border-primary hover:text-text"
      >
        <GlobeIcon className="h-5 w-5" />
        <span>{current.label}</span>
      </button>

      {open && (
        <ul className="absolute top-full mt-2 min-w-[140px] overflow-hidden rounded-xl border border-border bg-surface shadow-lg ltr:right-0 rtl:left-0">
          {languages.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                onClick={() => choose(l.code)}
                dir={l.dir}
                className={`block w-full px-4 py-2.5 text-start text-sm transition-colors hover:bg-surface-2 ${
                  l.code === lang
                    ? "bg-surface-2 font-bold text-primary"
                    : "text-text-muted"
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
