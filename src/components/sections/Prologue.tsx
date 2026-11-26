"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";

export function Prologue() {
  const { t } = useLanguage();
  const [a, b, c] = t.prologue.paragraphs;
  return (
    <section aria-labelledby="prologue-title" className="bg-paper py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="tracking-label text-xs font-medium text-gold-deep">{t.prologue.kicker}</p>
            <h2 id="prologue-title" className="mt-5 font-display text-[2rem] leading-[1.2] font-semibold text-balance sm:text-[2.6rem]">
              {t.prologue.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="mx-auto mt-10 max-w-2xl space-y-2 font-serif text-xl text-ink/90 italic sm:text-2xl">
            <p>{a}</p>
            <p>{b}</p>
          </Reveal>
          <Reveal delay={0.3}>
            <span className="rule-gold mx-auto my-10" />
            <p className="mx-auto max-w-2xl text-base text-muted sm:text-lg">{c}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
