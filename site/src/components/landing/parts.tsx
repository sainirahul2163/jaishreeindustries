import Link from "next/link";
import type { ReactNode } from "react";

/** Centred eyebrow with flanking rules — the landing page's section marker. */
export function Eyebrow({
  children,
  align = "left",
}: {
  children: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <p
      className={`flex items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-brand ${
        align === "center" ? "justify-center" : ""
      }`}
    >
      {align === "center" && (
        <span className="h-px w-8 bg-brand/40" aria-hidden="true" />
      )}
      {align === "left" && (
        <span className="h-px w-8 bg-brand/40" aria-hidden="true" />
      )}
      {children}
      <span className="h-px w-8 bg-brand/40" aria-hidden="true" />
    </p>
  );
}

/** Two-line display heading: first line white, second receding or brand. */
export function DisplayHeading({
  top,
  bottom,
  tone = "ghost",
  align = "left",
  className = "",
}: {
  top: string;
  bottom: string;
  tone?: "ghost" | "brand";
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <h2
      className={`display mt-7 text-[clamp(2rem,5.5vw,4rem)] text-white ${
        align === "center" ? "text-center" : ""
      } ${className}`}
    >
      <span className="block">{top}</span>
      <span
        className={`block ${tone === "brand" ? "display-brand" : "display-ghost"}`}
      >
        {bottom}
      </span>
    </h2>
  );
}

export function PillLink({
  href,
  children,
  variant = "primary",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  external?: boolean;
}) {
  const cls =
    variant === "primary"
      ? "bg-brand text-white hover:bg-brand-hover"
      : "border border-border-strong text-white hover:border-brand";
  const base = `group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors duration-200 ${cls}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={base}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={base}>
      {children}
    </Link>
  );
}

export function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Big stat — label above, oversized numeral below, hairline beneath. */
export function BigStat({
  label,
  value,
  note,
}: {
  label: string;
  value: ReactNode;
  note?: string;
}) {
  return (
    <div className="border-b border-border py-8 md:py-10">
      <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
        {label}
      </p>
      <p className="display mt-3 text-[clamp(2.5rem,7vw,5rem)] text-white">
        {value}
      </p>
      {note && (
        <p className="mt-2 max-w-md text-sm leading-relaxed text-secondary">
          {note}
        </p>
      )}
    </div>
  );
}
