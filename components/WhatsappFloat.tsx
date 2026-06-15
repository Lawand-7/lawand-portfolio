"use client";

import { siteConfig } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { WhatsappIcon } from "./icons";

// زر واتساب عائم يظهر في كل الصفحة
export default function WhatsappFloat() {
  const { t } = useLanguage();

  return (
    <a
      href={`https://wa.me/${siteConfig.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.footer.whatsappBtn}
      className="fixed bottom-5 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-110 rtl:left-5 rtl:right-auto ltr:right-5 ltr:left-auto"
    >
      <WhatsappIcon className="h-7 w-7" />
    </a>
  );
}
