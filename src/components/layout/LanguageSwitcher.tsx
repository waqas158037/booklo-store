"use client";

import { m } from "framer-motion";
import { locales, localeShort, dictionaries } from "@/content/i18n";
import { useLanguage } from "@/i18n/LanguageProvider";

type Props = { tone?: "dark" | "light"; id?: string; className?: string };

/** EN | HI | UR segmented control. */
export function LanguageSwitcher({ tone = "dark", id = "lang", className = "" }: Props) {
  const { locale, setLocale, t } = useLanguage();
  const dark = tone === "dark";
  return (
    <div
      role="group"
      aria-label={t.a11y.language}
      dir="ltr"
      className={`relative inline-flex items-center rounded-full p-1 ${
        dark ? "bg-ivory/8 ring-1 ring-ivory/15" : "bg-ink/5 ring-1 ring-ink/10"
      } ${className}`}
    >
      {locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLocale(l)}
            aria-pressed={active}
            lang={l}
            title={dictionaries[l].meta.langName}
            className={`relative z-10 min-h-9 min-w-11 rounded-full px-3 text-xs font-semibold tracking-[0.14em] transition-colors ${
              active ? (dark ? "text-ink" : "text-ivory") : dark ? "text-ivory/75 hover:text-ivory" : "text-ink/70 hover:text-ink"
            }`}
          >
            {active && (
              <m.span
                layoutId={`lang-pill-${id}`}
                className={`absolute inset-0 -z-10 rounded-full ${dark ? "bg-ivory" : "bg-ink"}`}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="sr-only">{dictionaries[l].meta.langName} </span>
            <span aria-hidden="true">{localeShort[l]}</span>
          </button>
        );
      })}
    </div>
  );
}
