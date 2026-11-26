"use client";

import { book } from "@/config/book";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OrderButton } from "@/components/ui/OrderButton";
import { Reveal } from "@/components/ui/Reveal";

const scriptClass = { en: "font-serif", hi: "font-[family-name:var(--font-deva-serif)]", ur: "font-[family-name:var(--font-nastaliq)]" } as const;

export function Editions() {
  const { t, locale } = useLanguage();
  return (
    <section id="editions" aria-labelledby="editions-title" className="bg-ivory py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading id="editions-title" kicker={t.editions.kicker} title={t.editions.heading} intro={t.editions.intro} align="center" />

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {book.editions.map((ed, i) => {
            const item = t.editions.items[ed.code];
            const current = ed.code === locale;
            return (
              <Reveal as="li" key={ed.code} delay={i * 0.08}>
                <article
                  className={`relative flex h-full flex-col rounded-3xl border bg-paper p-7 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(28,26,23,0.35)] sm:p-8 ${
                    current ? "border-gold" : "border-beige"
                  }`}
                >
                  {ed.primary && (
                    <span className="absolute -top-3 start-7 rounded-full bg-ink px-3 py-1 text-[0.65rem] font-semibold tracking-[0.18em] text-ivory uppercase">
                      {t.editions.primary}
                    </span>
                  )}
                  <p lang={ed.code} className={`text-4xl leading-[1.6] text-brown ${scriptClass[ed.code]}`} dir={ed.code === "ur" ? "rtl" : "ltr"}>
                    {item.native}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink">{item.label}</h3>
                  <p className="mt-3 flex-1 text-[0.95rem] text-muted">{item.desc}</p>
                  <div className="mt-7 flex items-baseline gap-2 border-t border-beige pt-6">
                    <span className="ltr-iso font-display text-3xl font-semibold text-ink">{book.price.display}</span>
                    <span className="text-xs text-muted">{t.editions.perEdition}</span>
                  </div>
                  <OrderButton edition={ed.code} label={t.cta.orderVia} showPrice={false} variant={current ? "gold" : "dark"} className="mt-6 w-full" />
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
