import { book, type EditionCode } from "@/config/book";
import { contact } from "@/config/contact";

const base = `https://wa.me/${contact.whatsapp.number}`;

/** Build a wa.me link with a correctly URL-encoded pre-filled message. */
export function whatsappLink(message?: string): string {
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

function editionName(code?: EditionCode): string | undefined {
  return book.editions.find((e) => e.code === code)?.messageName;
}

/** Pre-filled order message, optionally for a specific edition. */
export function orderMessage(code?: EditionCode): string {
  const lang = editionName(code);
  const edition = lang ? ` in ${lang}` : "";
  return `Hello ${contact.whatsapp.sellerName}, I would like to order ${book.titleCase} ebook${edition} for ${book.price.display}.`;
}

export function orderLink(code?: EditionCode): string {
  return whatsappLink(orderMessage(code));
}

/** Message used after the customer has paid. */
export function paymentProofLink(code?: EditionCode): string {
  const lang = editionName(code);
  const edition = lang ? ` (${lang} edition)` : "";
  return whatsappLink(
    `Hello, I have completed the payment for ${book.titleCase} ebook${edition}. I am sending my payment screenshot for verification.`,
  );
}

export function supportLink(): string {
  return whatsappLink(`Hello, I need help with my order for ${book.titleCase} ebook.`);
}
