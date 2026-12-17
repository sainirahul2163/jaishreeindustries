"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ButtonLink, WhatsAppIcon } from "./ui";
import { credentials, site, whatsappUrl } from "@/lib/site";

const nav = [
  { href: "/products", label: "Products" },
  { href: "/applications", label: "Industries" },
  /* Plain names. "Tools", "Capabilities" and "Reference" told a buyer
     nothing about what was behind them. The demister selector is gone, so
     the tools menu now points straight at the one tool left. */
  { href: "/tools/pattern-designer", label: "Pattern designer" },
  { href: "/capabilities", label: "Sizes & limits" },
  { href: "/resources", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Shown only in the mobile sheet, where there is room for the full set. */
const navSecondary = [
  { href: "/materials", label: "Materials" },
  { href: "/mumbai", label: "Across Mumbai" },
  { href: "/certifications", label: "Certifications" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // The landing page is immersive — its only chrome is the floating pill.
  if (pathname === "/landing") return null;

  return (
    <>
      {/* Credential strip — the trust layer, always visible */}
      <div className="hidden border-b border-border bg-surface md:block print:!hidden">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-2 text-[11px] md:px-8 lg:px-12">
          <p className="tnum tracking-wide text-muted">
            {credentials.iso}
            <span className="mx-2 text-border-strong">·</span>
            GST {credentials.gst}
            <span className="mx-2 text-border-strong">·</span>
            IEC {credentials.iec}
          </p>
          <p className="tracking-wide text-muted">
            Est. {site.established} · Bhayandar, Mumbai ·{" "}
            <a
              href={site.groupSite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary underline-offset-2 transition-colors hover:text-brand hover:underline"
            >
              A Jai Shree Group Company
            </a>
          </p>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-200 print:hidden ${
          scrolled
            ? "border-border bg-background/90 backdrop-blur-md"
            : "border-transparent bg-background"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-8 lg:px-12">
          <Logo />

          {/* Seven items. gap-7 across all of them overflows a 1024-wide
              window, so the spacing tightens at lg and opens back up at xl. */}
          <nav
            className="hidden items-center gap-5 lg:flex xl:gap-7"
            aria-label="Main"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-secondary transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* One button, not two. Two primary-weight actions side by side
              made neither one the obvious next step, and WhatsApp is already
              a tap away on the floating button that follows every page. */}
          <div className="hidden items-center gap-3 md:flex">
            <ButtonLink href="/quote" className="!px-4 !py-2.5">
              Get a quote
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border-strong text-white md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
              {open ? (
                <path
                  d="M5 5l10 10M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 6h14M3 10h14M3 14h14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-x-0 bottom-0 top-[73px] z-40 overflow-y-auto border-t border-border bg-background md:hidden">
          <nav className="flex flex-col px-5 py-4" aria-label="Mobile">
            {[...nav, ...navSecondary].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 text-base text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-3 px-5 pb-8">
            <ButtonLink href="/quote" onClick={() => setOpen(false)}>
              Get a quote
            </ButtonLink>
            <ButtonLink href={whatsappUrl()} external variant="secondary">
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp us
            </ButtonLink>
            <p className="tnum mt-2 text-center text-[11px] text-muted">
              {credentials.iso} · GST {credentials.gst}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
