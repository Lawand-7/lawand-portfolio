"use client";

import { useRef } from "react";
import { testimonials } from "@/data/testimonials";
import { useLanguage } from "@/i18n/LanguageProvider";
import Reveal from "./Reveal";
import { StarIcon, ArrowIcon } from "./icons";

export default function Testimonials() {
  const { t, dir } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (which: "next" | "prev") => {
    const el = trackRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    const forward = dir === "rtl" ? -amount : amount;
    el.scrollBy({
      left: which === "next" ? forward : -forward,
      behavior: "smooth",
    });
  };

  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <div className="container-section">
        <Reveal>
          <div className="text-center">
            <h2 className="section-title">{t.testimonials.title}</h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              {t.testimonials.subtitle}
            </p>
          </div>
        </Reveal>

        {testimonials.length === 0 ? (
          // حالة فارغة — تظهر حتى تضيف آراءً حقيقية في data/testimonials.ts
          <Reveal>
            <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface p-12 text-center">
              <p className="text-base text-text-muted">{t.testimonials.empty}</p>
            </div>
          </Reveal>
        ) : (
          <>
            <div
              ref={trackRef}
              className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
            >
              {testimonials.map((item) => (
                <article
                  key={item.id}
                  className="flex w-[300px] shrink-0 snap-start flex-col rounded-2xl border border-border bg-surface p-7 sm:w-[380px]"
                >
                  <div className="flex gap-1 text-primary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon
                        key={i}
                        className={`h-5 w-5 ${
                          i < item.rating ? "text-primary" : "text-border"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-text-muted">
                    “{item.text}”
                  </p>
                  <div className="mt-5">
                    <p className="font-bold text-text">{item.name}</p>
                    {item.role && (
                      <p className="text-xs text-text-muted">{item.role}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 flex justify-center sm:hidden">
              <span className="text-xs text-text-muted">{t.testimonials.swipe}</span>
            </div>

            <div className="mt-6 hidden items-center justify-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollBy("prev")}
                aria-label={t.testimonials.prev}
                className="rounded-full border border-border p-2.5 text-text transition-colors hover:border-primary hover:text-primary"
              >
                <ArrowIcon className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy("next")}
                aria-label={t.testimonials.next}
                className="rounded-full border border-border p-2.5 text-text transition-colors hover:border-primary hover:text-primary"
              >
                <ArrowIcon className="h-4 w-4 ltr:rotate-180" />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
