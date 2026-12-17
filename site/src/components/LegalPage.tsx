import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { Section } from "@/components/ui";

export type LegalSection = { heading: string; body: ReactNode[] };

/** Shared shell for Privacy and Terms — readable measure, clear hierarchy. */
export function LegalPage({
  eyebrow,
  title,
  lead,
  updated,
  sections,
  footnote,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  updated: string;
  sections: LegalSection[];
  footnote?: ReactNode;
}) {
  return (
    <>
      <Breadcrumbs schemaOnly trail={[{ label: title }]} />
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-3xl px-5 py-14 md:px-8 md:py-16">
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {title}
          </h1>
          <p className="mt-5 text-pretty text-base leading-relaxed text-secondary">
            {lead}
          </p>
          <p className="tnum mt-6 text-[11px] text-muted">
            Last updated {updated}
          </p>
        </div>
      </section>

      <Section className="!py-12 md:!py-16" reveal={false}>
        <div className="mx-auto max-w-3xl">
          <ol className="space-y-12">
            {sections.map((s, i) => (
              <li key={s.heading}>
                <h2 className="text-xl font-semibold tracking-tight text-white">
                  <span className="tnum mr-3 text-spec-dim">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-secondary">
                  {s.body.map((b, j) => (
                    <div key={j}>{b}</div>
                  ))}
                </div>
              </li>
            ))}
          </ol>

          {footnote && (
            <div className="mt-14 rounded-xl border border-border bg-surface-2 p-6 text-sm leading-relaxed text-secondary">
              {footnote}
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
