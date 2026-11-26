"use client";

import { useRouter } from "next/navigation";
import { book, type EditionCode } from "@/config/book";
import { orderLink } from "@/lib/whatsapp";
import { useLanguage } from "@/i18n/LanguageProvider";
import { WhatsAppIcon } from "./icons";

type Props = {
  edition?: EditionCode;
  /** Visible label. Defaults to "ORDER THE EBOOK — PKR 999" */
  label?: string;
  showPrice?: boolean;
  variant?: "gold" | "dark" | "light" | "outline-light";
  size?: "md" | "lg";
  className?: string;
  /** After WhatsApp opens in a new tab, move this tab to the order instructions page. */
  toInstructions?: boolean;
  onNavigate?: () => void;
};

const variants = {
  gold: "bg-gold text-ink hover:bg-gold-soft shadow-[0_10px_30px_-12px_rgba(184,148,90,0.8)]",
  dark: "bg-ink text-ivory hover:bg-ink-soft",
  light: "bg-ivory text-ink hover:bg-paper",
  "outline-light": "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/5",
};

/**
 * Primary order CTA. Opens WhatsApp with a pre-filled, URL-encoded order message.
 * It is a real link, so it works without JavaScript too.
 */
export function OrderButton({
  edition,
  label,
  showPrice = true,
  variant = "gold",
  size = "lg",
  className = "",
  toInstructions = true,
  onNavigate,
}: Props) {
  const router = useRouter();
  const { t, locale } = useLanguage();
  const text = label ?? t.cta.order;
  const ed = edition ?? (locale as EditionCode);

  return (
    <a
      href={orderLink(ed)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        onNavigate?.();
        if (toInstructions) {
          window.setTimeout(() => router.push(`/thank-you?edition=${ed}`), 400);
        }
      }}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all duration-300 ease-[var(--ease-cinema)] hover:-translate-y-0.5 active:translate-y-0 ${
        size === "lg" ? "min-h-14 px-7 text-[0.95rem]" : "min-h-11 px-5 text-sm"
      } ${variants[variant]} ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="tracking-wide">
        {text}
        {showPrice && (
          <>
            {" "}
            <span aria-hidden="true">—</span> <span className="ltr-iso whitespace-nowrap">{book.price.display}</span>
          </>
        )}
      </span>
      <span className="sr-only">{t.a11y.opensWhatsApp}</span>
    </a>
  );
}
