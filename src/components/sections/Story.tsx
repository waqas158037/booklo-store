"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";

export function Story() {
  const { t } = useLanguage();
  const s = t.story;
  return (
    <section id="story" aria-labelledby="story-title" className="relative bg-ivory py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <p className="tracking-label text-xs font-medium text-gold-deep">{s.kicker}</p>
        </Reveal>

        {/* Before */}
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 id="story-title" className="font-display text-4xl leading-[1.08] font-medium text-balance sm:text-5xl">
              {s.beforeHeading}
            </h2>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label={s.beforeHeading}>
              {s.moments.map((word) => (
                <li key={word} className="rounded-full border border-brown/25 px-3.5 py-1.5 text-sm text-brown">
                  {word}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 text-lg text-muted lg:col-span-7 lg:pt-2">
            {s.before.map((p) => (
              <p key={p.slice(0, 24)} className="first:first-letter:float-start first:first-letter:me-3 first:first-letter:font-display first:first-letter:text-7xl first:first-letter:leading-[0.8] first:first-letter:text-brown">
                {p}
              </p>
            ))}
          </Reveal>
        </div>

        {/* Turning point */}
        <div className="relative mt-24 overflow-hidden rounded-[1.75rem] bg-ink text-ivory sm:mt-32">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_110%,rgba(184,148,90,0.32),transparent_55%)]" />
          <div className="relative grid gap-10 p-8 sm:p-14 lg:grid-cols-12 lg:gap-16 lg:p-20">
            <Reveal className="lg:col-span-5">
              <p className="font-display text-sm text-gold-soft" aria-hidden="true">
                — II —
              </p>
              <h3 className="mt-4 font-display text-4xl leading-[1.08] font-medium text-balance sm:text-5xl">{s.changedHeading}</h3>
            </Reveal>
            <Reveal delay={0.1} className="space-y-6 text-lg text-beige/80 lg:col-span-7">
              {s.changed.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <blockquote className="border-s-2 border-gold ps-5 font-display text-2xl leading-snug text-ivory italic">
                {s.quote}
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
