import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3"
      aria-label="Jai Shree Industries — home"
    >
      {/* Mark: a perforation cell. The product, as the logo. */}
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        <rect
          x="0.75"
          y="0.75"
          width="30.5"
          height="30.5"
          rx="3"
          stroke="var(--brand)"
          strokeWidth="1.5"
        />
        {[
          [10, 10],
          [22, 10],
          [16, 16],
          [10, 22],
          [22, 22],
        ].map(([cx, cy]) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="3.1"
            fill="var(--brand)"
            className="transition-opacity duration-300 group-hover:opacity-80"
          />
        ))}
      </svg>

      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight text-white">
          JAI SHREE <span className="text-brand">INDUSTRIES</span>
        </span>
        {!compact && (
          <span className="mt-1 text-[10px] uppercase tracking-[0.16em] text-muted">
            Architectural Metal &amp; Filtration · Mumbai
          </span>
        )}
      </span>
    </Link>
  );
}
