import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { notFound } from "next/navigation";
import { Faqs } from "@/components/Faqs";
import {
  ArrowRight,
  ButtonLink,
  Section,
  SectionHeading,
  WhatsAppIcon,
} from "@/components/ui";
import {
  applications,
  applicationSlugs,
  SECTOR_PATTERN,
  SECTOR_PATTERNS,
} from "@/lib/applications";
import { HolePatternGallery } from "@/components/HolePatterns";
import { productDetails } from "@/lib/products";
import { whatsappUrl } from "@/lib/site";

export function generateStaticParams() {
  return applicationSlugs.map((slug) => ({ slug }));
}

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/applications/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = applications.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.metaTitle,
    description: a.metaDescription,
    alternates: { canonical: `/applications/${a.slug}` },
  };
}

export default async function ApplicationPage({
  params,
}: PageProps<"/applications/[slug]">) {
  const { slug } = await params;
  const a = applications.find((x) => x.slug === slug);
  if (!a) notFound();

  return (
    <>
      <section className="relative border-b border-border">
        <div className="perf-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <Breadcrumbs trail={[{ href: "/applications", label: "Industries" }, { label: a.name }]} />
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
                {a.name}
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
                {a.lead}
              </p>
            </div>
            {/* The sheet this sector buys, photographed at our own plant.
                It fills a hero that was text on one side and nothing on the
                other, and it is the one image here that is honestly ours —
                a stock photograph of somebody else's facade would undo the
                argument the rest of the page is making. */}
            {SECTOR_PATTERN[a.slug] && (
              <div className="lg:col-span-5">
                {/* eslint-disable-next-line @next/next/no-img-element --
                    480px WebP, already sized for this box. */}
                <img
                  src={`/patterns/${SECTOR_PATTERN[a.slug]}.webp`}
                  alt={`Perforated sheet made by Jai Shree Industries for ${a.name.toLowerCase()}`}
                  width={480}
                  height={480}
                  className="aspect-[4/3] w-full rounded-xl border border-border bg-surface object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-secondary">
              {a.body.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>

            <h2 className="mt-14 text-xs uppercase tracking-[0.14em] text-muted">
              What this sector typically orders
            </h2>
            <ul className="mt-5 grid gap-px overflow-hidden rounded-xl border border-border bg-[var(--border)]">
              {a.typical.map((t) => (
                <li
                  key={t.item}
                  className="flex flex-col gap-1 bg-surface px-6 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="text-sm text-white">{t.item}</span>
                  <span className="text-xs text-muted sm:text-right">
                    {t.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-border bg-surface p-7">
              <h2 className="text-xs uppercase tracking-[0.14em] text-muted">
                Worth specifying explicitly
              </h2>
              <ul className="mt-5 space-y-3.5">
                {a.watchFor.map((w) => (
                  <li key={w} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
                    <span className="text-secondary">{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl border border-border bg-surface p-7">
              <h2 className="text-xs uppercase tracking-[0.14em] text-muted">
                Usual materials
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {a.materials.map((m) => (
                  <li
                    key={m}
                    className="tnum rounded-md border border-border bg-surface-2 px-2.5 py-1.5 text-xs text-spec"
                  >
                    {m}
                  </li>
                ))}
              </ul>

              <h2 className="mt-7 text-xs uppercase tracking-[0.14em] text-muted">
                Product lines
              </h2>
              <ul className="mt-4 space-y-2.5">
                {a.relatedProducts.map((slug) => {
                  const p = productDetails[slug];
                  if (!p) return null;
                  return (
                    <li key={slug}>
                      <Link
                        href={`/products/${slug}`}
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

      {SECTOR_PATTERNS[a.slug] && (
        <Section className="border-t border-border">
          <SectionHeading
            eyebrow="Hole patterns"
            title="What this sector specifies"
            lead="The patterns this work usually calls for, photographed on our own sheet. Hole size, pitch and open area are adjustable on every one."
          />
          <div className="mt-10 max-w-4xl">
            <HolePatternGallery
              only={SECTOR_PATTERNS[a.slug]}
              className="grid grid-cols-2 gap-4 sm:grid-cols-3"
            />
          </div>
        </Section>
      )}

      <Section className="border-t border-border bg-surface/30">
        <div className="max-w-3xl">
          <Faqs faqs={a.faqs} />
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/quote">
            Request a quote
            <ArrowRight />
          </ButtonLink>
          <ButtonLink
            href={whatsappUrl(`Hello, I have a ${a.name.toLowerCase()} requirement.`)}
            external
            variant="secondary"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp us
          </ButtonLink>
        </div>
      </Section>

      <Section className="border-t border-border">
        <SectionHeading eyebrow="Other sectors" title="Related applications" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {applications
            .filter((x) => x.slug !== a.slug)
            .slice(0, 3)
            .map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/applications/${o.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-brand/60"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-medium text-white">
                      {o.name}
                    </h3>
                    <ArrowRight className="mt-0.5 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted">
                    {o.lead.slice(0, 90)}…
                  </p>
                </Link>
              </li>
            ))}
        </ul>
      </Section>
    </>
  );
}
