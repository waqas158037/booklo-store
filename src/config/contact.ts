/**
 * Contact, ordering and payment configuration.
 * These are production values — edit here only, never inline in components.
 */
export const contact = {
  whatsapp: {
    /** Human-readable number */
    display: "+92 312 0690037",
    /** International format, digits only — used to build https://wa.me/<number> */
    number: "923120690037",
    /** Name used in the pre-filled order greeting */
    sellerName: "Muhammad Waqas",
  },
  instagram: {
    /** Replace with the real profile URL, or set NEXT_PUBLIC_INSTAGRAM_URL */
    url: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "INSTAGRAM_URL_HERE",
  },
} as const;

/** Is the Instagram URL configured with a real link yet? */
export const hasInstagram = /^https?:\/\//.test(contact.instagram.url);

/**
 * Manual payment wallets.
 * Shown only in the order instructions on the homepage (collapsed by default)
 * and on /thank-you.
 */
export const wallets = [
  { id: "easypaisa", name: "EasyPaisa", account: "+923120690037", title: "Muhammad Waqas" },
  { id: "jazzcash", name: "JazzCash", account: "+923120690037", title: "Muhammad Waqas" },
  { id: "sadapay", name: "SadaPay", account: "+923120690037", title: "Muhammad Waqas" },
] as const;

export type Wallet = (typeof wallets)[number];
