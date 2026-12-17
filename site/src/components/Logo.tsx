import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { site } from "@/lib/site";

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
          /* Hidden in the lg band only: that is where the seven nav items and
             both buttons are competing for the same row, and the descriptor
             wraps to three lines rather than giving way. There is room for it
             again at xl, and on a phone where the nav is behind the menu. */
          /* text-secondary, not text-muted: the client could not read this
             line against the dark header, and a descriptor nobody reads is
             just noise under the name. */
          <span className="mt-1 text-[11px] uppercase tracking-[0.16em] text-secondary lg:hidden xl:block">
            {site.motto}
          </span>
        )}
      </span>
    </Link>
  );
}
