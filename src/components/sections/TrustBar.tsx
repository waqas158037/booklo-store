"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { TrustIcon } from "@/components/ui/icons";

const icons = ["book", "lang", "shield", "chat", "phone"] as const;

export function TrustBar() {
  const { t } = useLanguage();
  return (
    <section aria-label="Highlights" className="border-y border-beige bg-ivory">
      <ul className="container-x grid grid-cols-2 gap-x-4 gap-y-5 py-8 sm:grid-cols-3 lg:grid-cols-5">
        {t.trust.items.map((label, i) => (
          <li key={i} className="flex items-center gap-3 text-sm text-brown-deep last:col-span-2 sm:last:col-span-1">
            <TrustIcon name={icons[i]} className="h-5 w-5 shrink-0 text-gold-deep" />
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
