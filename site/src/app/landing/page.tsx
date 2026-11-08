import type { Metadata } from "next";
import Link from "next/link";
import { FloatingNav } from "@/components/landing/FloatingNav";
import { Hero } from "@/components/landing/Hero";
import { Marquee } from "@/components/landing/Marquee";
import { CountUp, Reveal } from "@/components/landing/Reveal";
import {
  Arrow,
  BigStat,
  DisplayHeading,
  Eyebrow,
  PillLink,
} from "@/components/landing/parts";
import { WhatsAppIcon } from "@/components/ui";
import { applications } from "@/lib/applications";
import { productDetails, productFamilies } from "@/lib/products";
import {
  capabilities,
  contact,
  credentials,
  mapsUrl,
  QUOTE_MESSAGE,
  site,
  units,
  whatsappUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Architectural Metal & Filtration — Bhayandar, Mumbai",
  description:
    "Perforated aluminium facade, expanded jali, ceiling mesh and demister pads from Bhayandar, Mumbai. Built to your drawing since 1985. ISO 9001:2015.",
  /* A second, long-form treatment of the homepage, kept for review. Its
     content overlaps "/" almost entirely, so it must not compete with it in
     search: noindex, and the canonical points at the real homepage. */
  robots: { index: false, follow: true },
  alternates: { canonical: "/" },
};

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

const process = [
  { n: "01", title: "Send a drawing", note: "DXF, PDF or a photograph of a sketch" },
  { n: "02", title: "We check feasibility", note: "Against real tooling limits, before quoting" },
  { n: "03", title: "Material and price", note: "The grade the service needs, not the cheapest" },
  { n: "04", title: "CNC manufacture", note: "Perforation, forming and levelling in-house" },
  { n: "05", title: "QC and despatch", note: "Test certificates and export papers if needed" },
];

export default function LandingPage() {
  return (
    <>
      <FloatingNav />
      <Hero />

      {/* ---------------- Stats ---------------- */}
      <section className="border-b border-border">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-y-12 px-5 py-16 md:grid-cols-4 md:px-8 md:py-20 lg:px-12">
          {[
            { to: 40, suffix: "+", label: "Years in Bhayandar" },
            { to: 3, suffix: "", label: "Factory bays" },
            { to: 14, suffix: "mm", label: "Max laser cutting" },
            { to: 12, suffix: "mm", label: "Max perforation" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="text-center">
              <p className="display text-[clamp(2.25rem,6vw,3.75rem)] text-white">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-muted">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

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
            {productFamilies.map((line, i) => {
              const slug = line.flagship;
              const p = productDetails[slug];
              return (
                <Reveal as="li" key={slug} delay={i * 70}>
                  <Link
                    href={`/products/${slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-8 transition-colors duration-300 hover:border-brand/50 md:p-10"
                  >
                    <span
                      className="display pointer-events-none text-[2.75rem] leading-none text-surface-3 transition-colors duration-300 group-hover:text-brand/30"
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
                      {(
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

      {/* ---------------- Tools ---------------- */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="dot-grid absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-32 lg:px-12">
          <Reveal className="text-center">
            <Eyebrow align="center">Specify it yourself</Eyebrow>
            <DisplayHeading
              top="Tools no one else"
              bottom="in this trade has"
              tone="brand"
              align="center"
            />
            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-secondary">
              Both run entirely in your browser, work offline, and hand the
              finished specification straight to us — so the enquiry arrives
              already engineered.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-5 lg:grid-cols-2">
            {[
              {
                href: "/tools/pattern-designer",
                title: "Pattern designer",
                lead: "Set hole shape, size and pitch. Watch the sheet redraw at true proportion while open area, ligament, hole count and weight compute live — checked against our real tooling limits.",
                spec: "Round · Square · Hex · Slot",
                kicker: "Tells you when we cannot make it, then offers the nearest pattern we can.",
              },
              {
                href: "/tools/demister-selector",
                title: "Demister selector",
                lead: "Size a knitted-mesh mist eliminator from vessel diameter, gas velocity and densities using the Souders–Brown relation. Returns pad density, thickness, wire and material.",
                spec: "Souders–Brown sizing",
                kicker: "Detects flooding and calculates the vessel diameter that fixes it.",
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
                designer checks your drawing against before you send it.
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

      {/* ---------------- Process ---------------- */}
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-32 lg:px-12">
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
            <DisplayHeading top="Five steps." bottom="One honest answer." />
          </Reveal>

          <ol className="relative mt-16 border-l border-border pl-8 md:pl-12">
            {process.map((p, i) => (
              <Reveal as="li" key={p.n} delay={i * 70} className="relative pb-12 last:pb-0">
                <span
                  className="absolute -left-[41px] top-3 h-2.5 w-2.5 rounded-full border-2 border-background bg-brand md:-left-[57px]"
                  aria-hidden="true"
                />
                <span
                  className="display block text-[3.5rem] leading-none text-surface-3"
                  aria-hidden="true"
                >
                  {p.n}
                </span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {p.note}
                </p>
              </Reveal>
            ))}
          </ol>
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
                  The group began in Delhi in {site.groupEstablished} making wire
                  mesh. The Mumbai plant followed in {site.established}, set up
                  by Inder and Shyam Jangid — and it is still the family running
                  it.
                </p>
                <p>
                  The plant has grown sideways rather than moved: L-8, then L-9,
                  then L-11 of Swastik Industrial Estate. Three bays on one road,
                  which is why a drawing that arrives in the morning is often on
                  a press by the afternoon.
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
              <blockquote className="rounded-2xl border border-border bg-surface p-9 md:p-11">
                <p className="text-xl font-medium leading-relaxed text-white md:text-2xl">
                  “We offer what we promise. And promise only what we can
                  offer.”
                </p>
                <footer className="mt-6 text-sm text-muted">
                  — Jai Shree Group philosophy
                </footer>
              </blockquote>

              <ul className="mt-6 space-y-px overflow-hidden rounded-2xl border border-border bg-[var(--border)]">
                {[
                  "Privately owned, zero debt — quality stays under promoter control",
                  "Raw material held in-house, so delivery dates hold",
                  "R&D team develops special dies and tooling for one-off work",
                  `Export documentation handled in-house — IEC ${credentials.iec}`,
                ].map((item) => (
                  <li
                    key={item}
                    className="flex gap-3.5 bg-surface px-6 py-4 text-sm leading-relaxed text-secondary"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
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
                Request a quote
                <Arrow />
              </PillLink>
              <PillLink href={whatsappUrl()} external variant="outline">
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp us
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
