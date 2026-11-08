import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import { Section, SectionHeading, Spec } from "@/components/ui";
import { credentials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a Perforated Sheet or Demister Quote",
  description:
    "Send your perforated sheet, jali or demister pad specification to Jai Shree Industries, Bhayandar, Mumbai. Reply usually the same day, by WhatsApp or email.",
  alternates: { canonical: "/quote" },
};

export default function QuotePage() {
  return (
    <Section>
      <Breadcrumbs schemaOnly trail={[{ label: "Request a quote" }]} />
      <SectionHeading
        eyebrow="Request a quote"
        title="Tell us what you need made"
        as="h1"
        lead="A specification gets a price. A rough idea gets a conversation — both are welcome. We reply the same working day."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <QuoteForm />
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-xl border border-border bg-surface p-7">
            <h2 className="text-sm font-medium text-white">
              What happens next
            </h2>
            <ol className="mt-5 space-y-5">
              {[
                ["01", "We read the spec", "Feasibility checked against tooling."],
                ["02", "We come back", "Material options, price, lead time."],
                ["03", "You approve", "Drawing confirmed before we cut."],
                ["04", "We make and despatch", "Export documentation if needed."],
              ].map(([n, title, note]) => (
                <li key={n} className="flex gap-4">
                  <span className="tnum text-xs text-spec-dim">{n}</span>
                  <span>
                    <span className="block text-sm text-white">{title}</span>
                    <span className="mt-0.5 block text-xs text-secondary">
                      {note}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-border pt-6">
              <Spec value="Same" label="Day response" />
              <Spec value="40" unit="yrs" label="In Bhayandar" />
            </div>

            <p className="tnum mt-6 text-[11px] leading-relaxed text-muted">
              {credentials.iso}
              <br />
              GST {credentials.gst}
              <br />
              IEC {credentials.iec}
            </p>
          </div>
        </aside>
      </div>
    </Section>
  );
}
