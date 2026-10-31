import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faqs } from "@/components/Faqs";
import {
  ArrowRight,
  ButtonLink,
  Section,
  Spec,
  WhatsAppIcon,
} from "@/components/ui";
import { localities, localitySlugs } from "@/lib/localities";
import { productDetails } from "@/lib/products";
import { credentials, site, whatsappUrl } from "@/lib/site";

export function generateStaticParams() {
  return localitySlugs.map((slug) => ({ slug }));
}

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/mumbai/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = localities.find((x) => x.slug === slug);
  if (!l) return {};
  return {
    title: l.metaTitle,
    description: l.metaDescription,
    alternates: { canonical: `/mumbai/${l.slug}` },
  };
}

export default async function LocalityPage({
  params,
}: PageProps<"/mumbai/[slug]">) {
  const { slug } = await params;
  const l = localities.find((x) => x.slug === slug);
  if (!l) notFound();

  return (
    <>
      <section className="relative border-b border-border">
        <div className="perf-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-muted">
              <li>
                <Link href="/" className="inline-block py-1.5 transition-colors hover:text-secondary">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/mumbai"
                  className="inline-block py-1.5 transition-colors hover:text-secondary"
                >
                  Mumbai
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-secondary">{l.name}</li>
            </ol>
          </nav>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            {l.name}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
            {l.lead}
          </p>
          <dl className="mt-10 flex flex-wrap gap-10">
            <div>
              <dt className="sr-only">Distance from plant</dt>
              <dd>
                <Spec
                  value={l.distanceKm === 0 ? "On site" : l.distanceKm}
                  unit={l.distanceKm === 0 ? undefined : "km"}
                  label="From the plant"
                />
              </dd>
            </div>
            <div>
              <dt className="sr-only">District</dt>
              <dd>
                <Spec value={l.district} label="District" />
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              What this area does
            </h2>
            <ul className="mt-6 space-y-4">
              {l.character.map((c) => (
                <li key={c} className="flex gap-3 leading-relaxed">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
                  <span className="text-secondary">{c}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-14 text-2xl font-semibold tracking-tight text-white">
              What it orders from us
            </h2>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-border bg-[var(--border)]">
              {l.demand.map((d) => (
                <li key={d.item} className="bg-surface px-6 py-4">
                  <p className="text-sm font-medium text-white">{d.item}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {d.why}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-border bg-surface p-7">
              <h2 className="text-xs uppercase tracking-[0.14em] text-muted">
                Getting it to you
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-secondary">
                {l.logistics}
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-border bg-surface p-7">
              <h2 className="text-xs uppercase tracking-[0.14em] text-muted">
                Sectors here
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {l.sectors.map((s) => (
                  <li
                    key={s}
                    className="rounded-md border border-border bg-surface-2 px-2.5 py-1.5 text-xs text-secondary"
                  >
                    {s}
                  </li>
                ))}
              </ul>

              <h2 className="mt-7 text-xs uppercase tracking-[0.14em] text-muted">
                Relevant lines
              </h2>
              <ul className="mt-4 space-y-2.5">
                {l.relatedProducts.map((s) => {
                  const p = productDetails[s];
                  if (!p) return null;
                  return (
                    <li key={s}>
                      <Link
                        href={`/products/${s}`}
                        className="inline-flex items-center gap-1.5 text-sm text-secondary transition-colors hover:text-brand"
                      >
                        {p.name}
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <Section className="border-t border-border bg-surface/30">
        <div className="max-w-3xl">
          <Faqs faqs={l.faqs} title={`Supplying ${l.name}`} />
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/quote">
            Request a quote
            <ArrowRight />
          </ButtonLink>
          <ButtonLink
            href={whatsappUrl(`Hello, I'm in ${l.name} and need a quote.`)}
            external
            variant="secondary"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp us
          </ButtonLink>
        </div>
      </Section>

      <Section className="border-t border-border">
        <h2 className="text-xs uppercase tracking-[0.14em] text-muted">
          Elsewhere in Mumbai
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {localities
            .filter((o) => o.slug !== l.slug)
            .map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/mumbai/${o.slug}`}
                  className="inline-block rounded-md border border-border bg-surface px-3.5 py-2 text-sm text-secondary transition-colors hover:border-brand hover:text-white"
                >
                  {o.name}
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
            "@type": "Service",
            name: `Perforated metal supply — ${l.name}`,
            description: l.metaDescription,
            provider: {
              "@type": "Organization",
              name: site.name,
              hasCredential: credentials.iso,
            },
            areaServed: {
              "@type": "Place",
              name: `${l.name}, ${l.district}, Maharashtra, India`,
            },
          }),
        }}
      />
    </>
  );
}
