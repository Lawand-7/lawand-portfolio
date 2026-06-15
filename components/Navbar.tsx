"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { navLinks } from "@/i18n/config";
import { useLanguage } from "@/i18n/LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";
import { MenuIcon, CloseIcon } from "./icons";

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // يصبح الشريط بخلفية معتمة عند النزول
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="container-section flex h-16 items-center justify-between sm:h-20">
        {/* الشعار / الاسم */}
        <a href="#hero" className="text-lg font-extrabold text-text sm:text-xl">
          {siteConfig.name}
          <span className="text-primary">.</span>
        </a>

        {/* روابط سطح المكتب */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-text-muted transition-colors hover:text-text"
              >
                {t.nav[link.key]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />

          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden btn-primary px-5 py-2.5 sm:inline-flex"
          >
            {t.common.contact}
          </a>

          {/* زر قائمة الجوال */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={t.common.contact}
            aria-expanded={open}
            className="rounded-lg p-2 text-text md:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* قائمة الجوال المنسدلة */}
      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-md md:hidden">
          <ul className="container-section flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-text-muted transition-colors hover:bg-surface hover:text-text"
                >
                  {t.nav[link.key]}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                {t.common.contact}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
