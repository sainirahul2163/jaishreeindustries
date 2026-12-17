import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Reveal } from "@/components/landing/Reveal";

/* ---------- Button ---------- */

type ButtonVariant = "primary" | "secondary" | "ghost";

const buttonBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md px-5 py-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50";

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-brand-hover",
  secondary:
    "border border-border-strong bg-surface text-white hover:border-brand hover:bg-surface-2",
  ghost: "text-secondary hover:text-white",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: ButtonVariant }) {
  return (
    <button
      className={`${buttonBase} ${buttonVariants[variant]} ${className}`}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  className = "",
  href,
  external,
  children,
  ...props
}: Omit<ComponentProps<"a">, "href"> & {
  variant?: ButtonVariant;
  href: string;
  external?: boolean;
}) {
  const cls = `${buttonBase} ${buttonVariants[variant]} ${className}`;
  if (external) {
    return (
      <a
        href={href}
        className={cls}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...props}>
      {children}
    </Link>
  );
}

/* ---------- Layout ---------- */

/* The @page margin handles the paper's gutter — the screen padding
   would print as a second, wider one. */
const sectionInner =
  "mx-auto w-full max-w-7xl px-5 md:px-8 lg:px-12 print:max-w-none print:px-0";

export function Section({
  children,
  className = "",
  id,
  /**
   * Fades the section up as it scrolls into view. On by default, because
   * every interior page builds its body out of these and the alternative
   * was animating the home page and nothing else.
   *
   * Turn it OFF for:
   *   - the block carrying the page's h1, when the page has no separate
   *     hero. An element at opacity 0 until hydration is an element the
   *     browser cannot count as the largest paint, so revealing the first
   *     screen trades a measured LCP for a flourish nobody scrolled to see.
   *   - a live tool or a form. Wrapping one in a transitioning transform
   *     buys nothing and costs a containing block.
   *   - a section whose own children reveal individually, so the parent
   *     does not fade in over the top of its staggered contents.
   */
  reveal = true,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  reveal?: boolean;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      {reveal ? (
        <Reveal className={sectionInner}>{children}</Reveal>
      ) : (
        <div className={sectionInner}>{children}</div>
      )}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  /** Pass "h1" when this is the page's main heading — every page needs one. */
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      }
    >
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <Tag className="text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl">
        {title}
      </Tag>
      {lead && (
        <p className="mt-5 text-pretty text-base leading-relaxed text-secondary md:text-lg">
          {lead}
        </p>
      )}
    </div>
  );
}

/* ---------- Spec value ----------
   Teal + mono = a number the site computed or a published figure.
   Never use for user input or decorative numbers. */

export function Spec({
  value,
  label,
  unit,
}: {
  value: ReactNode;
  label: string;
  unit?: string;
}) {
  return (
    <div>
      <div className="tnum text-2xl font-medium text-spec md:text-3xl">
        {value}
        {unit && (
          <span className="ml-1 text-base text-spec-dim md:text-lg">
            {unit}
          </span>
        )}
      </div>
      <div className="mt-1.5 text-xs uppercase tracking-wider text-muted">
        {label}
      </div>
    </div>
  );
}

/* ---------- Icons ---------- */

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={`h-4 w-4 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`h-5 w-5 ${className}`}
      aria-hidden="true"
    >
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.4-.07-.13-.27-.2-.57-.35M12.04 21.5h-.01a9.47 9.47 0 0 1-4.83-1.32l-.35-.2-3.59.94.96-3.5-.23-.36a9.44 9.44 0 0 1-1.45-5.05c0-5.22 4.26-9.47 9.5-9.47 2.54 0 4.92.99 6.71 2.78a9.4 9.4 0 0 1 2.78 6.7c0 5.22-4.26 9.48-9.49 9.48M20.46 3.54A11.8 11.8 0 0 0 12.04 0C5.49 0 .16 5.33.16 11.88c0 2.09.55 4.14 1.59 5.94L.06 24l6.33-1.66a11.9 11.9 0 0 0 5.65 1.44h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.24-6.15-3.48-8.39" />
    </svg>
  );
}
