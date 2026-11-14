import Link from "next/link";
import { BrandMark } from "./BrandMark";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3"
      aria-label="Jai Shree Industries — home"
    >
      {/* The group flame. Bare here rather than boxed — the header is already
          a dark surface, so the tile would just draw a square around it. */}
      <BrandMark
        height={34}
        brand="var(--brand)"
        className="shrink-0 transition-opacity duration-300 group-hover:opacity-85"
      />

      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight text-white">
          JAI SHREE <span className="text-brand">INDUSTRIES</span>
        </span>
        {!compact && (
          <span className="mt-1 text-[11px] uppercase tracking-[0.16em] text-muted">
            Architectural Metal &amp; Filtration · Mumbai
          </span>
        )}
      </span>
    </Link>
  );
}
