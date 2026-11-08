import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import {
  ArrowRight,
  ButtonLink,
  Section,
  SectionHeading,
} from "@/components/ui";
import { credentials, units } from "@/lib/site";

export const metadata: Metadata = {
  title: "Certifications — ISO 9001:2015, GST & IEC",
  description:
    "Jai Shree Industries holds ISO 9001:2015 certification, GST 27ACLPJ5081F1ZI and import-export code 0304084174. What each means for a buyer.",
  alternates: { canonical: "/certifications" },
};

const credentialCards = [
  {
    label: "Quality management",
    value: credentials.iso,
    what: "An audited quality management system, certified at group level.",
    why: "It means there is a documented process behind the product — traceable procedures, recorded inspection, and corrective action when something goes wrong. For a buyer it is the difference between a supplier who checks and one who hopes.",
  },
  {
    label: "GST registration",
    value: credentials.gst,
    what: "Goods and Services Tax registration for the Bhayandar unit.",
    why: "A registered supplier issues a tax invoice you can claim input credit against. Verify the number on the GST portal before placing a first order with anyone — including us.",
  },
  {
    label: "Import-export code",
    value: credentials.iec,
    what: "IEC issued by the DGFT, held in-house.",
    why: "We can export directly and handle the documentation ourselves rather than routing through an agent. For overseas buyers that usually means fewer intermediaries and a shorter paper trail.",
  },
];

const quality = [
  {
    name: "Material test certificates",
    note: "Supplied for alloy work where specification requires it — Monel, 316L, titanium.",
  },
  {
    name: "Dimensional inspection",
    note: "Hole size, pitch and sheet dimensions checked against the approved drawing.",
  },
  {
    name: "Flatness control",
    note: "Precision levelling after perforation, with bow checked before despatch.",
  },
  {
    name: "Drawing approval",
    note: "The drawing is confirmed with you before cutting, not after.",
  },
];

export default function CertificationsPage() {
  const plant = units.find((u) => u.primary)!;

  return (
    <>
      <Breadcrumbs schemaOnly trail={[{ label: "Certifications" }]} />
      <section className="relative border-b border-border">
        <div className="perf-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <p className="eyebrow mb-4">Certifications</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            Credentials, and what they actually mean
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
            Plenty of suppliers list certification numbers without explaining
            them. These are ours, what each covers, and why it should matter to
            you as a buyer.
          </p>
        </div>
      </section>

      <Section>
        <ul className="grid gap-5 lg:grid-cols-3">
          {credentialCards.map((c) => (
            <li
              key={c.value}
              className="flex flex-col rounded-xl border border-border bg-surface p-7"
            >
              <p className="text-xs uppercase tracking-[0.14em] text-muted">
                {c.label}
              </p>
              <p className="tnum mt-3 text-lg font-medium text-spec">
                {c.value}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white">{c.what}</p>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                {c.why}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-xl border border-border bg-surface-2 p-6">
          <p className="text-sm leading-relaxed text-secondary">
            <span className="text-white">Registered entity.</span>{" "}
            {plant.name}, {plant.address.join(", ")}, {plant.city} —{" "}
            {plant.pincode}. Scanned copies of the ISO certificate and
            registration documents are available on request and will be
            published here shortly.
          </p>
        </div>
      </Section>

      <Section className="border-t border-border bg-surface/30">
        <SectionHeading
          eyebrow="Quality control"
          title="What gets checked, and when"
          lead="Certification describes the system. These are the specific checks a perforated sheet passes through before it leaves Bhayandar."
        />
        <ul className="mt-11 grid gap-px overflow-hidden rounded-xl border border-border bg-[var(--border)] sm:grid-cols-2">
          {quality.map((q) => (
            <li key={q.name} className="bg-surface p-6">
              <h3 className="text-base font-medium text-white">{q.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {q.note}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="border-t border-border">
        <div className="max-w-2xl">
          <SectionHeading
            eyebrow="Documentation"
            title="Tell us what your buyer needs"
            lead="Test certificates, inspection reports, export paperwork — specify it with the enquiry and it is prepared alongside the order rather than chased afterwards."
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
