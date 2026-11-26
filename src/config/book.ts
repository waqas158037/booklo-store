/**
 * Book configuration: title, price, editions and cover.
 * Text that is shown to readers (tagline, chapter titles, descriptions) lives in
 * src/content/i18n so it can be translated independently.
 */
export const book = {
  /** Exact title. Do not change to "The Life I Left Behind". */
  title: "THE LIFE LEFT BEHIND",
  titleCase: "The Life Left Behind",
  price: {
    amount: 999,
    currency: "PKR",
    /** How the price is displayed everywhere */
    display: "PKR 999",
  },
  format: "Digital ebook",
  cover: {
    src: "/images/cover.webp",
    width: 1200,
    height: 1800,
  },
  /** 3D book mockup shown in the hero (transparent background) */
  heroImage: {
    src: "/images/hero-book.webp",
    width: 620,
    height: 1067,
  },
  /** Editions, all the same price. `messageName` is used in WhatsApp messages. */
  editions: [
    { code: "en", messageName: "English", primary: true },
    { code: "hi", messageName: "Hindi", primary: false },
    { code: "ur", messageName: "Urdu", primary: false },
  ] as const,
  chapterCount: 18,
} as const;

export type EditionCode = (typeof book.editions)[number]["code"];
