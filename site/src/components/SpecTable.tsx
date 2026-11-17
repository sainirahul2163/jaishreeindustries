import type { SpecRow } from "@/lib/products";

export function SpecTable({ rows }: { rows: SpecRow[] }) {
  return (
    <dl className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-border bg-surface">
      {rows.map((row) => (
        /* Label left, value right — but only once there is room for two
           columns. Several rows carry a sentence rather than a figure
           ("0.5 mm, and >= sheet thickness when punched", the full materials
           list), and a value that cannot wrap will run over the label and
           out of the card. So the value wraps, and below `sm` the row stacks
           instead of squeezing both halves into one line. */
        <div
          key={row.label}
          className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
        >
          <dt className="min-w-0 sm:flex-1">
            <span className="block text-sm text-white">{row.label}</span>
            {row.note && (
              <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                {row.note}
              </span>
            )}
          </dt>
          <dd className="tnum min-w-0 text-sm font-medium leading-relaxed text-spec sm:max-w-[60%] sm:text-right">
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
