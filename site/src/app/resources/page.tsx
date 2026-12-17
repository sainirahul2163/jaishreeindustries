import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Link from "next/link";
import { ArrowRight, Section } from "@/components/ui";
import { Reveal } from "@/components/landing/Reveal";
import { resources } from "@/lib/resources";

export const metadata: Metadata = {
  title: "Perforated Sheet Technical Reference",
  description:
    "Open area formulas, weight charts and standard sizes, what drives perforated sheet price, SS 304 vs SS 316, and facade daylight.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <Breadcrumbs schemaOnly trail={[{ label: "Guides" }]} />
      <section className="relative border-b border-border">
        <div className="perf-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <p className="eyebrow mb-4">Reference</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            The things we end up explaining anyway
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
            Written out properly so you do not have to phone us to find out.
            Formulas, specification guidance and material selection — the same
            answers we would give on a call.
          </p>
        </div>
      </section>

      {/* The cards reveal individually below, so the Section does not. */}
      <Section reveal={false}>
        <ul className="grid gap-5 md:grid-cols-2">
          {resources.map((r, i) => (
            /* Capped so a long list's last card is not still waiting a
               second after the first one landed. */
            <Reveal as="li" key={r.slug} delay={Math.min(i, 5) * 60}>
              <Link
                href={`/resources/${r.slug}`}
                className="group flex h-full flex-col rounded-xl border border-border bg-surface p-7 transition-colors hover:border-brand/60"
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-lg font-semibold leading-snug tracking-tight text-white">
                    {r.title}
                  </h2>
                  <ArrowRight className="mt-1 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <p className="mt-3.5 flex-1 text-sm leading-relaxed text-secondary">
                  {r.lead}
                </p>
                <p className="tnum mt-6 border-t border-border pt-4 text-[11px] text-muted">
                  {r.readingMinutes} min read
                  {r.tool && (
                    <span className="ml-2 text-spec">· has a calculator</span>
                  )}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
