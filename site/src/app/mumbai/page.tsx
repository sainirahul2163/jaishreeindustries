import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Link from "next/link";
import { ArrowRight, Section } from "@/components/ui";
import { Reveal } from "@/components/landing/Reveal";
import { localities } from "@/lib/localities";

export const metadata: Metadata = {
  title: "Perforated Sheet Supplier Across Mumbai",
  description:
    "Perforated sheet, expanded metal and filtration media supplied across Mumbai — Bhayandar, Vasai, Palghar, Thane, Navi Mumbai, Taloja, Masjid Bunder and Andheri.",
  alternates: { canonical: "/mumbai" },
};

export default function MumbaiPage() {
  return (
    <>
      <Breadcrumbs schemaOnly trail={[{ label: "Across Mumbai" }]} />
      <section className="relative border-b border-border">
        <div className="perf-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <p className="eyebrow mb-4">Coverage</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            Across Mumbai, from Bhayandar
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
            Every part of the Mumbai region asks for something different. The
            chemical belt wants 316L process internals; the western suburbs want
            facade panels. These pages say what each area actually orders.
          </p>
        </div>
      </section>

      {/* The cards reveal individually below, so the Section does not. */}
      <Section reveal={false}>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {localities.map((l, i) => (
            /* Capped so a long list's last card is not still waiting a
               second after the first one landed. */
            <Reveal as="li" key={l.slug} delay={Math.min(i, 5) * 60}>
              <Link
                href={`/mumbai/${l.slug}`}
                className="group flex h-full flex-col rounded-xl border border-border bg-surface p-7 transition-colors hover:border-brand/60"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold tracking-tight text-white">
                      {l.name}
                    </h2>
                    <p className="mt-1 text-[11px] uppercase tracking-wider text-muted">
                      {l.district}
                    </p>
                  </div>
                  <ArrowRight className="mt-1 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-secondary">
                  {l.lead}
                </p>
                <p className="tnum mt-6 border-t border-border pt-4 text-xs text-spec">
                  {l.distanceKm === 0
                    ? "The plant is here"
                    : `~${l.distanceKm} km from the plant`}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
