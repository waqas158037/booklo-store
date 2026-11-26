"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { reflections } from "@/content/reflections";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Future-ready testimonials. Shows only real reader reflections from
 * src/content/reflections.ts, until then, a quiet placeholder.
 */
export function Reflections() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="reflections-title" className="bg-paper py-20 sm:py-24">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="tracking-label text-xs font-medium text-gold-deep">{t.reflections.kicker}</p>
          <h2 id="reflections-title" className="font-display text-[1.9rem] font-semibold text-ink sm:text-4xl">
            {t.reflections.heading}
          </h2>
        </Reveal>

        {reflections.length === 0 ? (
          <Reveal className="mx-auto mt-10 max-w-xl rounded-3xl border border-dashed border-sand px-8 py-12 text-center">
            <span aria-hidden="true" className="font-serif text-5xl leading-none text-sand">
              “
            </span>
            <p className="mt-2 font-serif text-xl text-brown italic">{t.reflections.placeholder}</p>
            <p className="mt-3 text-sm text-muted">{t.reflections.note}</p>
          </Reveal>
        ) : (
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reflections.map((r, i) => (
              <Reveal as="li" key={i} delay={i * 0.06}>
                <figure className="h-full rounded-3xl border border-beige bg-ivory p-7">
                  <blockquote className="font-serif text-lg leading-relaxed text-ink italic">“{r.quote}”</blockquote>
                  <figcaption className="mt-5 text-sm text-muted">
                    {r.name}
                    {r.location ? ` · ${r.location}` : ""}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
