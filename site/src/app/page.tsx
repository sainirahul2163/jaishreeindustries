import Link from "next/link";
import { PatternTeaser } from "@/components/PatternTeaser";
import {
  ArrowRight,
  ButtonLink,
  Section,
  SectionHeading,
  Spec,
  WhatsAppIcon,
} from "@/components/ui";
import {
  capabilities,
  credentials,
  productLines,
  site,
  whatsappUrl,
} from "@/lib/site";

const applications = [
  { name: "Architecture & facades", note: "Ventilated facades, jali, soffits" },
  { name: "Petrochemical", note: "Demister pads, separator internals" },
  { name: "Pharmaceutical", note: "Clean-room panels, sieve screens" },
  { name: "Food processing", note: "Huller screens, de-stoners, trays" },
  { name: "Water treatment", note: "Intake screens, strainer baskets" },
  { name: "Marine & export", note: "Monel mesh, documented despatch" },
];

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="perf-bg-lg absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12 lg:gap-10 lg:px-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3.5 py-1.5 text-[11px] tracking-wide text-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              {credentials.iso} · Bhayandar, Mumbai · Est. {site.established}
            </p>

            <h1 className="mt-7 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
              Architectural metal{" "}
              <br className="hidden lg:block" />
              and filtration media,{" "}
              <br className="hidden lg:block" />
              <span className="text-brand">built to your drawing.</span>
            </h1>

            <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
              Perforated aluminium facades, expanded jali, ceiling mesh and
              demister pads — from a plant that has been perforating metal in
              Bhayandar since {site.established}. Send a drawing; we will tell
              you plainly whether we can make it.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#designer">
                Design a pattern
                <ArrowRight />
              </ButtonLink>
              <ButtonLink href={whatsappUrl()} external variant="secondary">
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp us
              </ButtonLink>
            </div>

            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
              <div>
                <dt className="sr-only">Years in Bhayandar</dt>
                <dd>
                  <Spec value="40" unit="yrs" label="In Bhayandar" />
                </dd>
              </div>
              <div>
                <dt className="sr-only">Maximum punch thickness</dt>
                <dd>
                  <Spec
                    value={capabilities.maxPunchThickness}
                    unit="mm"
                    label="Max punch"
                  />
                </dd>
              </div>
              <div>
                <dt className="sr-only">Maximum sheet size</dt>
                <dd>
                  <Spec value="2.2×4" unit="m" label="Max sheet" />
                </dd>
              </div>
            </dl>
          </div>

          {/* Hero pattern plate */}
          <div className="relative lg:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-surface">
              <svg
                viewBox="0 0 400 400"
                className="h-full w-full"
                role="img"
                aria-label="Perforated aluminium facade panel, 5 mm holes on 8 mm staggered pitch"
              >
                <defs>
                  <linearGradient id="plate" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#c6cbd0" />
                    <stop offset="45%" stopColor="#8f959b" />
                    <stop offset="100%" stopColor="#5d6368" />
                  </linearGradient>
                  <pattern
                    id="heroPerf"
                    width="40"
                    height="69.28"
                    patternUnits="userSpaceOnUse"
                  >
                    {[
                      [0, 0],
                      [40, 0],
                      [0, 69.28],
                      [40, 69.28],
                      [20, 34.64],
                    ].map(([cx, cy], i) => (
                      <circle
                        key={i}
                        cx={cx}
                        cy={cy}
                        r="12.5"
                        fill="var(--background)"
                      />
                    ))}
                  </pattern>
                </defs>
                <rect width="400" height="400" fill="url(#plate)" />
                <rect width="400" height="400" fill="url(#heroPerf)" />
              </svg>

              {/* Dimension annotation — reads as an engineering drawing */}
              <div className="absolute bottom-4 left-4 rounded-md border border-border bg-background/90 px-3 py-2 backdrop-blur-sm">
                <p className="tnum text-[11px] leading-relaxed text-spec">
                  Ø5.0 mm · 8.0 mm pitch · 60°
                  <br />
                  <span className="text-spec-dim">35.4% open · SS 304</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PRODUCT LINES ============ */}
      <Section>
        <SectionHeading
          eyebrow="What we make"
          title="Four lines, one discipline"
          lead="Pune makes it by the tonne. Mumbai makes it to the drawing — project quantities, specialty alloys and patterns specified by open area."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {productLines.map((line) => (
            <Link
              key={line.slug}
              href={`/products/${line.slug}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface p-7 transition-colors duration-200 hover:border-brand/60 md:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    {line.name}
                  </h3>
                  <ArrowRight className="mt-1 shrink-0 text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-secondary">
                  {line.blurb}
                </p>

                <ul className="mt-6 flex flex-wrap gap-x-2 gap-y-2">
                  {line.items.slice(0, 4).map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-[11px] text-secondary"
                    >
                      {item}
                    </li>
                  ))}
                  {line.items.length > 4 && (
                    <li className="px-1 py-1 text-[11px] text-muted">
                      +{line.items.length - 4} more
                    </li>
                  )}
                </ul>
              </div>

              <div className="mt-7 flex items-end justify-between border-t border-border pt-5">
                <p className="max-w-[60%] text-[11px] leading-relaxed text-muted">
                  {line.buyer}
                </p>
                <p className="text-right">
                  <span className="tnum block text-base font-medium text-spec">
                    {line.signature.value}
                  </span>
                  <span className="block text-[10px] uppercase tracking-wider text-muted">
                    {line.signature.label}
                  </span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* ============ PATTERN DESIGNER ============ */}
      <Section id="designer" className="border-t border-border bg-surface/30">
        <SectionHeading
          eyebrow="Pattern designer"
          title="Specify it here. We'll tell you if we can make it."
          lead="Move the sliders and watch the sheet redraw at true proportion. Open area, ligament and weight are computed live — and checked against our actual tooling limits before you send anything."
        />
        <div className="mt-12">
          <PatternTeaser />
        </div>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink href="/tools/pattern-designer" variant="secondary">
            Open the full designer
            <ArrowRight />
          </ButtonLink>
          <p className="text-xs leading-relaxed text-muted">
            Adds square, hex and slot holes, straight pitch, sheet sizing, hole
            count and a shareable spec sheet.
          </p>
        </div>
      </Section>

      {/* ============ CAPABILITIES ============ */}
      <Section className="border-t border-border">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The limits, plainly"
              title="What we can and cannot do"
              lead="Most suppliers publish only what flatters them. These are the numbers our tooling actually holds — the same ones the pattern designer checks against."
            />
            <ButtonLink
              href="/capabilities"
              variant="secondary"
              className="mt-8"
            >
              Full capability sheet
              <ArrowRight />
            </ButtonLink>
          </div>

          <div className="lg:col-span-7">
            <dl className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-border bg-surface">
              {[
                {
                  label: "Maximum punching thickness",
                  value: `${capabilities.maxPunchThickness} mm`,
                  note: "Above this we move to laser",
                },
                {
                  label: "Maximum laser thickness",
                  value: `${capabilities.maxLaserThickness} mm`,
                  note: "Fibre laser, any drawing",
                },
                {
                  label: "Minimum hole diameter",
                  value: "= sheet thickness",
                  note: "A 6 mm plate takes a 6 mm hole, not smaller",
                },
                {
                  label: "Maximum sheet size",
                  value: `${capabilities.maxSheetWidth} × ${capabilities.maxSheetLength} mm`,
                  note: "Width × length",
                },
                {
                  label: "Expanded metal thickness",
                  value: `${capabilities.maxExpandedThickness} mm`,
                  note: "Diamond, square, hexagonal",
                },
                {
                  label: "Finest perforation",
                  value: "0.5 mm",
                  note: "Specialist tooling, longer lead time",
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-6 px-6 py-5"
                >
                  <dt>
                    <span className="block text-sm text-white">{row.label}</span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {row.note}
                    </span>
                  </dt>
                  <dd className="tnum shrink-0 text-right text-base font-medium text-spec">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {/* ============ APPLICATIONS ============ */}
      <Section className="border-t border-border bg-surface/30">
        <SectionHeading
          eyebrow="Where it goes"
          title="Sectors we supply from Mumbai"
          lead="The port, the refineries, the pharma belt and the architects — Mumbai's mix is why this unit runs specialty alloys and filtration rather than tonnage."
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
          {applications.map((a) => (
            <li key={a.name} className="bg-surface p-7">
              <h3 className="text-base font-medium text-white">{a.name}</h3>
              <p className="mt-2 text-sm text-secondary">{a.note}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* ============ STORY ============ */}
      <Section className="border-t border-border">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Since 1985"
              title="Three bays, one family, forty years"
            />
            <div className="mt-7 space-y-5 text-base leading-relaxed text-secondary">
              <p>
                The group began in Delhi in {site.groupEstablished} as a wire
                mesh business. The Bhayandar plant followed in {site.established},
                set up by Inder and Shyam Jangid — and it is still the family
                running it.
              </p>
              <p>
                The plant has grown sideways rather than moved: L-8, then L-9,
                then L-11 of Swastik Industrial Estate. Three bays on the same
                road, which is why a drawing that arrives in the morning is
                often on a press by the afternoon.
              </p>
              <p className="text-white">
                Privately owned, no debt, with stock of raw material held
                in-house. That is what lets us take the one-off job the tonnage
                plants turn down.
              </p>
            </div>
            <ButtonLink href="/about" variant="secondary" className="mt-9">
              The full story
              <ArrowRight />
            </ButtonLink>
          </div>

          <div className="lg:col-span-6">
            <ol className="relative space-y-8 border-l border-border pl-8">
              {[
                { year: "1970", text: "Founded in Delhi — wire mesh." },
                { year: "1980", text: "Perforated sheets and expanded metal added." },
                { year: "1985", text: "Bhayandar plant established, Mumbai." },
                { year: "2013", text: "Conversion to CNC across the group." },
                { year: "2015", text: "Fibre laser and welded mesh." },
                { year: "Today", text: "Facade, filtration and specialty alloys from three bays." },
              ].map((item) => (
                <li key={item.year} className="relative">
                  <span
                    className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-brand"
                    aria-hidden="true"
                  />
                  <p className="tnum text-sm font-medium text-spec">
                    {item.year}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-secondary">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* ============ CTA ============ */}
      <Section className="border-t border-border bg-surface/30">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface px-7 py-14 md:px-14 md:py-20">
          <div className="perf-bg absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Send us a drawing.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
              DXF, PDF or a photograph of a sketch. We will come back with
              feasibility, material options and a price — usually the same day.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/quote">
                Request a quote
                <ArrowRight />
              </ButtonLink>
              <ButtonLink href={whatsappUrl()} external variant="secondary">
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp us
              </ButtonLink>
            </div>
            <p className="tnum mt-8 text-[11px] tracking-wide text-muted">
              {credentials.iso} · GST {credentials.gst} · IEC {credentials.iec}
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
