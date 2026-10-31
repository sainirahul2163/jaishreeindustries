import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { contact, credentials, site, units } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description:
    "Terms for using the Jai Shree Industries website and its engineering tools, including the status of calculated figures, quotations and intellectual property.",
  alternates: { canonical: "/terms" },
};

const plant = units.find((u) => u.primary)!;

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms of use"
      title="Terms of use"
      lead="These cover the website and the two engineering tools on it. Supply of goods is governed by the quotation and order acknowledgement, not by this page."
      updated="31 October 2026"
      sections={[
        {
          heading: "Who these terms are with",
          body: [
            <p key="1">
              {site.name}, {plant.address.join(", ")}, {plant.city} —{" "}
              {plant.pincode}, Maharashtra, India. GST {credentials.gst}, IEC{" "}
              {credentials.iec}. Using this site means accepting these terms.
            </p>,
          ],
        },
        {
          heading: "The calculated figures are indicative",
          body: [
            <p key="1">
              The pattern designer and demister selector are provided as
              engineering aids. They implement published formulas — open area
              from the group catalogue, and the Souders&ndash;Brown relation for
              mist eliminator sizing — and their arithmetic is tested against
              those sources on every build.
            </p>,
            <p key="2">
              <strong className="text-white">
                They are not a substitute for engineering judgement.
              </strong>{" "}
              Manufacturability checks reflect our general tooling limits, not a
              commitment for a particular job. Demister sizing uses empirical K
              factors and an estimated pressure drop, not a vendor curve. Final
              selection must be confirmed against your own process data. Send us
              the conditions and we will review them.
            </p>,
            <p key="3">
              We accept no liability for decisions taken solely on a figure
              produced by these tools without that confirmation.
            </p>,
          ],
        },
        {
          heading: "Quotations and orders",
          body: [
            <p key="1">
              Nothing on this site is an offer to sell. Prices, lead times,
              capacities and availability described here are indicative and may
              change. A binding contract arises only when we issue a written
              quotation and you accept it, or when we acknowledge your order.
            </p>,
            <p key="2">
              Where our written quotation conflicts with anything on this
              website, the quotation governs.
            </p>,
          ],
        },
        {
          heading: "Specifications and drawings you send us",
          body: [
            <p key="1">
              You confirm that you are entitled to share any drawing or
              specification you send us, and that doing so does not infringe
              anyone else&rsquo;s rights. We treat customer drawings as
              confidential and use them only to quote and to manufacture your
              order.
            </p>,
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            <p key="1">
              The text, design, photography, diagrams and tool code on this site
              belong to {site.name} unless stated otherwise. You may read,
              print and share pages for your own business use, and link to any
              page freely. You may not republish substantial parts of the
              content, or copy the tools, without written permission.
            </p>,
            <p key="2">
              Technical reference material is published so engineers can use the
              formulas in their own work. Using a formula is not copying the
              page.
            </p>,
          ],
        },
        {
          heading: "Availability",
          body: [
            <p key="1">
              We aim to keep the site available and accurate, but we do not
              warrant uninterrupted access or freedom from error. The site may
              change or be withdrawn without notice.
            </p>,
          ],
        },
        {
          heading: "External links",
          body: [
            <p key="1">
              This site links to WhatsApp, Google Maps, the wider Jai Shree
              Group site and trade directories. We are not responsible for the
              content or practices of any site we link to, and their terms and
              privacy notices apply once you leave.
            </p>,
          ],
        },
        {
          heading: "Liability",
          body: [
            <p key="1">
              To the extent permitted by law, our liability arising from use of
              this website is excluded. Nothing here limits liability that
              cannot lawfully be limited, including for death or personal injury
              caused by negligence, or for fraud. Liability for goods we supply
              is governed by the terms of the relevant quotation and order.
            </p>,
          ],
        },
        {
          heading: "Governing law",
          body: [
            <p key="1">
              These terms are governed by the laws of India. The courts at
              Mumbai, Maharashtra have exclusive jurisdiction over any dispute
              arising from the use of this website.
            </p>,
          ],
        },
        {
          heading: "Contact",
          body: [
            <p key="1">
              Questions about these terms:{" "}
              <a
                href={`mailto:${contact.email}`}
                className="text-brand underline-offset-4 hover:underline"
              >
                {contact.email}
              </a>{" "}
              or {contact.phonePrimaryDisplay}.
            </p>,
          ],
        },
      ]}
      footnote={
        <>
          <strong className="text-white">A note on scope.</strong> These terms
          are written to describe this website accurately. They are not legal
          advice and have not been reviewed by a lawyer — worth doing before the
          site handles anything contractual. See also our{" "}
          <Link
            href="/privacy"
            className="text-brand underline-offset-4 hover:underline"
          >
            privacy notice
          </Link>
          .
        </>
      }
    />
  );
}
