import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
import {
  productDetails,
  productFamilies,
  productSlugs,
  relatedProducts,
} from "@/lib/products";
import { materials as allMaterials } from "@/lib/materials";
import { contact, site, whatsappUrl } from "@/lib/site";

export function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

/* Every slug is prerendered by generateStaticParams, so the page may read
   params directly rather than streaming a shell around a Suspense boundary. */
export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = productDetails[slug];
  if (!p) return {};
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    keywords: p.keywords,
    alternates: { canonical: `/products/${p.slug}` },
    // No openGraph override here: a per-page object REPLACES the parent's
    // rather than merging, which previously dropped og:url, og:site_name,
    // og:locale and og:type. title/description already propagate to og.
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const p = productDetails[slug];
  if (!p) notFound();

  const others = relatedProducts(slug);
  const family = productFamilies.find((f) => f.slug === p.family);

  const materialSpecs = p.materials
    .map((m) => allMaterials.find((x) => x.short === m))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  return (
    <>
      {/* Hero */}
      <section className="relative border-b border-border">
        <div className="perf-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <Breadcrumbs
            trail={[
              { href: "/products", label: "Products" },
              { label: p.name },
            ]}
          />

          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            {p.heading}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
            {p.lead}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/quote">
              Request a quote
              <ArrowRight />
            </ButtonLink>
            <ButtonLink
              href={whatsappUrl(`Hello Jai Shree Industries, I'd like a quote for ${p.name}.`)}
              external
              variant="secondary"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp us
            </ButtonLink>
            <ButtonLink
              href={`tel:${contact.phonePrimary}`}
              external
              variant="secondary"
            >
              Call {contact.phonePrimaryDisplay}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Body + spec */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-secondary">
              {p.body.map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
            </div>

            <h2 className="mt-14 text-xs uppercase tracking-[0.14em] text-muted">
              What we make in this line
            </h2>
            <ul className="mt-5 grid gap-px overflow-hidden rounded-xl border border-border bg-[var(--border)] sm:grid-cols-2">
              {p.items.map((item) => (
                <li key={item.name} className="bg-surface px-5 py-4">
                  <p className="text-sm font-medium text-white">{item.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {item.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <h2 className="text-xs uppercase tracking-[0.14em] text-muted">
              Specification
            </h2>
            <div className="mt-5">
              <SpecTable rows={p.specs} />
            </div>

            <h2 className="mt-10 text-xs uppercase tracking-[0.14em] text-muted">
              Materials
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {materialSpecs.map((m) => (
                <li
                  key={m.short}
                  className="rounded-md border border-border bg-surface-2 px-3 py-1.5 text-xs text-secondary"
                  title={m.note}
                >
                  {m.short}
                </li>
              ))}
            </ul>
            <Link
              href="/materials"
              className="mt-4 inline-flex items-center gap-1.5 text-xs text-secondary transition-colors hover:text-brand"
            >
              Full material reference
              <ArrowRight className="h-3 w-3" />
            </Link>
          </aside>
        </div>
      </Section>

      {/* Hole patterns */}
      {p.patterns && p.patterns.length > 0 && (
        <Section className="border-t border-border bg-surface/30">
          <SectionHeading
            eyebrow="Hole patterns"
            title="Standard patterns for this line"
            lead="Drawn to proportion rather than photographed. Any of these can be adjusted for hole size, pitch and open area — or send a pattern of your own."
          />
          <div className="mt-11">
            <HolePatternGallery only={p.patterns} />
          </div>
          <p className="mt-6 text-sm text-secondary">
            <Link
              href="/tools/pattern-designer"
              className="text-brand underline-offset-4 hover:underline"
            >
              Try the pattern designer
            </Link>{" "}
            to set your own dimensions and check they are manufacturable.
          </p>
        </Section>
      )}

      {/* Applications */}
      <Section className="border-t border-border">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Applications" title="Where this line goes" />
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-[var(--border)] sm:grid-cols-2">
              {p.applications.map((a) => (
                <li key={a} className="bg-surface px-6 py-5 text-sm text-white">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* FAQs */}
      <Section className="border-t border-border bg-surface/30">
        <div className="max-w-3xl">
          <Faqs faqs={p.faqs} />
        </div>
      </Section>

      {/* Other lines */}
      <Section className="border-t border-border">
        <h2 className="text-xs uppercase tracking-[0.14em] text-muted">
          Related products
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/products/${o.slug}`}
                className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-brand/60"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-medium text-white">{o.name}</h3>
                  <ArrowRight className="mt-0.5 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-muted">
                  {o.lead.slice(0, 95)}…
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.heading,
            description: p.metaDescription,
            url: `${site.url}/products/${p.slug}`,
            category: family?.name,
            brand: { "@type": "Brand", name: site.name },
            manufacturer: {
              "@type": "Organization",
              name: site.name,
              url: site.url,
            },
            material: p.materials,
            /* No Offer: we quote against a specification rather than
               publishing a price, and an Offer without one is invalid. */
            additionalProperty: p.specs.map((r) => ({
              "@type": "PropertyValue",
              name: r.label,
              value: r.value,
            })),
            isRelatedTo: others.map((o) => ({
              "@type": "Product",
              name: o.name,
              url: `${site.url}/products/${o.slug}`,
            })),
          }),
        }}
      />
    </>
  );
}
