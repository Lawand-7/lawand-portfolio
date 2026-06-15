"use client";

import { siteConfig } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { ServiceItem } from "@/i18n/translations";
import Reveal from "./Reveal";
import {
  MobileIcon,
  GlobeIcon,
  ServerIcon,
  CodeIcon,
  CheckIcon,
} from "./icons";

const iconMap: Record<ServiceItem["icon"], React.FC<{ className?: string }>> = {
  mobile: MobileIcon,
  globe: GlobeIcon,
  server: ServerIcon,
  code: CodeIcon,
};

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="container-section">
        <Reveal>
          <div className="text-center">
            <h2 className="section-title">{t.services.title}</h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              {t.services.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {t.services.items.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal key={service.id} delay={(i % 2) * 0.1}>
                <article className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:border-primary/50 hover:bg-surface-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-text">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-text-muted"
                      >
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline mt-6 w-full"
                  >
                    {t.services.cta}
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
