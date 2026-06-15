"use client";

import { siteConfig } from "@/data/site";
import { navLinks } from "@/i18n/config";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  WhatsappIcon,
  XIcon,
  InstagramIcon,
  LinkedinIcon,
} from "./icons";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-border bg-surface pt-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]"
      />

      <div className="container-section relative">
        <div className="grid gap-10 md:grid-cols-3">
          {/* تعريف + دعوة للتواصل */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-extrabold text-text">
              {t.footer.title}
              <span className="text-primary">.</span>
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-muted">
              {t.footer.desc}
            </p>

            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-6 bg-whatsapp text-white hover:opacity-90"
            >
              <WhatsappIcon className="h-5 w-5" />
              {t.footer.whatsappBtn}
            </a>
          </div>

          {/* روابط الصفحات */}
          <div>
            <h3 className="text-sm font-bold text-text">{t.footer.quickLinks}</h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-text-muted transition-colors hover:text-primary"
                  >
                    {t.nav[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* التواصل والسوشيال */}
          <div>
            <h3 className="text-sm font-bold text-text">{t.footer.follow}</h3>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 block text-sm text-text-muted transition-colors hover:text-primary"
            >
              {siteConfig.email}
            </a>

            <div className="mt-5 flex gap-3">
              <a
                href={siteConfig.social.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <XIcon />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <InstagramIcon />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <LinkedinIcon />
              </a>
            </div>
          </div>
        </div>

        {/* حقوق الموقع */}
        <div className="mt-12 border-t border-border py-6 text-center text-sm text-text-muted">
          {siteConfig.name} © 2026 — {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
