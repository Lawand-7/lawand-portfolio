"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import Reveal from "./Reveal";

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="container-section">
        {/* وسوم المهارات */}
        <Reveal>
          <div className="flex flex-wrap justify-center gap-3">
            {t.skills.tags.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-border bg-surface px-5 py-2 text-sm font-medium text-text-muted transition-colors hover:border-primary hover:text-text"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>

        {/* صناديق الأرقام */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {t.skills.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div className="rounded-2xl border border-border bg-surface p-8 text-center">
                <p className="text-4xl font-extrabold text-primary sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-text-muted sm:text-base">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
