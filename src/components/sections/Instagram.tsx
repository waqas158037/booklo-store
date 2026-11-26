"use client";

import { contact, hasInstagram } from "@/config/contact";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { InstagramIcon } from "@/components/ui/icons";

export function Instagram() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="ig-title" className="overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="container-x grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="ig-title" kicker={t.instagram.kicker} title={t.instagram.heading} intro={t.instagram.copy} />
          <Reveal delay={0.1} className="mt-8">
            {hasInstagram ? (
              <a
                href={contact.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-ink px-6 text-sm font-semibold text-ivory transition hover:bg-ink-soft"
              >
                <InstagramIcon /> {t.instagram.follow}
              </a>
            ) : (
              <span className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-beige px-6 text-sm text-muted">
                <InstagramIcon /> {t.instagram.soon}
              </span>
            )}
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <p className="tracking-label mb-5 text-xs text-gold-deep">
            {t.instagram.series} · <span dir="ltr">THE LIFE LEFT BEHIND</span>
          </p>
          <ol className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:thin] lg:mx-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0">
            {t.instagram.episodes.map((ep, i) => (
              <li
                key={i}
                className="relative flex aspect-[9/14] w-40 shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl bg-ink p-4 text-ivory sm:w-44 lg:aspect-auto lg:w-auto lg:flex-row lg:items-center lg:justify-start lg:gap-4 lg:rounded-xl lg:bg-paper lg:p-4 lg:text-ink lg:ring-1 lg:ring-beige"
              >
                <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(184,148,90,0.35),transparent_65%)] lg:hidden" />
                <span className="relative font-display text-xs text-gold-soft lg:w-16 lg:shrink-0 lg:text-gold-deep">
                  {t.instagram.episode} <span className="ltr-iso">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="relative mt-2 font-display text-base leading-snug lg:mt-0">{ep}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
