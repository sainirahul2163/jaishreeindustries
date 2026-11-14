import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { contact, credentials, site, units } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What Jai Shree Industries collects, why, how long it is kept, and your rights under India's DPDP Act. No tracking cookies, no advertising networks.",
  alternates: { canonical: "/privacy" },
};

const plant = units.find((u) => u.primary)!;

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="What we collect, and what we don't"
      lead="Short version: we collect nothing automatically that identifies you, we set no tracking cookies, and the only personal information we hold is what you choose to send us in an enquiry."
      updated="15 November 2026"
      sections={[
        {
          heading: "Who we are",
          body: [
            <p key="1">
              {site.name}, {plant.address.join(", ")}, {plant.city} —{" "}
              {plant.pincode}, Maharashtra, India. GST {credentials.gst}. We are
              the data fiduciary for the information described here.
            </p>,
            <p key="2">
              For any question about this notice, write to{" "}
              <a
                href={`mailto:${contact.email}`}
                className="text-brand underline-offset-4 hover:underline"
              >
                {contact.email}
              </a>{" "}
              or call {contact.phonePrimaryDisplay}.
            </p>,
          ],
        },
        {
          heading: "What you send us",
          body: [
            <p key="1">
              If you use the enquiry form, you choose what to tell us — typically
              a name, a phone number, an email address, a company and a
              description of what you want made. Pressing{" "}
              <em>Send enquiry</em> submits that to this site, which emails it
              straight to the plant and keeps no copy: there is no database
              here, and nothing you type is written to one.
            </p>,
            <p key="2">
              The email itself is delivered by Resend, an email service acting
              as our processor, so the contents of your enquiry pass through
              their systems on the way to our inbox. If you use the WhatsApp
              button instead, the message is one <em>you</em> send from your own
              account, so it travels through WhatsApp under their terms rather
              than through this site at all.
            </p>,
            <p key="3">
              We use what you send only to prepare a quotation and to carry out
              any order that follows. We do not sell it, rent it, or share it
              with anyone outside the Jai Shree group except where a courier,
              transporter or export agent needs a delivery address to do their
              job.
            </p>,
          ],
        },
        {
          heading: "What the tools store",
          body: [
            <p key="1">
              The pattern designer and demister selector run entirely in your
              browser. Nothing you type into them is transmitted to us unless
              you press a send button yourself. The specification is written
              into the page address so you can share or bookmark it — which also
              means anyone you send that link to can see it.
            </p>,
            <p key="2">
              The designer remembers one thing locally: whether you chose metric
              or imperial units. That is stored in your own browser, never
              leaves it, and clearing site data removes it.
            </p>,
          ],
        },
        {
          heading: "Measurement",
          body: [
            <p key="1">
              We use Vercel Analytics and Vercel Speed Insights to count page
              views and measure how quickly pages load. These are{" "}
              <strong className="text-white">cookieless</strong>: they set no
              cookie, build no cross-site profile, and do not follow you to
              other websites. We see aggregate figures — which pages are read,
              which countries they are read from, how fast the site is.
            </p>,
            <p key="2">
              We also record when someone sends a specification from a tool, so
              we know whether those tools are useful. Those events carry only
              specification values such as material and thickness. They never
              carry your name, phone number or email.
            </p>,
          ],
        },
        {
          heading: "Cookies",
          body: [
            <p key="1">
              This site sets no cookies of its own and uses no advertising or
              social tracking pixels. That is why you are not being asked to
              accept anything.
            </p>,
          ],
        },
        {
          heading: "How long we keep things",
          body: [
            <p key="1">
              Enquiries and order correspondence are kept for as long as the
              business relationship is live, and afterwards for the period
              Indian tax and company law requires us to retain commercial
              records. Aggregate analytics are retained by Vercel under their
              own policy and contain nothing that identifies you.
            </p>,
          ],
        },
        {
          heading: "Your rights",
          body: [
            <p key="1">
              Under India&rsquo;s Digital Personal Data Protection Act, 2023 you
              may ask us what personal data of yours we hold, ask us to correct
              it, ask us to erase it where we are not required to keep it, and
              withdraw consent you previously gave. Write to{" "}
              <a
                href={`mailto:${contact.email}`}
                className="text-brand underline-offset-4 hover:underline"
              >
                {contact.email}
              </a>{" "}
              and we will respond within a reasonable period.
            </p>,
            <p key="2">
              If you are unhappy with how we have handled a request, you may
              complain to the Data Protection Board of India.
            </p>,
          ],
        },
        {
          heading: "Security",
          body: [
            <p key="1">
              The site is served over HTTPS and holds no database — there is no
              customer record on this website to breach. Enquiry correspondence
              lives in our email and WhatsApp accounts, which are protected by
              the access controls those services provide.
            </p>,
          ],
        },
        {
          heading: "Changes",
          body: [
            <p key="1">
              If this notice changes materially we will update the date at the
              top. Please check it when you next send us an enquiry.
            </p>,
          ],
        },
      ]}
      footnote={
        <>
          <strong className="text-white">A note on scope.</strong> This notice
          describes how this website works and is written to be accurate about
          it. It is not legal advice, and it has not yet been reviewed by a
          lawyer. If your organisation needs a formal DPDP Act assessment or a
          data processing agreement, ask us and we will arrange it. See also our{" "}
          <Link
            href="/terms"
            className="text-brand underline-offset-4 hover:underline"
          >
            terms of use
          </Link>
          .
        </>
      }
    />
  );
}
