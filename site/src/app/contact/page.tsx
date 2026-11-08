import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink, Section, SectionHeading, WhatsAppIcon } from "@/components/ui";
import { contact, credentials, mapsUrl, units } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Perforated Sheet Maker in Mumbai",
  description:
    "Call or WhatsApp +91 93202 04154. Jai Shree Industries, Swastik Industrial Estate, Bhayandar East, Mumbai 401105 — with directions to all three units.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs schemaOnly trail={[{ label: "Contact" }]} />
      <Section className="border-b border-border">
        <SectionHeading
          eyebrow="Contact"
          title="Three units across Mumbai"
        as="h1"
          lead="The plant is in Bhayandar. The trade counter is at Masjid Bunder. Palghar handles the northern belt."
        />

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`https://wa.me/${contact.whatsapp}`} external>
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp {contact.phonePrimaryDisplay}
          </ButtonLink>
          <ButtonLink
            href={`tel:${contact.phonePrimary}`}
            variant="secondary"
            external
          >
            Call {contact.phonePrimaryDisplay}
          </ButtonLink>
        </div>
      </Section>

      <Section>
        <div className="grid gap-5 lg:grid-cols-3">
          {units.map((unit) => (
            <div
              key={unit.name}
              className={`flex flex-col rounded-xl border bg-surface p-7 ${
                unit.primary ? "border-brand/50" : "border-border"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold tracking-tight text-white">
                  {unit.name}
                </h2>
                {unit.primary && (
                  <span className="shrink-0 rounded-full border border-brand/40 bg-brand/10 px-2.5 py-1 text-[11px] uppercase tracking-wider text-brand">
                    Plant
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs uppercase tracking-wider text-muted">
                {unit.role}
              </p>

              <address className="mt-5 flex-1 text-sm not-italic leading-relaxed text-secondary">
                {unit.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                <span className="block">
                  {unit.city} — {unit.pincode}
                </span>
              </address>

              {unit.gst && (
                <p className="tnum mt-5 text-[11px] text-muted">
                  GST {unit.gst}
                </p>
              )}

              <a
                href={mapsUrl(unit.mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 py-1.5 text-sm text-secondary transition-colors hover:text-brand"
              >
                Get directions ↗
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-5 rounded-xl border border-border bg-surface p-7 sm:grid-cols-3 md:p-8">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">Phone</p>
            <a
              href={`tel:${contact.phonePrimary}`}
              className="tnum mt-1 block py-1.5 text-sm text-white transition-colors hover:text-brand"
            >
              {contact.phonePrimaryDisplay}
            </a>
            <a
              href={`tel:${contact.phoneSecondary}`}
              className="tnum block py-1.5 text-sm text-secondary transition-colors hover:text-brand"
            >
              {contact.phoneSecondaryDisplay}
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">Email</p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-1 block py-1.5 text-sm text-white transition-colors hover:text-brand"
            >
              {contact.email}
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">Hours</p>
            <p className="mt-2 text-sm text-white">Mon–Sat, 9:30–19:00</p>
            <p className="tnum mt-1 text-[11px] text-muted">
              {credentials.iso}
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
