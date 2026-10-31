import type { Metadata } from "next";
import Link from "next/link";
import { Faqs } from "@/components/Faqs";
import { DemisterSelector } from "@/components/tools/DemisterSelector";
import { Section } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Demister pad selector & Souders–Brown calculator",
  description:
    "Size a knitted wire mesh demister pad using the Souders–Brown equation. Returns K factor, maximum velocity, pad density, thickness, wire diameter and material.",
  alternates: { canonical: "/tools/demister-selector" },
};

const faqs = [
  {
    q: "What is the Souders–Brown equation?",
    a: "It sets the maximum gas velocity a mist eliminator can handle: V_max = K × √((ρ_liquid − ρ_gas) / ρ_gas). K is an empirical capacity factor — about 0.107 m/s for a horizontal pad in vertical flow. Operate below V_max and the pad separates; above it, liquid re-entrains and carries over.",
  },
  {
    q: "Why does the K factor change with service?",
    a: "K is calibrated for clean, standard conditions. A vertical pad in horizontal flow has less effective capture area, so K drops by roughly a quarter. Vacuum service, fouling duty and vessel motion all reduce it further. The selector applies these as multipliers on the base figure.",
  },
  {
    q: "Why 85% rather than 100% of maximum velocity?",
    a: "Because V_max is the point at which the pad floods, not a target. Process conditions swing, and a design sitting at 98% will carry over the first time throughput rises. Standard practice is to leave margin — the gauge marks 85% as the design limit.",
  },
  {
    q: "Why does a larger vessel fix flooding?",
    a: "Velocity through the pad is volumetric flow divided by cross-sectional area, and area goes with the square of diameter. Increasing the vessel diameter therefore drops velocity sharply. When the selector detects flooding it calculates the diameter that brings loading back to 80%.",
  },
  {
    q: "Can I rely on this for final design?",
    a: "No — it is indicative sizing for preliminary engineering. The K factors are empirical and the pressure drop is an estimate rather than a vendor curve. Send us your process data sheet and we will review the selection properly.",
  },
];

export default function DemisterPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-7xl px-5 py-12 md:px-8 md:py-14 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-muted">
              <li>
                <Link href="/" className="inline-block py-1.5 transition-colors hover:text-secondary">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/tools"
                  className="inline-block py-1.5 transition-colors hover:text-secondary"
                >
                  Tools
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-secondary">Demister selector</li>
            </ol>
          </nav>
          <h1 className="max-w-3xl text-3xl font-semibold leading-[1.1] tracking-tight text-white md:text-4xl">
            Demister pad selector
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-secondary">
            Size a knitted-mesh mist eliminator from vessel diameter, gas
            velocity and densities. Returns the Souders–Brown limit, pad
            density, thickness, wire diameter and the material the service
            actually needs.
          </p>
        </div>
      </section>

      <Section className="!py-10 md:!py-12">
        <DemisterSelector />
      </Section>

      <Section className="border-t border-border bg-surface/30">
        <div className="max-w-3xl">
          <Faqs faqs={faqs} title="How the sizing works" />
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Demister Pad Selector",
            applicationCategory: "EngineeringApplication",
            operatingSystem: "Any",
            url: `${site.url}/tools/demister-selector`,
            publisher: { "@type": "Organization", name: site.name },
            offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          }),
        }}
      />
    </>
  );
}
