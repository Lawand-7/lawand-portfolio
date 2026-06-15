"use client";

import { siteConfig } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import Reveal from "./Reveal";
import { CheckIcon } from "./icons";

export default function Pricing() {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="py-16 sm:py-24">
      <div className="container-section">
        <Reveal>
          <div className="text-center">
            <h2 className="section-title">{t.pricing.title}</h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              {t.pricing.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {t.pricing.items.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 0.1} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 ${
                  plan.featured
                    ? "border-primary bg-surface-2 shadow-glow lg:scale-105"
                    : "border-border bg-surface hover:border-primary/50"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 right-1/2 translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-white">
                    {t.pricing.featuredBadge}
                  </span>
                )}

                <h3 className="text-xl font-bold text-text">{plan.name}</h3>
                <p className="mt-2 text-sm text-text-muted">
                  {plan.description}
                </p>

                <div className="mt-5 flex items-end gap-2">
                  <span className="text-4xl font-extrabold text-text">
                    {plan.price}
                  </span>
                  <span className="mb-1 text-sm text-text-muted">
                    / {plan.period}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-text-muted"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 w-full ${
                    plan.featured ? "btn-primary" : "btn-outline"
                  }`}
                >
                  {t.pricing.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
