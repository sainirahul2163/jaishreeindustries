import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArrowRight, ButtonLink, Section, WhatsAppIcon } from "@/components/ui";
import { Reveal } from "@/components/landing/Reveal";
import { productsByFamily } from "@/lib/products";
import { capabilities, site, whatsappUrl } from "@/lib/site";
import { jsonLdScript } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Perforated Sheet, Expanded Jali & Custom Screens",
  description:
    "Perforated sheet in SS, MS, GI, aluminium and Monel; facade panels and expanded jali; filter screens, strainers and mill screens. Made in Bhayandar, Mumbai.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <section className="relative border-b border-border">
        <div className="perf-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <Breadcrumbs trail={[{ label: "Products" }]} />
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            Perforated sheet, expanded metal &amp; custom work to drawing
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
            Everything we make, grouped four ways. Perforated sheet in every
            metal we work, facade and ceiling panels specified by open area,
            filter screens and strainers for process plant, and mill screens
            copied from the worn part. Perforated to {capabilities.maxPunchThickness} mm, up
            to {capabilities.maxSheetWidth} × {capabilities.maxSheetLength} mm.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/quote">
              Request a quote
              <ArrowRight />
            </ButtonLink>
            <ButtonLink
              href={whatsappUrl()}
              external
              variant="secondary"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp us
            </ButtonLink>
          </div>
        </div>
      </section>

      {productsByFamily.map(({ family, products }, fi) => (
        <Section
          key={family.slug}
          className={fi > 0 ? "border-t border-border" : undefined}
          /* The family heading and its cards reveal in sequence below. */
          reveal={false}
        >
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                {family.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-secondary">
                {family.blurb}
              </p>
              <p className="mt-3 text-xs uppercase tracking-wider text-muted">
                For: {family.buyer}
              </p>
            </div>
            {/* Not every family is summed up by one number — filtration no
                longer is, since the figure that sat here belonged to demister
                pads. Rendered only when there is one. */}
            {family.signature && (
              <p className="text-right">
                <span className="tnum block text-xl font-medium text-spec">
                  {family.signature.value}
                </span>
                <span className="block text-[11px] uppercase tracking-wider text-muted">
                  {family.signature.label}
                </span>
              </p>
            )}
          </Reveal>

          {/* Four cards in a three-column row leave one stranded on a second
              row, which reads as a loading failure. A group of exactly four
              goes 2×2 instead; anything else keeps three across. */}
          <ul
            className={`mt-10 grid gap-5 md:grid-cols-2 ${
              products.length === 4 ? "" : "lg:grid-cols-3"
            }`}
          >
            {products.map((p, i) => (
              /* A beat behind the family heading, then one card after
                 another. Capped so the last is not left trailing. */
              <Reveal as="li" key={p.slug} delay={80 + Math.min(i, 5) * 60}>
                <Link
                  href={`/products/${p.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-brand/60"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-medium text-white">
                      {p.name}
                    </h3>
                    <ArrowRight className="mt-0.5 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                  </div>
                  <p className="mt-3 flex-1 text-xs leading-relaxed text-muted">
                    {p.lead}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p.materials.slice(0, 4).map((m) => (
                      <li
                        key={m}
                        className="rounded-full border border-border bg-surface-2 px-2.5 py-1 text-[11px] text-secondary"
                      >
                        {m}
                      </li>
                    ))}
                  </ul>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Section>
      ))}

      <Section className="border-t border-border bg-surface/30">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Not on the list?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-secondary">
            Most of what leaves this plant is somebody&apos;s drawing rather
            than a catalogue item. Send a DXF or the worn part and we will tell
            you whether it can be made as drawn, what we would change, and what
            it costs — before you commit.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/products/custom-perforated-sheet">
              Custom work to drawing
              <ArrowRight />
            </ButtonLink>
            <ButtonLink href="/tools/pattern-designer" variant="secondary">
              Check a pattern first
            </ButtonLink>
          </div>
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Products — perforated sheet, jali & filtration media",
          url: `${site.url}/products`,
          about: productsByFamily.flatMap(({ products }) =>
            products.map((p) => ({
              "@type": "Product",
              name: p.name,
              url: `${site.url}/products/${p.slug}`,
            })),
          ),
        })}
      />
    </>
  );
}
