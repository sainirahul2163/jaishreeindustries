import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Link from "next/link";
import {
  ArrowRight,
  ButtonLink,
  Section,
  SectionHeading,
  Spec,
} from "@/components/ui";
import { credentials, site, units } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — perforated metal in Bhayandar since 1985",
  description:
    "Jai Shree Industries has been perforating metal in Bhayandar since 1985, part of a group founded in Delhi in 1970. Privately owned, three bays, same family.",
  alternates: { canonical: "/about" },
};

const timeline = [
  { year: "1970", title: "Delhi", text: "The group begins as a wire mesh business." },
  { year: "1980", title: "Perforation", text: "Perforated sheets and expanded metal added to the range." },
  { year: "1985", title: "Bhayandar", text: "The Mumbai plant is established by Inder and Shyam Jangid." },
  { year: "1997", title: "Talawade", text: "Pune extension opens, taking the heavy industrial work." },
  { year: "2006", title: "Scale", text: "A larger high-tech plant at Talawade." },
  { year: "2009", title: "Crimped mesh", text: "Dedicated crimped mesh and vibrating screen plant." },
  { year: "2013", title: "CNC", text: "Conversion of machinery to CNC across the group." },
  { year: "2015", title: "Fibre laser", text: "Welded mesh plant and fibre laser cutting." },
  { year: "Today", title: "Three bays", text: "Perforated sheet, expanded metal and custom laser work from L-8, L-9 and L-11." },
];

export default function AboutPage() {
  const plant = units.find((u) => u.primary)!;

  return (
    <>
      <Breadcrumbs schemaOnly trail={[{ label: "About" }]} />
      <section className="relative border-b border-border">
        <div className="perf-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <p className="eyebrow mb-4">Our story</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            Three bays, one family, forty years
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
            The plant has grown sideways rather than moved. Same road in
            Bhayandar since {site.established}, now across three bays of
            Swastik Industrial Estate.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-secondary">
              <p>
                Jai Shree Group started in Delhi in {site.groupEstablished},
                making wire mesh. Perforated sheet and expanded metal followed
                around 1980, and in {site.established} the operation moved to
                Mumbai when Inder and Shyam Jangid set up the plant at Bhayandar.
              </p>
              <p>
                It is still the same family, and still the same site. What
                changed is the footprint: L-8, then L-9, then L-11 of Swastik
                Industrial Estate — three bays on one road rather than a move to
                a bigger shed elsewhere. That proximity is why a drawing that
                arrives in the morning can be on a press the same afternoon.
              </p>
              <p>
                The group split naturally over time. Talawade in Pune took the
                heavy industrial volume — automobile supply, vibrating screens,
                tonnage perforation. Mumbai kept what the port and the city
                demanded: architectural metal for builders and architects,
                process screens for the plants along the chemical belt, and the
                specialty alloys that export work requires.
              </p>
              <p className="text-white">
                The company is privately owned with no debt, and holds its own
                stock of raw material. That is an unglamorous fact that decides a
                great deal — it is why we can take the one-off job, and why
                delivery dates hold.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
              <Spec value="1985" label="In Bhayandar" />
              <Spec value="3" label="Factory bays" />
              <Spec value="26–50" label="People" />
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-border bg-surface p-7">
              <h2 className="text-xs uppercase tracking-[0.14em] text-muted">
                The plant
              </h2>
              <address className="mt-5 text-sm not-italic leading-relaxed text-secondary">
                {plant.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
                <span className="block">
                  {plant.city} — {plant.pincode}
                </span>
              </address>

              <dl className="tnum mt-6 space-y-2 border-t border-border pt-5 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Certification</dt>
                  <dd className="text-spec">{credentials.iso}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">GST</dt>
                  <dd className="text-spec">{credentials.gst}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">IEC</dt>
                  <dd className="text-spec">{credentials.iec}</dd>
                </div>
              </dl>

              <Link
                href="/certifications"
                className="mt-5 inline-flex items-center gap-1.5 py-1.5 text-sm text-secondary transition-colors hover:text-brand"
              >
                What these mean
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-5 rounded-xl border border-border bg-surface p-7">
              <h2 className="text-xs uppercase tracking-[0.14em] text-muted">
                The wider group
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-secondary">
                Six manufacturing units across Mumbai and Pune operate under Jai
                Shree Group, including Shree Perforators and Jai Shree Metal
                Perforators at Talawade.
              </p>
              <a
                href={site.groupSite}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 py-1.5 text-sm text-secondary transition-colors hover:text-brand"
              >
                jaishreegroup.com ↗
              </a>
            </div>
          </aside>
        </div>
      </Section>

      <Section className="border-t border-border bg-surface/30">
        <SectionHeading eyebrow="Timeline" title="How it grew" />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
          {timeline.map((t) => (
            <li key={t.year} className="bg-surface p-6">
              <p className="tnum text-sm font-medium text-spec">{t.year}</p>
              <h3 className="mt-2 text-base font-medium text-white">
                {t.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                {t.text}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted">
          Published sources differ on two details — whether the Bhayandar plant
          dates from 1980 or 1985, and whether the founder is recorded as
          Tejaram or Inder Jangid. We are reconciling these; the dates above
          follow the group&rsquo;s own 2022 catalogue.
        </p>
      </Section>

      <Section className="border-t border-border">
        <div className="max-w-2xl">
          <SectionHeading
            eyebrow="Working with us"
            title="Send a drawing and find out"
            lead="The fastest way to judge a metal supplier is to give them something difficult and see whether they tell you the truth about it."
          />
          <ButtonLink href="/quote" className="mt-9">
            Request a quote
            <ArrowRight />
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
