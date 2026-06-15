"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { ArrowIcon } from "./icons";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* توهج خلفي بلون أساسي */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-primary/20 blur-[120px]"
      />

      <div className="container-section grid items-center gap-12 md:grid-cols-2">
        {/* النص */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="order-2 text-center md:order-1 md:text-start"
        >
          <span className="inline-block rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-primary">
            {t.hero.role}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-text sm:text-5xl lg:text-6xl">
            {t.hero.headline}
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base text-text-muted sm:text-lg md:mx-0">
            {t.hero.subline}
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row md:justify-start">
            <a href="#services" className="btn-primary w-full sm:w-auto">
              {t.hero.ctaServices}
              <ArrowIcon className="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full sm:w-auto"
            >
              {t.hero.ctaContact}
            </a>
          </div>
        </motion.div>

        {/* الصورة */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="order-1 flex justify-center md:order-2"
        >
          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-full bg-primary/30 blur-3xl" />
            <div className="relative h-56 w-56 overflow-hidden rounded-full border-4 border-surface-2 shadow-glow sm:h-72 sm:w-72 lg:h-80 lg:w-80">
              <Image
                src={siteConfig.avatar}
                alt={siteConfig.name}
                fill
                priority
                sizes="(max-width: 640px) 224px, 320px"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
