import Link from "next/link";
import { HomeHero } from "@/components/landing/HomeHero";
import { Marquee } from "@/components/landing/Marquee";
import { CountUp, Reveal } from "@/components/landing/Reveal";
import {
  Arrow,
  BigStat,
  DisplayHeading,
  Eyebrow,
  PillLink,
} from "@/components/landing/parts";
import { PatternTeaser } from "@/components/PatternTeaser";
import { WhatsAppIcon } from "@/components/ui";
import { applications } from "@/lib/applications";
import { productDetails, productSlugs } from "@/lib/products";
import {
  capabilities,
  contact,
  credentials,
  mapsUrl,
  productLines,
  QUOTE_MESSAGE,
  site,
  units,
  whatsappUrl,
} from "@/lib/site";

const marqueeProducts = [
  "Facade & Jali",
  "Demister Pads",
  "Specialty Alloys",
  "Custom to Drawing",
  "Ceiling Mesh",
  "Filter Screens",
];

const marqueeAttributes = [
  "Bhayandar",
  "Since 1985",
  "ISO 9001:2015",
  "Monel & 316L",
  "Export Ready",
  "Built to Drawing",
];

const timeline = [
  { year: "1970", text: "Founded in Delhi — wire mesh" },
  { year: "1980", text: "Perforated sheets and expanded metal" },
  { year: "1985", text: "Bhayandar plant established" },
  { year: "2013", text: "Conversion to CNC" },
  { year: "2015", text: "Fibre laser and welded mesh" },
  { year: "Today", text: "Facade, filtration and specialty alloys" },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* ---------------- Marquees ---------------- */}
      <section className="border-b border-border bg-surface/20 py-4">
        <Marquee items={marqueeProducts} duration={48} />
        <Marquee items={marqueeAttributes} reverse duration={62} />
      </section>

      {/* ---------------- Product lines ---------------- */}
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-32 lg:px-12">
          <Reveal>
            <Eyebrow>What we make</Eyebrow>
            <DisplayHeading top="Four ways we" bottom="shape metal" />
            <p className="mt-7 max-w-xl text-base leading-relaxed text-secondary">
              Pune makes it by the tonne. Mumbai makes it to the drawing —
              project quantities, specialty alloys, and patterns specified by
              open area rather than part number.
            </p>
          </Reveal>

          <ul className="mt-16 grid gap-5 md:grid-cols-2">
            {productSlugs.map((slug, i) => {
              const p = productDetails[slug];
              const line = productLines.find((l) => l.slug === slug);
              return (
                <Reveal as="li" key={slug} delay={i * 70}>
                  <Link
                    href={`/products/${slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-8 transition-colors duration-300 hover:border-brand/50 md:p-10"
                  >
                    <span
                      className="display text-[2.75rem] leading-none text-surface-3 transition-colors duration-300 group-hover:text-brand/30"
                      aria-hidden="true"
                    >
                      0{i + 1}
                    </span>
                    <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                      {p.name}
                    </h3>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-secondary">
                      {p.lead}
                    </p>
                    <ul className="mt-7 flex flex-wrap gap-2">
                      {p.items.slice(0, 3).map((it) => (
                        <li
                          key={it.name}
                          className="rounded-full border border-border bg-surface-2 px-3 py-1.5 text-[11px] text-secondary"
                        >
                          {it.name}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex items-end justify-between border-t border-border pt-6">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-brand">
                        Explore
                        <Arrow />
                      </span>
                      {line && (
                        <span className="text-right">
                          <span className="tnum block text-base font-medium text-spec">
                            {line.signature.value}
                          </span>
                          <span className="block text-[11px] uppercase tracking-wider text-muted">
                            {line.signature.label}
                          </span>
                        </span>
                      )}
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------------- Live pattern designer ---------------- */}
      <section
        id="designer"
        className="relative overflow-hidden border-b border-border"
      >
        <div className="dot-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-32 lg:px-12">
          <Reveal>
            <Eyebrow>Pattern designer</Eyebrow>
            <DisplayHeading
              top="Specify it here."
              bottom="We'll tell you if we can make it."
              tone="brand"
            />
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-secondary">
              Move the sliders and watch the sheet redraw at true proportion.
              Open area, ligament and weight compute live — and are checked
              against our actual tooling before you send anything.
            </p>
          </Reveal>

          <Reveal delay={100} className="mt-14">
            <PatternTeaser />
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <PillLink href="/tools/pattern-designer" variant="outline">
                Open the full designer
                <Arrow />
              </PillLink>
              <p className="text-xs leading-relaxed text-muted">
                Adds square, hex and slot holes, straight pitch, sheet sizing,
                hole count and a shareable spec sheet.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Capability ---------------- */}
      <section className="border-b border-border bg-surface/20">
        <div className="mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-32 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Eyebrow>The limits</Eyebrow>
              <DisplayHeading top="Engineered" bottom="to the edge" tone="brand" />
              <p className="mt-7 text-base leading-relaxed text-secondary">
                Most suppliers publish only what flatters them. These are the
                numbers our tooling actually holds — the same ones the pattern
                designer checks your drawing against.
              </p>
              <div className="mt-10">
                <PillLink href="/capabilities" variant="outline">
                  Full capability sheet
                  <Arrow />
                </PillLink>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              {[
                {
                  label: "Max perforation",
                  value: <CountUp to={capabilities.maxPunchThickness} suffix="mm" />,
                  note: "Above this we move to the fibre laser.",
                },
                {
                  label: "Max laser cutting",
                  value: <CountUp to={capabilities.maxLaserThickness} suffix="mm" />,
                  note: "Any drawing, any of our metals.",
                },
                {
                  label: "Minimum hole",
                  value: "= thickness",
                  note: "A 6 mm plate takes a 6 mm hole, not smaller. It is the rule that catches most drawings.",
                },
                {
                  label: "Max sheet size",
                  value: `${capabilities.maxSheetWidth} × ${capabilities.maxSheetLength}`,
                  note: "Millimetres, width by length.",
                },
              ].map((s, i) => (
                <Reveal key={s.label} delay={i * 70}>
                  <BigStat label={s.label} value={s.value} note={s.note} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Tools ---------------- */}
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-32 lg:px-12">
          <Reveal className="text-center">
            <Eyebrow align="center">Specify it yourself</Eyebrow>
            <DisplayHeading
              top="Tools no one else"
              bottom="in this trade has"
              align="center"
            />
          </Reveal>

          <div className="mt-16 grid gap-5 lg:grid-cols-2">
            {[
              {
                href: "/tools/pattern-designer",
                title: "Pattern designer",
                lead: "Round, square, hex and slot holes with live open area, ligament, hole count and weight — validated against real tooling limits.",
                spec: "Round · Square · Hex · Slot",
                kicker:
                  "Tells you when we cannot make it, then offers the nearest pattern we can.",
              },
              {
                href: "/tools/demister-selector",
                title: "Demister selector",
                lead: "Size a knitted-mesh mist eliminator from vessel diameter, gas velocity and densities using the Souders–Brown relation.",
                spec: "Souders–Brown sizing",
                kicker:
                  "Detects flooding and calculates the vessel diameter that fixes it.",
              },
            ].map((t, i) => (
              <Reveal key={t.href} delay={i * 90}>
                <Link
                  href={t.href}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-8 transition-colors duration-300 hover:border-brand/50 md:p-10"
                >
                  <p className="tnum text-[11px] uppercase tracking-[0.18em] text-spec">
                    {t.spec}
                  </p>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                    {t.title}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-secondary">
                    {t.lead}
                  </p>
                  <p className="mt-6 border-l-2 border-brand/40 pl-4 text-sm leading-relaxed text-white">
                    {t.kicker}
                  </p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-brand">
                    Open the tool
                    <Arrow />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Industries ---------------- */}
      <section className="border-b border-border bg-surface/20">
        <div className="mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-32 lg:px-12">
          <Reveal>
            <Eyebrow>Industries</Eyebrow>
            <DisplayHeading top="Six sectors," bottom="six problems" />
          </Reveal>

          <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            {applications.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 50}>
                <Link
                  href={`/applications/${a.slug}`}
                  className="group flex h-full flex-col bg-surface p-8 transition-colors duration-300 hover:bg-surface-2"
                >
                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    {a.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary">
                    {a.typical[0].item} · {a.typical[1].item}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Learn more
                    <Arrow />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- Story ---------------- */}
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-32 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <Eyebrow>Our story</Eyebrow>
              <DisplayHeading top="Delhi, 1970." bottom="Bhayandar, 1985." />
              <div className="mt-9 space-y-5 text-base leading-relaxed text-secondary">
                <p>
                  The group began in Delhi in {site.groupEstablished} making
                  wire mesh. The Mumbai plant followed in {site.established},
                  set up by Inder and Shyam Jangid — and it is still the family
                  running it.
                </p>
                <p className="text-white">
                  Privately owned, no debt, with stock of raw material held
                  in-house. That is what lets us take the one-off job the
                  tonnage plants turn down.
                </p>
              </div>
              <div className="mt-10">
                <PillLink href="/about" variant="outline">
                  Read the full story
                  <Arrow />
                </PillLink>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={120}>
              <ol className="relative space-y-7 border-l border-border pl-8">
                {timeline.map((t) => (
                  <li key={t.year} className="relative">
                    <span
                      className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-brand"
                      aria-hidden="true"
                    />
                    <p className="tnum text-sm font-medium text-spec">
                      {t.year}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-secondary">
                      {t.text}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Locations ---------------- */}
      <section className="border-b border-border bg-surface/20">
        <div className="mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-32 lg:px-12">
          <Reveal>
            <Eyebrow>Where we are</Eyebrow>
            <DisplayHeading top="Three units." bottom="One city." />
          </Reveal>

          <ul className="mt-16 grid gap-5 lg:grid-cols-3">
            {units.map((u, i) => (
              <Reveal as="li" key={u.name} delay={i * 80}>
                <div
                  className={`flex h-full flex-col rounded-2xl border bg-surface p-8 ${
                    u.primary ? "border-brand/50" : "border-border"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight text-white">
                      {u.name}
                    </h3>
                    {u.primary && (
                      <span className="shrink-0 rounded-full border border-brand/40 bg-brand/10 px-2.5 py-1 text-[11px] uppercase tracking-wider text-brand">
                        Plant
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[11px] uppercase tracking-wider text-muted">
                    {u.role}
                  </p>
                  <address className="mt-6 flex-1 text-sm not-italic leading-relaxed text-secondary">
                    {u.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                    <span className="block">
                      {u.city} — {u.pincode}
                    </span>
                  </address>
                  <a
                    href={mapsUrl(u.mapQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 py-1.5 text-sm text-secondary transition-colors hover:text-brand"
                  >
                    Get directions ↗
                  </a>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="relative overflow-hidden">
        <div className="dot-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(700px circle at 50% 110%, rgba(232,82,26,0.14), transparent 65%)",
          }}
        />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-28 text-center md:px-8 md:py-36 lg:px-12">
          <Reveal>
            <h2 className="display mx-auto max-w-4xl text-[clamp(2.25rem,7vw,5rem)] text-white">
              <span className="block">Send us</span>
              <span className="display-brand block">a drawing</span>
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-secondary md:text-lg">
              DXF, PDF or a photograph of a sketch. We come back with
              feasibility, material options and a price — usually the same day.
            </p>

            <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <PillLink href={whatsappUrl(QUOTE_MESSAGE)} external>
                <WhatsAppIcon className="h-4 w-4" />
                Get a quote
              </PillLink>
              <PillLink href="/quote" variant="outline">
                Use the enquiry form
                <Arrow />
              </PillLink>
              <a
                href={`tel:${contact.phonePrimary}`}
                className="tnum inline-flex items-center py-1.5 text-sm text-secondary transition-colors hover:text-white"
              >
                {contact.phonePrimaryDisplay}
              </a>
            </div>

            <p className="tnum mt-14 text-[11px] uppercase tracking-[0.2em] text-muted">
              Same-day response
              <span className="mx-3 text-brand/60">◆</span>
              {credentials.iso}
              <span className="mx-3 text-brand/60">◆</span>
              Export ready
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
