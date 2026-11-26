import Link from "next/link";
import type { LegalDoc } from "@/content/legal";
import { site } from "@/config/site";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <article className="bg-paper pt-32 pb-24" lang="en" dir="ltr">
      <div className="container-x max-w-3xl">
        <p className="tracking-label text-xs text-gold-deep">{site.brandName}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-ink sm:text-5xl">{doc.title}</h1>
        <p className="mt-3 text-sm text-muted">
          Last updated: <time dateTime={doc.updated}>{doc.updated}</time>
        </p>
        <p className="mt-8 rounded-2xl bg-beige/50 p-4 text-sm text-brown-deep">
          This is a placeholder policy written in plain language. The owner should review it, and seek legal advice where
          needed, before relying on it.
        </p>
        <div className="mt-10 space-y-10">
          {doc.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-xl font-semibold text-ink">{s.heading}</h2>
              <div className="mt-3 space-y-3 text-[1.02rem] text-muted">
                {s.body.map((p) => (
                  <p key={p.slice(0, 30)}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <Link href="/" className="mt-14 inline-block text-sm font-medium text-brown underline underline-offset-4">
          ← Back to the book
        </Link>
      </div>
    </article>
  );
}
