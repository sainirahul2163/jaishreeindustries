"use client";

import { useEffect } from "react";
import Link from "next/link";
import { contact } from "@/lib/site";

/**
 * Route-level error boundary. The realistic cause is one of the two tools
 * throwing on a malformed query string, so the recovery path offers both a
 * retry and a way to reach us without the tool.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surfaced in the browser console and in Vercel's logs
    console.error("Route error:", error);
  }, [error]);

  return (
    <section className="relative flex min-h-[70svh] items-center overflow-hidden">
      <div className="dot-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-24 md:px-8 lg:px-12">
        <p className="eyebrow mb-5">Something broke</p>
        <h1 className="display text-[clamp(2.25rem,7vw,4.5rem)] text-white">
          <span className="block">That did not</span>
          <span className="display-brand block">work</span>
        </h1>
        <p className="mt-8 max-w-lg text-base leading-relaxed text-secondary">
          An error stopped this page rendering. Trying again usually clears it.
          If it persists, tell us what you were doing and we will fix it.
        </p>

        {error.digest && (
          <p className="tnum mt-5 text-xs text-muted">
            Reference: {error.digest}
          </p>
        )}

        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-brand"
          >
            Back to home
          </Link>
          <a
            href={`tel:${contact.phonePrimary}`}
            className="tnum inline-flex items-center px-2 py-3.5 text-sm text-secondary transition-colors hover:text-white"
          >
            {contact.phonePrimaryDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
