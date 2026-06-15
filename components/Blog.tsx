"use client";

import { useRef } from "react";
import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageProvider";
import Reveal from "./Reveal";
import { ArrowIcon } from "./icons";

export default function Blog() {
  const { t, dir } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);

  // التمرير الأفقي عبر الأزرار (اللمس يعمل تلقائياً على الجوال)
  // في RTL يكون اتجاه التمرير معكوساً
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
    <section id="blog" className="py-16 sm:py-24">
      <div className="container-section">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="section-title">{t.blog.title}</h2>
              <p className="section-subtitle">{t.blog.subtitle}</p>
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollBy("prev")}
                aria-label={t.blog.prev}
                className="rounded-full border border-border p-2.5 text-text transition-colors hover:border-primary hover:text-primary"
              >
                <ArrowIcon className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy("next")}
                aria-label={t.blog.next}
                className="rounded-full border border-border p-2.5 text-text transition-colors hover:border-primary hover:text-primary"
              >
                <ArrowIcon className="h-4 w-4 ltr:rotate-180" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* الكاروسيل */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {t.blog.items.map((post) => (
            <article
              key={post.id}
              className="group w-[280px] shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-primary/50 sm:w-[340px]"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="340px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-xs text-primary">{post.date}</p>
                <h3 className="mt-2 line-clamp-2 text-lg font-bold text-text">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-text-muted">
                  {post.excerpt}
                </p>
                <a
                  href={post.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-primary-hover"
                >
                  {t.blog.readMore}
                  <ArrowIcon className="h-4 w-4 ltr:rotate-180" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 text-center">
            <a href="#" className="btn-outline">
              {t.blog.all}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
