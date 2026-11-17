"use client";

import Link from "next/link";
import {
  capabilities,
  credentials,
  QUOTE_MESSAGE,
  site,
  whatsappUrl,
} from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui";
import { track } from "@/lib/track";
import { PerforatedPlate } from "./PerforatedPlate";

/**
 * Home hero.
 *
 * The background is a perforated plate lit from behind rather than a field of
 * dots — see PerforatedPlate. It brings its own vignette and light, so the two
 * gradient overlays that used to sit here are gone; stacking another scrim over
 * it only greyed out the light coming through the holes.
 */
export function HomeHero() {
  return (
    <section className="relative flex min-h-[86svh] items-center overflow-hidden border-b border-border">
      <PerforatedPlate />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 md:px-8 md:py-24 lg:px-12">
        <p
          className="hero-rise inline-flex items-center gap-2.5 rounded-full border border-brand/30 bg-brand/5 px-4 py-2 text-[11px] tracking-[0.14em] text-white backdrop-blur-sm sm:text-xs"
          style={{ ["--rise-delay" as string]: "60ms" }}
        >
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-brand" />
          {credentials.iso}
          <span className="text-brand/50">—</span>
          BHAYANDAR, MUMBAI
          <span className="hidden text-brand/50 sm:inline">—</span>
          <span className="hidden sm:inline">EST. {site.established}</span>
        </p>

        {/* Sized so each of the three lines holds on one line — these are
            longer than the landing's, so the ceiling is lower. */}
        <h1 className="display mt-8 text-[clamp(2rem,6.2vw,4.75rem)] text-white">
          <span
            className="hero-rise block"
            style={{ ["--rise-delay" as string]: "160ms" }}
          >
            Architectural metal
          </span>
          <span
            className="hero-rise display-ghost block"
            style={{ ["--rise-delay" as string]: "280ms" }}
          >
            &amp; filtration media
          </span>
          <span
            className="hero-rise display-brand block"
            style={{ ["--rise-delay" as string]: "400ms" }}
          >
            built to drawing
          </span>
        </h1>

        <p
          className="hero-rise mt-9 max-w-xl text-pretty text-base leading-relaxed text-secondary sm:text-lg"
          style={{ ["--rise-delay" as string]: "540ms" }}
        >
          Perforated aluminium facades, expanded jali, ceiling mesh and
          demister pads — from a plant that has been perforating metal in
          Bhayandar since {site.established}.
        </p>

        <div
          className="hero-rise mt-11 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6"
          style={{ ["--rise-delay" as string]: "660ms" }}
        >
          <a
            href={whatsappUrl(QUOTE_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("quote_whatsapp", { from: "home-hero" })}
            className="group inline-flex items-center gap-3 rounded-full bg-brand px-8 py-4 text-base font-semibold text-white transition-colors duration-200 hover:bg-brand-hover"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Get a quote
          </a>

          <Link
            href="/tools/pattern-designer"
            className="tap-inline group inline-flex items-center gap-2.5 text-base font-medium text-white"
          >
            {/* No rule under the label: against the perforated plate it read
                as a stray line rather than as an underline. The hover colour
                carries the affordance instead. */}
            <span className="transition-colors duration-200 group-hover:text-brand">
              Design a pattern
            </span>
          </Link>

          <Link
            href="/products"
            className="tap-inline inline-flex text-base font-medium text-secondary transition-colors duration-200 hover:text-white"
          >
            Explore products
          </Link>
        </div>

        {/* Capability figures — the first screen says what we can do */}
        <dl
          className="hero-rise mt-16 grid max-w-2xl grid-cols-3 gap-8 border-t border-border pt-8"
          style={{ ["--rise-delay" as string]: "780ms" }}
        >
          {[
            { v: "40", u: "yrs", l: "In Bhayandar" },
            /* Read from `capabilities`, not typed in. This figure is the
               first number on the site and was the last one to be updated
               when the limit changed. */
            {
              v: String(capabilities.maxPunchThickness),
              u: "mm",
              l: "Max perforation",
            },
            { v: "2.2×4", u: "m", l: "Max sheet" },
          ].map((s) => (
            <div key={s.l}>
              <dt className="sr-only">{s.l}</dt>
              <dd>
                <span className="tnum text-2xl font-medium text-spec md:text-3xl">
                  {s.v}
                  <span className="ml-1 text-base text-spec-dim md:text-lg">
                    {s.u}
                  </span>
                </span>
                <span className="mt-1.5 block text-[11px] uppercase tracking-[0.18em] text-muted">
                  {s.l}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
