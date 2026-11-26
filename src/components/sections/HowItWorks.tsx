"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PaymentDetails } from "@/components/ui/PaymentDetails";
import { OrderButton } from "@/components/ui/OrderButton";
import { ArrowIcon } from "@/components/ui/icons";

export function HowItWorks() {
  const { t } = useLanguage();
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="bg-paper py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading id="how-title" kicker={t.how.kicker} title={t.how.heading} intro={t.how.intro} />

        <ol className="relative mt-14 grid gap-4 md:grid-cols-5 md:gap-0">
          <span aria-hidden="true" className="absolute inset-x-[10%] top-7 hidden h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent md:block" />
          {t.how.steps.map((step, i) => (
            <Reveal as="li" key={i} delay={i * 0.08} className="relative flex gap-5 md:flex-col md:items-center md:px-3 md:text-center">
              <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-paper font-display text-lg text-gold-deep">
                <span className="ltr-iso">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <div className="pt-1 md:pt-5">
                <h3 className="font-display text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-[0.95rem] text-muted">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12 rounded-2xl border-s-2 border-gold bg-ivory px-6 py-5 text-[0.95rem] text-brown-deep">
          {t.how.note}
        </Reveal>

        <div className="mt-10">
          <PaymentDetails />
        </div>

        <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <OrderButton />
          <Link href="/thank-you" className="inline-flex min-h-12 items-center justify-center gap-2 px-4 text-sm font-medium text-brown underline-offset-4 hover:underline">
            {t.cta.instructions}
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
