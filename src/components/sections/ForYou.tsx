"use client";

import { m } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ForYou() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="foryou-title" className="bg-paper py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading id="foryou-title" kicker={t.forYou.kicker} title={t.forYou.heading} align="center" />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-beige bg-beige sm:grid-cols-2 lg:grid-cols-4">
          {t.forYou.cards.map((line, i) => (
            <m.li
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 4) * 0.08 }}
              className="group relative flex min-h-44 flex-col justify-between bg-paper p-7 transition-colors duration-500 hover:bg-ivory"
            >
              <span className="font-display text-sm text-gold-deep" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-8 font-display text-lg leading-snug font-medium text-ink">{line}</p>
              <span aria-hidden="true" className="absolute start-7 bottom-0 h-0.5 w-0 bg-gold transition-all duration-500 group-hover:w-12" />
            </m.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
