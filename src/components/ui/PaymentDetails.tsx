"use client";

import { useId, useState } from "react";
import { wallets, type Wallet } from "@/config/contact";
import { book } from "@/config/book";
import { useLanguage } from "@/i18n/LanguageProvider";
import { CheckIcon, ChevronIcon, CopyIcon } from "./icons";

function WalletCard({ wallet }: { wallet: Wallet }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(wallet.account);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable, number is still visible to copy manually */
    }
  };
  return (
    <li className="rounded-2xl border border-beige bg-paper p-5">
      <p className="font-display text-lg font-semibold text-ink">{wallet.name}</p>
      <dl className="mt-3 space-y-2 text-sm">
        <div>
          <dt className="text-xs text-muted">{t.payment.account}</dt>
          <dd className="mt-0.5 flex items-center justify-between gap-3">
            <span className="ltr-iso font-mono text-base font-semibold tracking-wide text-ink">{wallet.account}</span>
            <button
              type="button"
              onClick={copy}
              className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-beige px-3 text-xs font-medium text-brown transition-colors hover:border-gold hover:text-ink"
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span aria-live="polite">{copied ? t.a11y.copied : t.a11y.copy}</span>
            </button>
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">{t.payment.title}</dt>
          <dd className="ltr-iso mt-0.5 font-medium text-ink">{wallet.title}</dd>
        </div>
      </dl>
    </li>
  );
}

/**
 * Manual payment details (EasyPaisa / JazzCash / SadaPay).
 * Collapsed by default on the homepage; open on /thank-you.
 */
export function PaymentDetails({ defaultOpen = false, collapsible = true }: { defaultOpen?: boolean; collapsible?: boolean }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const visible = !collapsible || open;

  return (
    <div className="rounded-3xl border border-beige bg-ivory p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="font-display text-xl font-semibold text-ink">{t.payment.heading}</h3>
          <p className="mt-1.5 text-sm text-muted">
            {t.payment.intro} <span className="ltr-iso font-semibold text-ink">{book.price.display}</span>
          </p>
          <p className="mt-3 flex flex-wrap gap-2" aria-hidden={visible}>
            {!visible &&
              wallets.map((w) => (
                <span key={w.id} className="rounded-full bg-beige/60 px-3 py-1 text-xs font-medium text-brown-deep">
                  {w.name}
                </span>
              ))}
          </p>
        </div>
        {collapsible && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-ink/15 px-4 text-sm font-medium text-ink transition-colors hover:border-ink/40"
          >
            {open ? t.payment.hide : t.payment.show}
            <ChevronIcon className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>

      <div id={id} hidden={!visible}>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {wallets.map((w) => (
            <WalletCard key={w.id} wallet={w} />
          ))}
        </ul>
        <div className="mt-5 space-y-2 rounded-2xl bg-beige/45 p-4 text-sm text-brown-deep">
          <p>
            <strong className="font-semibold">!</strong> {t.payment.verify}
          </p>
          <p>{t.payment.after}</p>
        </div>
      </div>
    </div>
  );
}
