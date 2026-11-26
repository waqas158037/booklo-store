"use client";

import Link from "next/link";
import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { book } from "@/config/book";
import { useLanguage } from "@/i18n/LanguageProvider";
import Image from "next/image";
import { OrderButton } from "@/components/ui/OrderButton";
import { ArrowIcon } from "@/components/ui/icons";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const cityY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const coverY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pt-24 pb-16 text-ivory md:pt-28"
    >
      {/* Cinematic background: dusk sky, moving light, distant city and road */}
      <m.div aria-hidden="true" style={{ y: skyY }} className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#14110e_0%,#1c1814_45%,#3a2b20_74%,#6e4a2d_88%,#1a1511_88.2%,#120f0c_100%)]" />
        <div className="animate-drift-light absolute top-[58%] left-1/2 h-[60vmax] w-[80vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(240,201,142,0.38),rgba(215,154,92,0.12)_45%,transparent_75%)]" />
      </m.div>
      <m.svg
        aria-hidden="true"
        style={{ y: cityY }}
        className="absolute inset-x-0 top-[88%] -z-10 h-[9vh] w-full -translate-y-[calc(100%-1px)] opacity-80"
        viewBox="0 0 1600 300"
        preserveAspectRatio="xMidYMax meet"
      >
        <path
          fill="#211a14"
          d="M560 300v-46h30v-40h22v24h34v-74h18v-18h12v18h18v90h40v-52h52v66h24v-126h10v-14h10v14h10v126h34v-76h44v60h26v-98h16v-30h8v30h16v98h36v-48h58v38h30v-82h40v82h34v-36h52v56h40v-20h30v44Z"
        />
        <g fill="#f2c787" opacity="0.55">
          <rect x="662" y="190" width="4" height="5" /><rect x="676" y="208" width="4" height="5" />
          <rect x="776" y="200" width="4" height="5" /><rect x="842" y="222" width="4" height="5" />
          <rect x="930" y="186" width="4" height="5" /><rect x="1032" y="236" width="4" height="5" />
          <rect x="1104" y="224" width="4" height="5" /><rect x="1200" y="244" width="4" height="5" />
        </g>
      </m.svg>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[12%] bg-[linear-gradient(180deg,rgba(110,74,45,0.45),transparent)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.55)_100%)]" />

      <div className="container-x relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <m.div style={{ opacity: textOpacity }} className="max-w-2xl">
          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="tracking-label mb-6 text-[0.7rem] font-medium text-gold-soft sm:text-xs"
          >
            {t.hero.eyebrow}
          </m.p>

          <h1 id="hero-title" dir="ltr" className="brand-title font-display text-[3.1rem] leading-[0.98] font-semibold tracking-[0.06em] sm:text-7xl lg:text-[5.4rem] rtl:text-right">
            {["THE LIFE", "LEFT BEHIND"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <m.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease, delay: 0.25 + i * 0.14 }}
                >
                  {line}
                </m.span>
              </span>
            ))}
          </h1>

          <m.blockquote
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.75 }}
            className="mt-7 max-w-xl border-s-2 border-gold/70 ps-5 font-serif text-xl leading-snug text-beige italic sm:text-2xl"
          >
            “{t.hero.tagline}”
          </m.blockquote>

          <m.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.95 }}
            className="mt-6 max-w-lg text-base text-ivory/75 sm:text-lg"
          >
            {t.hero.support}
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.1 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <OrderButton />
            <Link
              href="/#story"
              className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold tracking-[0.14em] text-ivory/85 uppercase ring-1 ring-ivory/25 transition hover:bg-ivory/5 hover:text-ivory hover:ring-ivory/60"
            >
              {t.cta.explore}
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </m.div>
          <m.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-5 text-xs tracking-wide text-ivory/55"
          >
            {t.hero.format} · <span className="ltr-iso">{book.price.display}</span>
          </m.p>
        </m.div>

        <m.div
          style={{ y: coverY }}
          initial={{ opacity: 0, y: 40, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.4, ease, delay: 0.35 }}
          className="relative mx-auto w-[64%] max-w-[400px] sm:w-[46%] lg:w-full"
        >
          <div aria-hidden="true" className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(201,166,107,0.28),transparent)] blur-2xl" />
          <div className="animate-float-slow">
            <Image
              src={book.heroImage.src}
              width={book.heroImage.width}
              height={book.heroImage.height}
              alt={t.hero.coverAlt}
              priority
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 64vw"
              className="h-auto w-full drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)]"
            />
          </div>
        </m.div>
      </div>
    </section>
  );
}
