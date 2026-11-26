"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a
      href="#main"
      className="fixed start-4 top-3 z-[100] -translate-y-24 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition-transform focus:translate-y-0"
    >
      {t.a11y.skip}
    </a>
  );
}
