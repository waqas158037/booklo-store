import { en, type Dictionary } from "./en";
import { hi } from "./hi";
import { ur } from "./ur";

export const locales = ["en", "hi", "ur"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const dictionaries: Record<Locale, Dictionary> = { en, hi, ur };

/** Short labels for the EN | HI | UR switcher */
export const localeShort: Record<Locale, string> = { en: "EN", hi: "HI", ur: "UR" };

/** BCP-47 tags used for <html lang> */
export const localeTag: Record<Locale, string> = { en: "en", hi: "hi", ur: "ur" };

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export type { Dictionary };
