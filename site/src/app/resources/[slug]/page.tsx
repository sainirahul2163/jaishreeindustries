import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faqs } from "@/components/Faqs";
import { ResourceBlocks } from "@/components/ResourceBlocks";
import { ArrowRight, ButtonLink, Section } from "@/components/ui";
import { getResource, resourceSlugs } from "@/lib/resources";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return resourceSlugs.map((slug) => ({ slug }));
}

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) return {};
  return {
    title: r.metaTitle,
    description: r.metaDescription,
    alternates: { canonical: `/resources/${r.slug}` },
    // No openGraph override: a per-page object REPLACES the parent's rather
    // than merging, which dropped og:url, og:site_name, og:locale and — more
    // importantly — the generated og:image. Losing og:type "article" is a far
    // smaller cost than losing the social preview card.
  };
}

export default async function ResourcePage({
  params,
}: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) notFound();

  const related = (r.related ?? [])
    .map((s) => getResource(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-3xl px-5 py-14 md:px-8 md:py-16">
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
                  href="/resources"
                  className="inline-block py-1.5 transition-colors hover:text-secondary"
                >
                  Reference
                </Link>
              </li>
            </ol>
          </nav>
          <h1 className="text-balance text-3xl font-semibold leading-[1.15] tracking-tight text-white md:text-4xl">
            {r.title}
          </h1>
          <p className="mt-5 text-pretty text-base leading-relaxed text-secondary md:text-lg">
            {r.lead}
          </p>
          <p className="tnum mt-6 text-[11px] text-muted">
            {r.readingMinutes} min read · updated{" "}
            {new Date(r.updated).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </section>

      <Section className="!py-12 md:!py-16">
        <div className="mx-auto max-w-3xl">
          <ResourceBlocks blocks={r.blocks} />

          {r.tool && (
            <div className="mt-14 rounded-xl border border-border bg-surface p-7">
              <p className="text-sm leading-relaxed text-secondary">
                You do not have to do this by hand — we built the calculator
                that runs these numbers.
              </p>
              <ButtonLink href={r.tool.href} className="mt-5">
                {r.tool.label}
                <ArrowRight />
              </ButtonLink>
            </div>
          )}

          {r.faqs && r.faqs.length > 0 && (
            <div className="mt-16">
              <Faqs faqs={r.faqs} />
            </div>
          )}

          {related.length > 0 && (
            <div className="mt-16 border-t border-border pt-10">
              <h2 className="text-xs uppercase tracking-[0.14em] text-muted">
                Related reading
              </h2>
              <ul className="mt-5 space-y-3">
                {related.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={`/resources/${o.slug}`}
                      className="inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-brand"
                    >
                      {o.title}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TechArticle",
            headline: r.title,
            description: r.metaDescription,
            dateModified: r.updated,
            author: { "@type": "Organization", name: site.name },
            publisher: { "@type": "Organization", name: site.name },
            mainEntityOfPage: `${site.url}/resources/${r.slug}`,
          }),
        }}
      />
    </>
  );
}
