import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faqs } from "@/components/Faqs";
import {
  ArrowRight,
  ButtonLink,
  Section,
  SectionHeading,
} from "@/components/ui";
import { finishes, materials } from "@/lib/materials";

export const metadata: Metadata = {
  title: "Perforated Metal Materials — SS, MS, Al, Monel",
  description:
    "Which metal to perforate: SS 304 and 316L, mild steel, GI, aluminium, copper, brass, Monel and titanium — densities, corrosion ratings and finishes.",
  alternates: { canonical: "/materials" },
};

const groupLabels: Record<string, string> = {
  stainless: "Stainless steel",
  carbon: "Carbon steel",
  "non-ferrous": "Non-ferrous",
  specialty: "Specialty alloys",
};

const corrosionColour: Record<string, string> = {
  Excellent: "text-spec",
  "Very good": "text-spec",
  Good: "text-secondary",
  Fair: "text-warn",
  "Needs coating": "text-warn",
};

const faqs = [
  {
    q: "Which stainless grade should I specify?",
    a: "304 unless there are chlorides. 316 or 316L adds molybdenum, which resists the pitting that destroys 304 in salt air, seawater and amine service. In coastal Mumbai, exterior stainless is usually worth specifying as 316.",
  },
  {
    q: "Why is aluminium used for facades rather than steel?",
    a: "Weight. At 2,700 kg/m³ aluminium is roughly a third the density of steel, so the supporting structure can be lighter and cheaper. It also anodises, giving a finish integral to the metal rather than painted on top.",
  },
  {
    q: "How do I convert open area into sheet weight?",
    a: "Take the solid weight — thickness in metres × density × area — then multiply by (1 − open area). A 2 mm SS 304 sheet at 35% open area weighs 0.002 × 7930 × 0.65 ≈ 10.3 kg/m². Our pattern designer does this live.",
  },
  {
    q: "Is the finish applied before or after perforation?",
    a: "After, in almost every case. Perforating a coated sheet leaves bare cut edges, which is exactly where corrosion starts. Powder coating, galvanising and anodising are all applied once the holes are in.",
  },
];

export default function MaterialsPage() {
  const groups = ["stainless", "carbon", "non-ferrous", "specialty"] as const;

  return (
    <>
      <Breadcrumbs schemaOnly trail={[{ label: "Materials" }]} />
      <section className="relative border-b border-border">
        <div className="perf-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <p className="eyebrow mb-4">Materials</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            Alloys, densities and finishes
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
            Material choice usually decides the price of a perforated sheet more
            than the pattern does. This is what we run, what each is for, and
            when the cheaper grade is a false economy.
          </p>
          {/* The four we hold in stock, and the size they come in. Asked for
              by the client: it is the first question on most enquiries and it
              was buried in a reference article rather than said here. */}
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
            Stocked as standard:{" "}
            <span className="text-white">MS, GI, SS 304 / 316 and aluminium</span>,
            in <span className="tnum text-white">1250 × 2500 mm</span> sheets.
            Copper, brass, Monel and titanium are bought in to order, and we
            perforate up to <span className="tnum text-white">2200 × 4000 mm</span>.
          </p>
        </div>
      </section>

      <Section>
        {groups.map((g) => {
          const list = materials.filter((m) => m.group === g);
          return (
            <div key={g} className="mb-14 last:mb-0">
              <h2 className="text-xs uppercase tracking-[0.14em] text-muted">
                {groupLabels[g]}
              </h2>
              <ul className="mt-5 grid gap-4 md:grid-cols-2">
                {list.map((m) => (
                  <li
                    key={m.short}
                    className="rounded-xl border border-border bg-surface p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-base font-medium text-white">
                          {m.name}
                        </h3>
                        <p className="mt-1 text-xs text-muted">
                          {m.typicalUse}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="tnum text-base font-medium text-spec">
                          {m.density.toLocaleString("en-IN")}
                        </p>
                        <p className="text-[11px] uppercase tracking-wider text-muted">
                          kg/m³
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-secondary">
                      {m.note}
                    </p>

                    <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4 text-xs">
                      <div className="flex gap-2">
                        <dt className="text-muted">Corrosion</dt>
                        <dd className={corrosionColour[m.corrosion]}>
                          {m.corrosion}
                        </dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="text-muted">Magnetic</dt>
                        <dd className="text-secondary">
                          {m.magnetic ? "Yes" : "No"}
                        </dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </Section>

      <Section className="border-t border-border bg-surface/30">
        <SectionHeading
          eyebrow="Finishes"
          title="Applied after perforation, not before"
          lead="Coating a sheet and then punching it leaves bare cut edges — which is exactly where corrosion starts. Finishing follows perforation in every case but mill finish."
        />
        <ul className="mt-11 grid gap-px overflow-hidden rounded-xl border border-border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
          {finishes.map((f) => (
            <li key={f.name} className="bg-surface p-6">
              <h3 className="text-base font-medium text-white">{f.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {f.note}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="border-t border-border">
        <div className="max-w-3xl">
          <Faqs faqs={faqs} title="Choosing a material" />
        </div>
        <ButtonLink href="/quote" className="mt-12">
          Discuss your requirement
          <ArrowRight />
        </ButtonLink>
      </Section>
    </>
  );
}
