/**
 * Site-wide configuration.
 * Change the production URL with the NEXT_PUBLIC_SITE_URL environment variable.
 */
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://booklo-store.vercel.app";

export const site = {
  /** Production URL without trailing slash */
  url: rawUrl.replace(/\/+$/, ""),
  /** Store name shown in the logo, footer, browser and link previews */
  brandName: "Booklo Store",
  brandStatement:
    "Booklo Store is an independent digital bookstore. Our first release, The Life Left Behind, is a story about the lives we leave, the people we carry, and the person we become along the way.",
  seo: {
    title: "The Life Left Behind | A Story of Youth, Sacrifice & Responsibility",
    titleTemplate: "%s | The Life Left Behind",
    description:
      "The Life Left Behind is an emotional story about a young man who leaves behind friendship, sports and freedom to carry the responsibilities of family, work and survival.",
    keywords: [
      "emotional ebook",
      "life struggle story",
      "leaving home",
      "young man story",
      "family responsibility",
      "sacrifice story",
      "emotional book",
      "ebook Pakistan",
      "ebook India",
    ],
    ogImage: "/images/og-image.jpg",
    locale: "en_US",
    alternateLocales: ["hi_IN", "ur_PK"],
  },
  themeColor: "#1c1a17",
  /** Navigation anchors on the one-page site */
  nav: [
    { id: "home", href: "/#home" },
    { id: "story", href: "/#story" },
    { id: "inside", href: "/#inside" },
    { id: "how", href: "/#how-it-works" },
    { id: "faq", href: "/#faq" },
  ] as const,
  legal: [
    { id: "privacy", href: "/privacy-policy" },
    { id: "terms", href: "/terms" },
    { id: "refund", href: "/refund-policy" },
  ] as const,
} as const;

export type NavId = (typeof site.nav)[number]["id"];
export type LegalId = (typeof site.legal)[number]["id"];
