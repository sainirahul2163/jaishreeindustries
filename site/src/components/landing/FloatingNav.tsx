"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { QUOTE_MESSAGE, site, whatsappUrl } from "@/lib/site";
import { track } from "@/lib/track";

/**
 * Floating pill nav — the landing page's only chrome.
 * Appears once the hero has scrolled past, so nothing competes with it.
 */
export function FloatingNav() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transition-all duration-500 ${
        shown
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <nav
        aria-label="Landing"
        className="flex items-center gap-1 rounded-full border border-border-strong bg-background/85 py-1.5 pl-5 pr-1.5 shadow-lg shadow-black/50 backdrop-blur-md"
      >
        <Link
          href="/"
          className="text-[13px] font-semibold tracking-wide text-white transition-colors hover:text-brand"
        >
          JAI SHREE
        </Link>
        <span className="px-2 text-brand/50" aria-hidden="true">
          ·
        </span>
        <Link
          href="/tools/pattern-designer"
          className="hidden px-2 text-[13px] text-secondary transition-colors hover:text-white sm:block"
        >
          Tools
        </Link>
        <Link
          href="/products"
          className="hidden px-2 text-[13px] text-secondary transition-colors hover:text-white sm:block"
        >
          Products
        </Link>
        <a
          href={whatsappUrl(QUOTE_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("quote_whatsapp", { from: "floating-nav" })}
          className="ml-1 rounded-full bg-brand px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Get a quote
        </a>
      </nav>
      <span className="sr-only">{site.name}</span>
    </div>
  );
}
