"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Faq() {
  const { t } = useLanguage();
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-ivory py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" kicker={t.faq.kicker} title={t.faq.heading} />
        </div>
        <div className="divide-y divide-beige border-y border-beige lg:col-span-8">
          {t.faq.items.map((item, i) => (
            <details key={i} className="group py-1" name="faq">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-base font-medium text-ink sm:text-lg [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-beige text-gold-deep transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pe-12 pb-6 text-[0.98rem] text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
