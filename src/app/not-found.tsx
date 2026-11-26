import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grain flex min-h-[80svh] items-center bg-ink pt-24 text-ivory">
      <div className="container-x text-center">
        <p className="tracking-label text-xs text-gold-soft">404</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl">This page was left behind.</h1>
        <Link href="/" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-gold px-6 text-sm font-semibold text-ink">
          Back to the book
        </Link>
      </div>
    </section>
  );
}
