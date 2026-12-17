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
import {
  capabilities,
  contact,
  credentials,
  QUOTE_MESSAGE,
  site,
  whatsappUrl,
} from "@/lib/site";

const marqueeProducts = [
  "Perforated Sheet",
  "Expanded Jali",
  "Facade Panels",
  "Ceiling Mesh",
  "Filter Screens",
  "Laser Cutting",
  "Custom to Drawing",
];

/** The top seller, coloured in the first band. */
const TOP_SELLER = "Perforated Sheet";

const marqueeAttributes = [
  "Since 1985",
  "ISO 9001:2015",
  "SS 304 & 316L",
  "Built to Drawing",
  "Same-Day Quote",
];

/**
 * The three cards under "Three ways we shape metal", in the client's own
 * words (change request, December 2026).
 *
 * These used to be generated one-per-family from productFamilies. That tied
 * the home page to how the catalogue happens to be grouped: it gave filtration
 * a card of its own, and gave expanded metal none, even though expanded metal
 * is the second thing the plant sells. Written out here instead, so the shop
 * window can say what sells without reshaping the catalogue behind it.
 */
const homeLines: {
  slug: string;
  name: string;
  lead: string;
  chips: string[];
  stat?: { label: string; value: string };
}[] = [
  {
    slug: "ss-perforated-sheet",
    name: "Perforated sheet",
    lead: "SS, MS, GI and aluminium sheet perforated to your hole size, pitch and sheet size, with the mill test certificate when you need it.",
    chips: [
      "SS perforated sheet",
      "MS perforated sheet",
      "GI & aluminium sheet",
      "Facade panels",
    ],
    stat: { label: "Minimum hole", value: "0.5 mm" },
  },
  {
    slug: "expanded-metal-jali",
    name: "Expanded metal",
    lead: "Expanded metal sheet and jali for facades, ceilings, guards and screens, cut to the size you send.",
    chips: ["Expanded jali", "Expanded mesh", "Ceiling mesh"],
  },
  {
    slug: "custom-perforated-sheet",
    name: "Custom to drawing",
    lead: "Send a drawing or a sample. We will tell you whether it can be made as drawn, what we would change, and what it will cost, before you commit to anything.",
    chips: ["Made to drawing", "Made to sample", "Rolled cylinders & cones"],
    stat: { label: "Max sheet", value: "2200 × 4000 mm" },
  },
];

/**
 * A sector card's thumbnail: a real sheet in a pattern that sector actually
 * buys, not decoration picked for looks.
 *
 * Facades take the standard 60° round; screening plates and strainer baskets
 * are square-punched; pharma sieves are fine 45° round; huller screens run
 * round holes in straight rows; intake and dewatering screens run slots; ceilings and screens are where the ornamental sheet goes.
 * A buyer who knows the trade should recognise their own sheet here.
 */
const SECTOR_PATTERN: Record<string, string> = {
  "architecture-facades": "round60",
  "industrial-engineering": "straightSquare",
  pharmaceutical: "round45",
  "food-processing": "straightRound",
  "water-treatment": "sideSlot",
  "interiors-ceilings": "ornamental",
};

const timeline = [
  { year: "1970", text: "Founded in Delhi — wire mesh" },
  { year: "1980", text: "Perforated sheets and expanded metal" },
  { year: "1985", text: "Bhayandar plant established" },
  { year: "2013", text: "Conversion to CNC" },
  { year: "2015", text: "Fibre laser and welded mesh" },
  { year: "Today", text: "Perforated sheet, expanded metal and custom laser work" },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* ---------------- Marquees ---------------- */}
      <section className="border-b border-border bg-surface/20 py-4">
        <Marquee items={marqueeProducts} highlight={TOP_SELLER} duration={48} />
        <Marquee items={marqueeAttributes} reverse duration={62} />
      </section>

      {/* ---------------- Product lines ---------------- */}
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-32 lg:px-12">
          <Reveal>
            <Eyebrow>What we make</Eyebrow>
            <DisplayHeading top="Three ways we" bottom="shape metal" />
            <p className="mt-7 max-w-xl text-base leading-relaxed text-secondary">
              Perforated, expanded or cut to your drawing. SS, MS, GI,
              aluminium and Monel, made in our own plant in Bhayandar.
            </p>
          </Reveal>

          <ul className="mt-16 grid gap-5 md:grid-cols-3">
            {homeLines.map((line, i) => {
              const slug = line.slug;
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
                      {line.name}
                    </h3>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-secondary">
                      {line.lead}
                    </p>
                    <ul className="mt-7 flex flex-wrap gap-2">
                      {line.chips.map((chip) => (
                        <li
                          key={chip}
                          className="rounded-full border border-border bg-surface-2 px-3 py-1.5 text-[11px] text-secondary"
                        >
                          {chip}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex items-end justify-between border-t border-border pt-6">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-brand">
                        Explore
                        <Arrow />
                      </span>
                      {line.stat && (
                        <span className="text-right">
                          <span className="tnum block text-base font-medium text-spec">
                            {line.stat.value}
                          </span>
                          <span className="block text-[11px] uppercase tracking-wider text-muted">
                            {line.stat.label}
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
                  note: "Punched. Thicker than this and the part has to be split.",
                },
                {
                  label: "Max laser cutting",
                  value: <CountUp to={capabilities.maxLaserThickness} suffix="mm" />,
                  note: "Same plate, no minimum hole — how small holes in thick plate get cut.",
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
              top="A tool no one else"
              bottom="in this trade has"
              align="center"
            />
          </Reveal>

          {/* One card, so it runs full width and centred rather than sitting
              alone in a two-column row looking like something failed to load. */}
          <div className="mx-auto mt-16 grid max-w-3xl gap-5">
            {[
              {
                href: "/tools/pattern-designer",
                title: "Pattern designer",
                lead: "Round, square, hex and slot holes with live open area, ligament, hole count and weight — validated against real tooling limits.",
                spec: "Round · Square · Hex · Slot",
                kicker:
                  "Tells you when we cannot make it, then offers the nearest pattern we can.",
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
                  {SECTOR_PATTERN[a.slug] && (
                    <span className="mb-5 block h-14 w-14 shrink-0 overflow-hidden rounded-md border border-border bg-surface-2">
                      {/* Decorative beside the sector name, so no alt text —
                          a screen reader announcing "standard round
                          perforated sheet" before every heading would be
                          noise, and the link already says where it goes. */}
                      {/* eslint-disable-next-line @next/next/no-img-element --
                          144px WebP, already sized for the 56px box. */}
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
