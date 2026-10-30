import type { Metadata } from "next";
import Link from "next/link";
import { Faqs } from "@/components/Faqs";
import { PatternDesigner } from "@/components/tools/PatternDesigner";
import { Section } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Perforated sheet pattern designer & open area calculator",
  description:
    "Design a perforation pattern and see it drawn at true proportion. Computes open area, ligament, hole count and weight, and checks the design against real tooling limits.",
  alternates: { canonical: "/tools/pattern-designer" },
};

const faqs = [
  {
    q: "How is open area calculated?",
    a: "Hole area divided by the area of the repeating cell that contains one hole. For round holes on a 60° staggered pitch that reduces to the familiar d² × 90.69 / T², which is the formula printed in our catalogue. Square, hexagonal and slot patterns use the same method with their own hole and cell geometry.",
  },
  {
    q: "What is the ligament, and why does it matter?",
    a: "The ligament is the web of metal left between two adjacent holes. It is what the punch has to leave behind, and it is the usual reason a pattern cannot be made. Below roughly 0.7 times the sheet thickness the tooling breaks. The designer flags this before you send the drawing.",
  },
  {
    q: "Why does it reject a small hole in thick plate?",
    a: "A punch narrower than the material it is driven through takes a bending load it was not designed for, and snaps. The rule is that hole diameter must be at least the sheet thickness — so a 6 mm plate takes a 6 mm hole, not a 3 mm one. For smaller holes in thick material the answer is laser cutting.",
  },
  {
    q: "Is the weight figure accurate enough to quote from?",
    a: "It is accurate for the geometry: gross weight from sheet size, thickness and material density, minus the metal removed inside the perforated zone, with unperforated margins excluded. Use it for planning and freight. A firm price still depends on material rate, finish and quantity.",
  },
  {
    q: "Can I share a design with a colleague?",
    a: "Yes — the whole design is encoded in the page address, so copy the link and it opens with the same pattern. 'Copy spec & link' puts both the figures and the link on your clipboard.",
  },
];

export default function PatternDesignerPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-7xl px-5 py-12 md:px-8 md:py-14 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-secondary">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/tools"
                  className="transition-colors hover:text-secondary"
                >
                  Tools
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-secondary">Pattern designer</li>
            </ol>
          </nav>
          <h1 className="max-w-3xl text-3xl font-semibold leading-[1.1] tracking-tight text-white md:text-4xl">
            Perforation pattern designer
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-secondary">
            Set the pattern and watch the sheet redraw at true proportion. Open
            area, ligament, hole count and weight are computed live — and
            checked against our actual tooling before you send anything.
          </p>
        </div>
      </section>

      <Section className="!py-10 md:!py-12">
        <PatternDesigner />
      </Section>

      <Section className="border-t border-border bg-surface/30">
        <div className="max-w-3xl">
          <Faqs faqs={faqs} title="How the designer works" />
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Perforation Pattern Designer",
            applicationCategory: "EngineeringApplication",
            operatingSystem: "Any",
            url: `${site.url}/tools/pattern-designer`,
            publisher: { "@type": "Organization", name: site.name },
            offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          }),
        }}
      />
    </>
  );
}
