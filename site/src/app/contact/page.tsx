import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import { ButtonLink, Section, SectionHeading, WhatsAppIcon } from "@/components/ui";
import { contact, credentials, mapsUrl, units } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Perforated Sheet Maker in Mumbai",
  description:
    "Call or WhatsApp +91 93202 04154 and +91 81697 65872. Jai Shree Industries, Swastik Industrial Estate, Goddev Road, Bhayandar East, Mira Bhayandar 401105 — directions and hours.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs schemaOnly trail={[{ label: "Contact" }]} />
      {/* Carries the h1 on the first screen — see Section's `reveal`. */}
      <Section className="border-b border-border" reveal={false}>
        <SectionHeading
          eyebrow="Contact"
          title="The plant at Bhayandar"
          as="h1"
          lead="Everything is made at one address in Bhayandar East. Send a drawing or a specification and you will have an answer the same working day."
        />

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          {/* Both numbers take calls and WhatsApp, so the buttons name the
              action rather than claiming a number is for one or the other. */}
          <ButtonLink href={`https://wa.me/${contact.whatsapp}`} external>
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp us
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

      {/* The contact page used to offer only a phone number and a mailto.
          A mailto is a dead end on a phone with no mail account set up, and
          it leaves nothing in the plant's inbox when it fails. The same form
          the quote page uses sits here instead, tagged so the inbox can tell
          the two apart. */}
      <Section className="border-b border-border">
        <SectionHeading
          eyebrow="Send an enquiry"
          title="Tell us what you need made"
          lead="It reaches the Bhayandar plant directly. Name and phone are enough to start; anything you add about the specification gets you a firmer number first time."
        />
        <div className="mt-10 max-w-3xl">
          <QuoteForm source="Contact page" />
        </div>
      </Section>

      <Section>
        {/* One plant, so the address sits beside the contact details rather
            than in a row of cards. */}
        <div className="grid gap-5 lg:grid-cols-2">
          {units.map((unit) => (
            <div
              key={unit.name}
              className={`flex flex-col rounded-xl border bg-surface p-7 md:p-8 ${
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
                  {unit.city}, {unit.region} — {unit.pincode}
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

          <div className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-7 md:p-8">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted">
                Phone
              </p>
              <a
                href={`tel:${contact.phonePrimary}`}
                className="tnum mt-1 block py-1.5 text-sm text-white transition-colors hover:text-brand"
              >
                {contact.phonePrimaryDisplay}
              </a>
              <a
                href={`tel:${contact.phoneSecondary}`}
                className="tnum block py-1.5 text-sm text-white transition-colors hover:text-brand"
              >
                {contact.phoneSecondaryDisplay}
              </a>
              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                Both numbers take calls and WhatsApp.
              </p>
            </div>

            <div className="border-t border-border pt-5">
              <p className="text-xs uppercase tracking-wider text-muted">
                Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-1 block py-1.5 text-sm text-white transition-colors hover:text-brand"
              >
                {contact.email}
              </a>
              {contact.emailsAlt.map((e) => (
                <a
                  key={e}
                  href={`mailto:${e}`}
                  className="block py-1.5 text-sm text-secondary transition-colors hover:text-brand"
                >
                  {e}
                </a>
              ))}
            </div>

            <div className="mt-auto border-t border-border pt-5">
              <p className="text-xs uppercase tracking-wider text-muted">
                Hours
              </p>
              <p className="mt-2 text-sm text-white">Mon–Sat, 9:30–19:00</p>
              <p className="tnum mt-1 text-[11px] text-muted">
                {credentials.iso} · GST {credentials.gst}
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
