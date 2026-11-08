import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Link from "next/link";
import { ArrowRight, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Free Perforation & Demister Pad Calculators",
  description:
    "Free engineering tools from Jai Shree Industries: a perforation pattern designer with live manufacturability checking, and a demister pad sizing calculator.",
  alternates: { canonical: "/tools" },
};

const tools = [
  {
    href: "/tools/pattern-designer",
    name: "Pattern designer",
    lead: "Set hole shape, size and pitch, see the sheet redraw at true proportion, and get open area, ligament, hole count and weight — checked live against our tooling limits.",
    spec: "Round · square · hex · slot",
  },
  {
    href: "/tools/demister-selector",
    name: "Demister pad selector",
    lead: "Size a knitted-mesh mist eliminator from vessel diameter, gas velocity and densities using the Souders–Brown relation. Returns pad density, thickness, wire and material.",
    spec: "Souders–Brown sizing",
  },
];

export default function ToolsPage() {
  return (
    <>
      <Breadcrumbs schemaOnly trail={[{ label: "Tools" }]} />
      <section className="relative border-b border-border">
        <div className="perf-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <p className="eyebrow mb-4">Tools</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            Specify it before you send it
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
            Two calculators we built because we were tired of quoting drawings
            that could never be made. Both run entirely in your browser, work
            offline, and hand the finished spec straight to us.
          </p>
        </div>
      </section>

      <Section>
        <ul className="grid gap-5 md:grid-cols-2">
          {tools.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                className="group flex h-full flex-col rounded-xl border border-border bg-surface p-8 transition-colors hover:border-brand/60"
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl font-semibold tracking-tight text-white">
                    {t.name}
                  </h2>
                  <ArrowRight className="mt-1 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-secondary">
                  {t.lead}
                </p>
                <p className="tnum mt-6 border-t border-border pt-4 text-xs text-spec">
                  {t.spec}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
