/**
 * Booklo Store logo, redrawn as SVG from the supplied artwork so it stays sharp
 * at any size and works on both dark and light backgrounds.
 * Original artwork: brand/booklo-logo-original.png
 */
type Tone = "ivory" | "ink";

const ORANGE = "#ff7a1a";

export function LogoMark({ className, tone = "ivory", title }: { className?: string; tone?: Tone; title?: string }) {
  const line = tone === "ivory" ? "var(--color-ivory)" : "var(--color-ink)";
  const page = tone === "ivory" ? "transparent" : "var(--color-paper)";
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M31 40C25 34.5 16 32.6 8 34.2V9.2C16.4 7.4 25.6 9.6 31 15.4Z" fill={page} stroke={line} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M33 15.4C38.4 9.6 47.6 7.4 56 9.2V34.2C48 32.6 39 34.5 33 40Z" fill={ORANGE} />
      <path d="M3.5 37.5C13.5 35.2 25 37.2 32 44C39 37.2 50.5 35.2 60.5 37.5" stroke={line} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <g fill={ORANGE}>
        <rect x="57" y="1" width="4" height="4" />
        <rect x="52" y="4.5" width="3.4" height="3.4" />
        <rect x="59.5" y="7" width="3" height="3" />
      </g>
    </svg>
  );
}

/** Icon + "Booklo / STORE" wordmark, used in the navbar and footer. */
export function Logo({ tone = "ivory", className = "" }: { tone?: Tone; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} dir="ltr" lang="en">
      <LogoMark tone={tone} className="h-8 w-auto shrink-0 sm:h-9" />
      <span className="flex flex-col items-center leading-none font-[family-name:var(--font-inter)]">
        <span className="text-[1.35rem] font-extrabold tracking-[-0.03em] sm:text-[1.5rem]">
          <span className={tone === "ivory" ? "text-ivory" : "text-ink"}>Book</span>
          <span style={{ color: ORANGE }}>lo</span>
        </span>
        <span className={`mt-0.5 text-[0.52rem] font-semibold tracking-[0.55em] ps-[0.55em] ${tone === "ivory" ? "text-ivory/70" : "text-ink/70"}`}>
          STORE
        </span>
      </span>
    </span>
  );
}
