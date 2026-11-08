import Link from "next/link";
import { site } from "@/lib/site";

export type Crumb = { href?: string; label: string };

/**
 * Visible trail plus BreadcrumbList JSON-LD.
 *
 * Google renders the breadcrumb in place of the URL in mobile results, so the
 * labels are written as a buyer would read them rather than as route names.
 * The last crumb is the current page and carries no href.
 */
export function Breadcrumbs({
  trail,
  /** Emit only the JSON-LD, for top-level pages whose hero already names
      the section and where a two-step visible trail would add nothing. */
  schemaOnly = false,
}: {
  trail: Crumb[];
  schemaOnly?: boolean;
}) {
  const items = [{ href: "/", label: "Home" }, ...trail];

  return (
    <>
      {!schemaOnly && (
      <nav aria-label="Breadcrumb" className="mb-7">
        <ol className="flex flex-wrap items-center gap-2 text-xs text-muted">
          {items.map((c, i) => {
            const last = i === items.length - 1;
            return (
              <li key={c.label} className="flex items-center gap-2">
                {c.href && !last ? (
                  <Link
                    href={c.href}
                    className="inline-block py-1.5 transition-colors hover:text-secondary"
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span className="py-1.5 text-secondary">{c.label}</span>
                )}
                {!last && <span aria-hidden="true">/</span>}
              </li>
            );
          })}
        </ol>
      </nav>
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: items.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.label,
              ...(c.href ? { item: `${site.url}${c.href}` } : {}),
            })),
          }),
        }}
      />
    </>
  );
}
