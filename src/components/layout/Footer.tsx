"use client";

import Link from "next/link";
import { site } from "@/config/site";
import { contact, hasInstagram } from "@/config/contact";
import { useLanguage } from "@/i18n/LanguageProvider";
import { supportLink } from "@/lib/whatsapp";
import { Logo } from "@/components/brand/Logo";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const legalLabel = { privacy: t.footer.privacy, terms: t.footer.terms, refund: t.footer.refund } as const;

  return (
    <footer className="grain bg-ink text-ivory">
      <div className="container-x relative z-10 grid gap-12 pt-16 pb-32 md:grid-cols-12 md:pb-14">
        <div className="md:col-span-5">
          <Logo tone="ivory" />
          <p className="mt-5 max-w-sm text-sm text-beige/70">{site.brandStatement}</p>
        </div>

        <div className="md:col-span-2">
          <h2 className="tracking-label mb-4 text-xs text-gold-soft">{t.footer.explore}</h2>
          <ul className="space-y-2.5 text-sm">
            {site.nav.map((n) => (
              <li key={n.id}>
                <Link href={n.href} className="text-ivory/75 transition-colors hover:text-ivory">
                  {t.nav[n.id]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="tracking-label mb-4 text-xs text-gold-soft">{t.footer.connect}</h2>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={supportLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-ivory/75 hover:text-ivory">
                <WhatsAppIcon className="h-4 w-4" /> {t.footer.whatsapp}
                <span className="ltr-iso text-ivory/50">{contact.whatsapp.display}</span>
              </a>
            </li>
            <li>
              {hasInstagram ? (
                <a href={contact.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-ivory/75 hover:text-ivory">
                  <InstagramIcon className="h-4 w-4" /> {t.footer.instagram}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2.5 text-ivory/45">
                  <InstagramIcon className="h-4 w-4" /> {t.instagram.soon}
                </span>
              )}
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="tracking-label mb-4 text-xs text-gold-soft">{t.footer.legal}</h2>
          <ul className="space-y-2.5 text-sm">
            {site.legal.map((l) => (
              <li key={l.id}>
                <Link href={l.href} className="text-ivory/75 hover:text-ivory">
                  {legalLabel[l.id]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="border-t border-ivory/10 pt-6 text-xs text-ivory/50 md:col-span-12">
          © <span className="ltr-iso">{year}</span> {site.brandName}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
