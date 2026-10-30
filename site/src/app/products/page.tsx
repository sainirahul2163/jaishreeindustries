import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Section } from "@/components/ui";
import { productDetails, productSlugs } from "@/lib/products";
import { productLines } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products — perforated sheet, jali, filtration media",
  description:
    "Four product lines from Bhayandar, Mumbai: architectural facade and jali, filtration media and demister pads, specialty alloys and fine perforation, and custom work to drawing.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <section className="relative border-b border-border">
        <div className="perf-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <p className="eyebrow mb-4">Products</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            Four lines, one discipline
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary md:text-lg">
            Pune makes it by the tonne. Mumbai makes it to the drawing — project
            quantities, specialty alloys and patterns specified by open area.
          </p>
        </div>
      </section>

      <Section>
        <ul className="grid gap-5 md:grid-cols-2">
          {productSlugs.map((slug) => {
            const p = productDetails[slug];
            const line = productLines.find((l) => l.slug === slug);
            return (
              <li key={slug}>
                <Link
                  href={`/products/${slug}`}
                  className="group flex h-full flex-col rounded-xl border border-border bg-surface p-7 transition-colors hover:border-brand/60 md:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-xl font-semibold tracking-tight text-white">
                      {p.name}
                    </h2>
                    <ArrowRight className="mt-1 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                  </div>
                  <p className="mt-3.5 flex-1 text-sm leading-relaxed text-secondary">
                    {p.lead}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.items.slice(0, 4).map((i) => (
                      <li
                        key={i.name}
                        className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-[11px] text-secondary"
                      >
                        {i.name}
                      </li>
                    ))}
                  </ul>
                  {line && (
                    <p className="mt-6 flex items-baseline justify-between border-t border-border pt-4">
                      <span className="text-[10px] uppercase tracking-wider text-muted">
                        {line.signature.label}
                      </span>
                      <span className="tnum text-sm font-medium text-spec">
                        {line.signature.value}
                      </span>
                    </p>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
