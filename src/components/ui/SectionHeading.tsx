import { Reveal } from "./Reveal";

type Props = {
  kicker?: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  align?: "start" | "center";
  id?: string;
};

export function SectionHeading({ kicker, title, intro, tone = "light", align = "start", id }: Props) {
  const center = align === "center";
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {kicker && (
        <p className={`tracking-label mb-4 text-xs font-medium ${tone === "dark" ? "text-gold-soft" : "text-gold-deep"}`}>
          {kicker}
        </p>
      )}
      <h2
        id={id}
        className={`font-display text-[1.9rem] leading-[1.2] font-semibold text-balance sm:text-[2.6rem] ${
          tone === "dark" ? "text-ivory" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-base sm:text-lg ${tone === "dark" ? "text-beige/80" : "text-muted"}`}>{intro}</p>
      )}
    </Reveal>
  );
}
