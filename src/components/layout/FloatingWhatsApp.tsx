"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageProvider";
import { supportLink } from "@/lib/whatsapp";
import { OrderButton } from "@/components/ui/OrderButton";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * Mobile: a slim sticky order bar that appears after the hero.
 * Desktop: a small "Need help?" WhatsApp button in the corner.
 */
export function FloatingWhatsApp() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const help = (
    <a
      href={supportLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-transform hover:-translate-y-0.5"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span>{t.cta.needHelp}</span>
      <span className="sr-only">{t.a11y.opensWhatsApp}</span>
    </a>
  );

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40"
        >
          {/* Mobile bar */}
          <div className="pointer-events-auto border-t border-ivory/10 bg-ink/92 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
            {isHome ? (
              <div className="flex items-center gap-2">
                <OrderButton size="md" variant="gold" className="min-h-12 flex-1" label={t.cta.orderOnWa} />
                <a
                  href={supportLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.cta.needHelp} ${t.a11y.opensWhatsApp}`}
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ivory/25 text-ivory"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
              </div>
            ) : (
              <div className="flex justify-center">{help}</div>
            )}
          </div>
          {/* Desktop corner button */}
          <div className="pointer-events-auto absolute end-6 bottom-6 hidden md:block">{help}</div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
