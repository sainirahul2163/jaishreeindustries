import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Link from "next/link";
import { ArrowRight, Section } from "@/components/ui";
import { Reveal } from "@/components/landing/Reveal";
import { applications, SECTOR_PATTERN } from "@/lib/applications";

export const metadata: Metadata = {
  title: "Industries We Supply — Perforated Metal",
  description:
    "Perforated sheet, expanded jali and custom screens for architecture, industrial and engineering works, pharmaceutical, food processing, water treatment and interiors.",
  alternates: { canonical: "/applications" },
};

export default function ApplicationsPage() {
  return (
    <>
      <Breadcrumbs schemaOnly trail={[{ label: "Industries" }]} />
      <section className="relative border-b border-border">
        <div className="perf-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <p className="eyebrow mb-4">Applications</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            Six sectors, six different problems
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
            The same four product lines, specified in completely different ways.
            An architect cares about daylight; a process engineer cares about
            flooding velocity. These pages are about what each actually asks for.
          </p>
        </div>
      </section>

      {/* The cards reveal individually below, so the Section does not. */}
      <Section reveal={false}>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {applications.map((a, i) => (
            /* Capped so a long list's last card is not still waiting a
               second after the first one landed. */
            <Reveal as="li" key={a.slug} delay={Math.min(i, 5) * 60}>
              <Link
                href={`/applications/${a.slug}`}
                className="group flex h-full flex-col rounded-xl border border-border bg-surface p-7 transition-colors hover:border-brand/60"
              >
                <div className="flex items-start gap-3.5">
                  {SECTOR_PATTERN[a.slug] && (
                    <span className="h-11 w-11 shrink-0 overflow-hidden rounded-md border border-border bg-surface-2">
                      {/* Decorative — the heading beside it names the sector. */}
                      {/* eslint-disable-next-line @next/next/no-img-element --
                          144px WebP, already sized for this box. */}
                      <img
                        src={`/patterns/thumbs/${SECTOR_PATTERN[a.slug]}.webp`}
                        alt=""
                        width={144}
                        height={144}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </span>
                  )}
                  <h2 className="flex-1 text-lg font-semibold tracking-tight text-white">
                    {a.name}
                  </h2>
                  <ArrowRight className="mt-1 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <p className="mt-3.5 flex-1 text-sm leading-relaxed text-secondary">
                  {a.lead}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4">
                  {a.materials.slice(0, 3).map((m) => (
                    <li
                      key={m}
                      className="tnum rounded border border-border bg-surface-2 px-2 py-1 text-[11px] text-spec"
                    >
                      {m}
                    </li>
                  ))}
                </ul>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
