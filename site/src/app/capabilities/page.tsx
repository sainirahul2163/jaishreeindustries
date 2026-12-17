import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faqs } from "@/components/Faqs";
import { HolePatternGallery } from "@/components/HolePatterns";
import { SpecTable } from "@/components/SpecTable";
import {
  ArrowRight,
  ButtonLink,
  Section,
  SectionHeading,
  WhatsAppIcon,
} from "@/components/ui";
import { whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Perforation Capabilities, Limits & Tolerances",
  description:
    "What Jai Shree Industries can and cannot make: perforation to 14 mm, 2200 × 4000 mm sheet, hole ≥ thickness. Processes, finishing and quality control.",
  alternates: { canonical: "/capabilities" },
};

const limits = [
  { label: "Maximum punching thickness", value: "14 mm", note: "Thicker than this and the part has to be split" },
  { label: "Maximum laser thickness", value: "14 mm", note: "Same plate — but no minimum hole, so it cuts what the punch cannot" },
  { label: "Minimum hole diameter", value: "= sheet thickness", note: "A 6 mm plate takes a 6 mm hole, not smaller" },
  { label: "Finest perforation", value: "0.5 mm", note: "On correspondingly thin sheet; specialist tooling" },
  { label: "Maximum sheet size", value: "2200 × 4000 mm", note: "Width × length" },
  { label: "Expanded metal thickness", value: "6 mm", note: "Diamond, square, hexagonal, grating, half round" },
  { label: "Expanded standard widths", value: "900 / 1250 / 1500 mm", note: "Custom lengths and coil form available" },
];

const processes = [
  {
    name: "CNC perforation",
    note: "Programmed hole patterns across the sheet. The main process for facade, screen and filter work.",
  },
  {
    name: "CNC turret punching",
    note: "Any hole shape from the tool library — round, square, hex, slot, oblong, capsule, dimple.",
  },
  {
    name: "Fibre laser cutting",
    note: "Cuts to any drawing up to 14 mm. Often combined with turret punching to save cost on mixed work.",
  },
  {
    name: "Coil-to-coil perforation",
    note: "Continuous perforation of coil, rewound as coil or cut to pieces.",
  },
  {
    name: "Expanded metal",
    note: "Slit and stretched rather than punched, so no scrap is generated.",
  },
  {
    name: "Shearing & bending",
    note: "In-house, so panels arrive cut and formed rather than flat.",
  },
  {
    name: "Precision levelling",
    note: "Bow and warpage control. A specialisation of this plant — high open-area sheets bow during perforation.",
  },
  {
    name: "Die & tool development",
    note: "R&D team develops tooling for jobs that have none. Slower and costlier, but it is why one-offs are possible.",
  },
];

const faqs = [
  {
    q: "Why must the hole be at least as large as the sheet thickness?",
    a: "Because the punch has to survive. A punch narrower than the material it is driven through takes a bending load it was not designed for and snaps. The rule is industry-standard for cold punching, and it is the single most common reason a drawing has to be revised.",
  },
  {
    q: "What happens when my design exceeds 14 mm?",
    a: "Fourteen millimetres is the limit on both the press and the fibre laser, so beyond it the part cannot come out of one sheet. We will usually propose splitting it and joining, or a different construction altogether — and we will say so at quotation rather than on delivery.",
  },
  {
    q: "Why does a high open area cause bow?",
    a: "Perforation puts the sheet into tension unevenly. The more metal you remove, the less there is to resist that, so the sheet curls. Above roughly 60% open area it is common. We level in-house, which is why we can take work others turn down — but mention it on the enquiry so we schedule the levelling.",
  },
  {
    q: "Can you work to a drawing tolerance?",
    a: "Tell us the tolerance the drawing calls for and we will confirm whether we can hold it before quoting. CNC perforation holds position well across a run; what varies is edge condition and flatness, which is where the levelling matters.",
  },
];

export default function CapabilitiesPage() {
  return (
    <>
      <Breadcrumbs schemaOnly trail={[{ label: "Sizes & limits" }]} />
      <section className="relative border-b border-border">
        <div className="perf-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <p className="eyebrow mb-4">Capabilities</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            What we can and cannot do
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
            Most suppliers publish only what flatters them. These are the numbers
            our tooling actually holds — the same ones our pattern designer
            checks your drawing against before you send it.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The limits"
              title="Hard numbers"
              lead="Three of these catch most drawings: the perforation ceiling, the hole-to-thickness rule, and the sheet size."
            />
            <ButtonLink href="/tools/pattern-designer" variant="secondary" className="mt-8">
              Check your pattern
              <ArrowRight />
            </ButtonLink>
          </div>
          <div className="lg:col-span-7">
            {/* The minimum-web row and its "indicative until confirmed"
                caveat both came out in December 2026: the figure was never
                confirmed against this plant's own tooling, and a hedged number
                under a heading that says "the numbers our tooling actually
                holds" undermines every other number on the page. The Pattern
                Designer still enforces the 0.7 × thickness rule and explains
                it where it bites, which is the honest place for it. */}
            <SpecTable rows={limits} />
          </div>
        </div>
      </Section>

      <Section className="border-t border-border bg-surface/30">
        <SectionHeading
          eyebrow="Processes"
          title="How the work actually gets done"
          lead="Perforation is one step. Most jobs also need cutting, forming and levelling — all of which happen in the same three bays, which is why lead times stay short."
        />
        <ul className="mt-11 grid gap-px overflow-hidden rounded-xl border border-border bg-[var(--border)] sm:grid-cols-2">
          {processes.map((proc) => (
            <li key={proc.name} className="bg-surface p-6">
              <h3 className="text-base font-medium text-white">{proc.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {proc.note}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="border-t border-border">
        <SectionHeading
          eyebrow="Hole patterns"
          title="The standard pattern library"
          lead="Every one of these can be adjusted for hole size, pitch and open area. Anything outside the library is a tooling question — send the drawing and we will answer it."
        />
        <div className="mt-11">
          <HolePatternGallery />
        </div>
      </Section>

      <Section className="border-t border-border bg-surface/30">
        <div className="max-w-3xl">
          <Faqs faqs={faqs} title="Questions about the limits" />
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/quote">
            Send a drawing
            <ArrowRight />
          </ButtonLink>
          <ButtonLink href={whatsappUrl()} external variant="secondary">
            <WhatsAppIcon className="h-4 w-4" />
            Ask us directly
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
