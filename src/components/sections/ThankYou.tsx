"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { m } from "framer-motion";
import { book, type EditionCode } from "@/config/book";
import { isLocale } from "@/content/i18n";
import { useLanguage } from "@/i18n/LanguageProvider";
import { paymentProofLink } from "@/lib/whatsapp";
import { BookCover } from "@/components/brand/BookCover";
import { PaymentDetails } from "@/components/ui/PaymentDetails";
import { OrderButton } from "@/components/ui/OrderButton";
import { ArrowIcon, WhatsAppIcon } from "@/components/ui/icons";

export function ThankYou() {
  const { t, locale } = useLanguage();
  const [edition, setEdition] = useState<EditionCode>(locale as EditionCode);
  const [fromUrl, setFromUrl] = useState<EditionCode | null>(null);

  // Read ?edition= on the client so the page itself can be fully static.
  useEffect(() => {
    const e = new URLSearchParams(window.location.search).get("edition");
    if (isLocale(e)) {
      setFromUrl(e);
      setEdition(e);
    }
  }, []);
  useEffect(() => {
    if (!fromUrl) setEdition(locale as EditionCode);
  }, [locale, fromUrl]);

  return (
    <>
      <section aria-labelledby="ty-title" className="grain relative overflow-hidden bg-ink pt-28 pb-16 text-ivory sm:pt-36 sm:pb-24">
        <div aria-hidden="true" className="animate-drift-light absolute inset-x-0 bottom-[-40%] mx-auto h-[80%] w-[90%] rounded-full bg-[radial-gradient(closest-side,rgba(240,201,142,0.22),transparent)]" />
        <div className="container-x relative z-10 grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <m.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
            <p className="tracking-label text-xs text-gold-soft">{t.thankYou.kicker}</p>
            <h1 id="ty-title" className="mt-5 font-display text-[2.1rem] leading-[1.15] font-semibold text-balance sm:text-5xl">
              {t.thankYou.heading}
            </h1>
            <p className="mt-6 text-lg text-beige/85">{t.thankYou.lead}</p>
          </m.div>
          <m.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="mx-auto hidden w-56 lg:block"
          >
            <BookCover alt={t.hero.coverAlt} sizes="224px" />
          </m.div>
        </div>
      </section>

      <section aria-labelledby="ty-steps" className="bg-paper py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="ty-steps" className="font-display text-3xl text-ink">
              {t.thankYou.stepsHeading}
            </h2>
            <ol className="mt-8 space-y-5">
              {t.thankYou.steps.map((s, i) => (
                <li key={i} className="flex gap-4">
                  <span className="ltr-iso flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/60 font-display text-sm text-gold-deep">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-[1.02rem] text-ink">{s}</span>
                </li>
              ))}
            </ol>

            <div className="mt-10 rounded-2xl border border-beige bg-ivory p-5">
              <p className="text-xs text-muted">{t.thankYou.edition}</p>
              <div role="radiogroup" aria-label={t.thankYou.edition} className="mt-3 flex flex-wrap gap-2">
                {book.editions.map((ed) => {
                  const active = ed.code === edition;
                  return (
                    <button
                      key={ed.code}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setEdition(ed.code)}
                      className={`min-h-10 rounded-full px-4 text-sm font-medium transition-colors ${
                        active ? "bg-ink text-ivory" : "border border-beige text-ink hover:border-ink/40"
                      }`}
                    >
                      {t.editions.items[ed.code].label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 text-sm text-muted">
                <span className="me-1 ltr-iso font-semibold text-ink">{book.price.display}</span>
              </p>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <PaymentDetails collapsible={false} />

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={paymentProofLink(edition)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 text-[0.95rem] font-semibold text-white shadow-[0_12px_30px_-14px_rgba(31,122,77,0.9)] transition hover:-translate-y-0.5"
              >
                <WhatsAppIcon />
                {t.thankYou.primary}
                <span className="sr-only">{t.a11y.opensWhatsApp}</span>
              </a>
              <Link
                href="/"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-ink ring-1 ring-ink/20 transition hover:ring-ink/50"
              >
                <ArrowIcon className="h-4 w-4 rotate-180 rtl:rotate-0" />
                {t.cta.back}
              </Link>
            </div>

            <div className="rounded-2xl border border-beige p-5">
              <p className="text-sm text-muted">{t.thankYou.notStarted}</p>
              <OrderButton edition={edition} variant="dark" size="md" className="mt-3" toInstructions={false} />
            </div>

            <p role="note" className="rounded-2xl bg-beige/50 p-5 text-sm text-brown-deep">
              {t.thankYou.notice}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
