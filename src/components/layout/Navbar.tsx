"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { site } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Logo } from "@/components/brand/Logo";
import { OrderButton } from "@/components/ui/OrderButton";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on route change, lock scroll and handle Escape while open
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    drawer.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || !isHome || open;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        solid ? "bg-ink/88 shadow-[0_1px_0_rgba(243,234,219,0.08)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav aria-label={t.a11y.mainNav} className="container-x flex h-16 items-center justify-between gap-4 text-ivory md:h-[4.5rem]">
        <Link href="/#home" className="shrink-0 rounded-md" aria-label={`${site.brandName} — Home`}>
          <Logo tone="ivory" />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {site.nav.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                className="relative py-2 text-sm text-ivory/80 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:text-ivory hover:after:scale-x-100"
              >
                {t.nav[item.id]}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher id="desktop" />
          <OrderButton size="md" showPrice={false} />
        </div>

        <button
          ref={menuButton}
          type="button"
          className="relative -me-2 inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.a11y.menuClose : t.a11y.menuOpen}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-6" aria-hidden="true">
            <span className={`absolute inset-x-0 top-0 h-px bg-ivory transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`absolute inset-x-0 top-[7px] h-px bg-ivory transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute inset-x-0 top-[14px] h-px bg-ivory transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>
    </header>

      {/* Drawer lives outside <header>: backdrop-filter on the header would trap position:fixed */}
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            ref={drawer}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-[49] overflow-y-auto bg-ink text-ivory lg:hidden"
          >
            <div className="container-x flex min-h-full flex-col pt-6 pb-[calc(2rem+env(safe-area-inset-bottom))]">
              <ul className="flex flex-col">
                {site.nav.map((item, i) => (
                  <m.li
                    key={item.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.08, duration: 0.4 }}
                    className="border-b border-ivory/10"
                  >
                    <Link href={item.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 font-display text-2xl">
                      {t.nav[item.id]}
                      <span className="text-sm text-gold-soft" aria-hidden="true">
                        0{i + 1}
                      </span>
                    </Link>
                  </m.li>
                ))}
              </ul>
              <div className="mt-8">
                <LanguageSwitcher id="mobile" />
              </div>
              <div className="mt-auto pt-10">
                <OrderButton className="w-full" onNavigate={() => setOpen(false)} />
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
