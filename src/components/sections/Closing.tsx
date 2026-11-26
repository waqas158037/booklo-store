"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageProvider";
import { OrderButton } from "@/components/ui/OrderButton";

export function Closing() {
  const { t } = useLanguage();
  return (
    <section aria-label={t.closing.lines[0]} className="grain relative overflow-hidden bg-ink py-28 text-center text-ivory sm:py-40">
      <div aria-hidden="true" className="animate-drift-light absolute inset-x-0 bottom-[-30%] mx-auto h-[70%] w-[90%] rounded-full bg-[radial-gradient(closest-side,rgba(240,201,142,0.22),transparent)]" />
      <div className="container-x relative z-10">
        <div className="mx-auto max-w-3xl space-y-3 font-display text-3xl leading-tight text-balance sm:text-5xl">
          {t.closing.lines.map((line, i) => (
            <m.p
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: i * 0.6 }}
              className={i === 1 ? "text-gold-soft italic" : ""}
            >
              {line}
            </m.p>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <OrderButton />
          <Link
            href="/#story"
            className="inline-flex min-h-14 items-center justify-center rounded-full px-6 text-sm font-semibold tracking-[0.14em] text-ivory/85 uppercase ring-1 ring-ivory/25 transition hover:text-ivory hover:ring-ivory/60"
          >
            {t.cta.read}
          </Link>
        </div>
      </div>
    </section>
  );
}
