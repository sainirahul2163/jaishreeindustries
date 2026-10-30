import type { Faq } from "@/lib/products";

export function Faqs({ faqs, title = "Common questions" }: { faqs: Faq[]; title?: string }) {
  return (
    <>
      <h2 className="text-2xl font-semibold tracking-tight text-white">
        {title}
      </h2>
      <dl className="mt-7 divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-border bg-surface">
        {faqs.map((f) => (
          <div key={f.q} className="px-6 py-6 md:px-7">
            <dt className="text-base font-medium text-white">{f.q}</dt>
            <dd className="mt-3 text-sm leading-relaxed text-secondary">
              {f.a}
            </dd>
          </div>
        ))}
      </dl>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </>
  );
}
