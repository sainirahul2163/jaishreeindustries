import type { SpecRow } from "@/lib/products";

export function SpecTable({ rows }: { rows: SpecRow[] }) {
  return (
    <dl className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-border bg-surface">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex items-start justify-between gap-6 px-6 py-4"
        >
          <dt className="min-w-0">
            <span className="block text-sm text-white">{row.label}</span>
            {row.note && (
              <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                {row.note}
              </span>
            )}
          </dt>
          <dd className="tnum shrink-0 text-right text-sm font-medium text-spec">
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
