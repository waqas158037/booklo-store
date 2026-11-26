import Image from "next/image";
import { book } from "@/config/book";

type Props = { alt: string; priority?: boolean; className?: string; sizes?: string };

/** The ebook cover with a subtle page edge and cast shadow so it reads as a real book. */
export function BookCover({ alt, priority = false, className = "", sizes = "(min-width: 1024px) 420px, 70vw" }: Props) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative aspect-[2/3] overflow-hidden rounded-[3px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.75),0_12px_24px_-8px_rgba(0,0,0,0.5)]">
        <Image
          src={book.cover.src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
        {/* spine highlight */}
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-white/10 to-transparent" />
      </div>
    </div>
  );
}
