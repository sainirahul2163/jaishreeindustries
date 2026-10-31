"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { credentials, QUOTE_MESSAGE, site, whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui";
import { track } from "@/lib/track";
import { PerforationField } from "./PerforationField";

/**
 * Hero.
 *
 * Three stacked layers of texture:
 *   1. a neutral 32px dot grid
 *   2. the same grid in brand orange, masked to a circle under the cursor
 *   3. a soft radial glow following the cursor
 *
 * The mask is what makes the perforation "light up" as you move across it —
 * the metal is the material, so the material is the interaction.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [pos, setPos] = useState({ x: 0.5, y: 0.42 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setPos({ x, y }));
    };
    const onEnter = () => setActive(true);
    const onLeave = () => setActive(false);

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const cx = `${pos.x * 100}%`;
  const cy = `${pos.y * 100}%`;

  return (
    <section
      ref={ref}
      className="relative flex min-h-[92svh] items-center overflow-hidden border-b border-border"
    >
      {/* 1 + 2 — the sheet itself: breathing wave, cursor pool, laser sweep */}
      <PerforationField />

      {/* 3 — ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        aria-hidden="true"
        style={{
          opacity: active ? 1 : 0.55,
          background: `radial-gradient(640px circle at ${cx} ${cy}, rgba(232,82,26,0.14), transparent 62%)`,
        }}
      />

      {/* vignette so the type always sits on near-black */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-28 lg:px-12">
        {/* Badge */}
        <p
          className="hero-rise inline-flex items-center gap-2.5 rounded-full border border-brand/30 bg-brand/5 px-4 py-2 text-[11px] tracking-[0.14em] text-white backdrop-blur-sm sm:text-xs"
          style={{ ["--rise-delay" as string]: "60ms" }}
        >
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-brand" />
          EST. {site.established}
          <span className="text-brand/50">—</span>
          BHAYANDAR, MUMBAI
          <span className="hidden text-brand/50 sm:inline">—</span>
          <span className="hidden sm:inline">{credentials.iso}</span>
        </p>

        {/* Headline */}
        <h1 className="display mt-8 text-[clamp(2.75rem,10.5vw,7.5rem)] text-white">
          <span
            className="hero-rise block"
            style={{ ["--rise-delay" as string]: "160ms" }}
          >
            Every sheet
          </span>
          <span
            className="hero-rise display-ghost block"
            style={{ ["--rise-delay" as string]: "280ms" }}
          >
            built to
          </span>
          <span
            className="hero-rise display-brand block"
            style={{ ["--rise-delay" as string]: "400ms" }}
          >
            your drawing
          </span>
        </h1>

        <p
          className="hero-rise mt-9 max-w-xl text-pretty text-base leading-relaxed text-secondary sm:text-lg"
          style={{ ["--rise-delay" as string]: "540ms" }}
        >
          Forty years in Bhayandar. Three factory bays. One honest answer on
          every drawing — including the ones we tell you we cannot make.
        </p>

        {/* CTAs */}
        <div
          className="hero-rise mt-11 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6"
          style={{ ["--rise-delay" as string]: "660ms" }}
        >
          <a
            href={whatsappUrl(QUOTE_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("quote_whatsapp", { from: "landing-hero" })}
            className="group inline-flex items-center gap-3 rounded-full bg-brand px-8 py-4 text-base font-semibold text-white transition-colors duration-200 hover:bg-brand-hover"
          >
            Request a quote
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
          </a>

          <Link
            href="/tools/pattern-designer"
            className="tap-inline group inline-flex items-center gap-2.5 text-base font-medium text-white"
          >
            <span className="border-b border-border-strong pb-0.5 transition-colors duration-200 group-hover:border-brand">
              Design a pattern
            </span>
          </Link>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="tap-inline inline-flex items-center gap-2.5 text-base font-medium text-secondary transition-colors duration-200 hover:text-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        aria-hidden="true"
      >
        <span className="h-10 w-px bg-gradient-to-b from-transparent to-border-strong" />
        <span className="text-[11px] uppercase tracking-[0.3em] text-muted">
          Scroll
        </span>
      </div>
    </section>
  );
}
