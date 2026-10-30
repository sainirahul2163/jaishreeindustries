import type { Block } from "@/lib/resources";

export function ResourceBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <h2
                key={i}
                className="!mt-14 text-2xl font-semibold tracking-tight text-white"
              >
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={i}
                className="!mt-10 text-lg font-medium tracking-tight text-white"
              >
                {b.text}
              </h3>
            );
          case "p":
            return (
              <p key={i} className="text-base leading-relaxed text-secondary">
                {b.text}
              </p>
            );
          case "list":
            return (
              <ul key={i} className="space-y-3">
                {b.items.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
                    <span className="text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "formula":
            return (
              <figure
                key={i}
                className="rounded-xl border border-spec-dim/40 bg-spec-faint/30 px-6 py-5"
              >
                <figcaption className="text-[11px] uppercase tracking-wider text-spec-dim">
                  {b.label}
                </figcaption>
                <p className="tnum mt-3 text-base leading-relaxed text-spec">
                  {b.expr}
                </p>
                {b.note && (
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    {b.note}
                  </p>
                )}
              </figure>
            );
          case "table":
            return (
              <figure key={i} className="!mt-8">
                <div className="overflow-x-auto rounded-xl border border-border">
                  <table className="w-full min-w-[480px] border-collapse text-sm">
                    <thead>
                      <tr className="bg-surface-2">
                        {b.head.map((h) => (
                          <th
                            key={h}
                            scope="col"
                            className="border-b border-border px-5 py-3 text-left text-xs uppercase tracking-wider text-muted"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((row, ri) => (
                        <tr key={ri} className="bg-surface">
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`border-b border-border px-5 py-3.5 align-top ${
                                ci === 0
                                  ? "text-white"
                                  : "tnum text-secondary"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {b.caption && (
                  <figcaption className="mt-3 text-xs leading-relaxed text-muted">
                    {b.caption}
                  </figcaption>
                )}
              </figure>
            );
          case "callout":
            return (
              <aside
                key={i}
                className={`rounded-xl border px-6 py-5 ${
                  b.tone === "warn"
                    ? "border-warn/30 bg-warn/5"
                    : "border-border bg-surface-2"
                }`}
              >
                <p className="text-sm leading-relaxed text-secondary">
                  <span
                    className={
                      b.tone === "warn" ? "text-warn" : "text-spec"
                    }
                  >
                    {b.tone === "warn" ? "Watch out. " : "Note. "}
                  </span>
                  {b.text}
                </p>
              </aside>
            );
          case "example":
            return (
              <figure
                key={i}
                className="!mt-8 overflow-hidden rounded-xl border border-border bg-surface"
              >
                <figcaption className="border-b border-border px-6 py-4 text-sm text-white">
                  {b.title}
                </figcaption>
                <dl className="divide-y divide-[var(--border)]">
                  {b.lines.map(([k, v]) => (
                    <div
                      key={k}
                      className="flex flex-col gap-1 px-6 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <dt className="text-xs text-muted">{k}</dt>
                      <dd className="tnum text-sm text-spec sm:text-right">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </figure>
            );
        }
      })}
    </div>
  );
}
