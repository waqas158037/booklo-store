"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { defaultLocale, dictionaries, isLocale, localeTag, type Dictionary, type Locale } from "@/content/i18n";

const STORAGE_KEY = "tllb-lang";

type Ctx = {
  locale: Locale;
  t: Dictionary;
  dir: "ltr" | "rtl";
  setLocale: (l: Locale) => void;
};

const LanguageContext = createContext<Ctx | null>(null);

function readInitialLocale(): Locale | null {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (isLocale(fromUrl)) return fromUrl;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    /* storage may be unavailable (private mode) */
  }
  return null;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Server render and first client render always use English, so markup matches.
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const initial = readInitialLocale();
    if (initial && initial !== defaultLocale) setLocaleState(initial);
  }, []);

  const t = dictionaries[locale];
  const dir = t.meta.dir;

  useEffect(() => {
    const html = document.documentElement;
    html.lang = localeTag[locale];
    html.dir = dir;
    html.dataset.locale = locale;
  }, [locale, dir]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(() => ({ locale, t, dir, setLocale }), [locale, t, dir, setLocale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): Ctx {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
