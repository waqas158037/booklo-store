"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Chapters() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="inside" aria-labelledby="inside-title" className="grain relative bg-ink py-24 text-ivory sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,rgba(184,148,90,0.14),transparent_50%)]" />
      <div className="container-x relative z-10">
        <SectionHeading id="inside-title" kicker={t.chapters.kicker} title={t.chapters.heading} intro={t.chapters.intro} tone="dark" />

        <ol className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {t.chapters.items.map((ch, i) => {
            const isOpen = open === i;
            const num = String(i + 1).padStart(2, "0");
            return (
              <m.li
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.06 }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`ch-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={`group flex h-full w-full flex-col rounded-2xl border p-6 text-start transition-all duration-500 ease-[var(--ease-cinema)] ${
                    isOpen
                      ? "border-gold/60 bg-ivory/[0.06]"
                      : "border-ivory/10 bg-ivory/[0.02] hover:border-gold/40 hover:bg-ivory/[0.05]"
                  }`}
                >
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="tracking-label text-[0.65rem] text-gold-soft">
                      {t.chapters.label} <span className="ltr-iso">{num}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`text-lg leading-none text-gold-soft transition-transform duration-500 ${isOpen ? "rotate-45" : "group-hover:rotate-45"}`}
                    >
                      +
                    </span>
                  </span>
                  <span className="mt-4 font-display text-lg leading-snug font-medium text-ivory">{ch.title}</span>
                  <span
                    id={`ch-${i}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-cinema)] ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100"
                    }`}
                  >
                    <span className="overflow-hidden">
                      <span className="block pt-4 font-serif text-[1.05rem] leading-relaxed text-beige/75 italic">{ch.preview}</span>
                    </span>
                  </span>
                </button>
              </m.li>
            );
          })}
        </ol>
        <p className="mt-8 text-center text-xs text-ivory/45 md:hidden">{t.chapters.hint}</p>
      </div>
    </section>
  );
}
