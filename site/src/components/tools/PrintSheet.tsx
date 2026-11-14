"use client";

import type { ReactNode } from "react";
import { contact, credentials, site, units } from "@/lib/site";

/**
 * The printable spec sheet.
 *
 * Both tools already compose a plain-text version for WhatsApp. This is the
 * same figures as a document someone can hand to a buyer, attach to an
 * enquiry, or take onto the shop floor — which is what the plant actually
 * receives, so it carries the letterhead, the credentials and the link back
 * to the exact configuration.
 *
 * Deliberately no PDF library. Every browser prints to PDF, so a print
 * stylesheet does the job at zero bytes of JavaScript, and the output
 * carries real selectable text rather than a rasterised canvas.
 *
 * It renders `display: none` on screen and `display: block` in print
 * (`hidden print:block`), and styles itself explicitly in black-on-white
 * rather than inheriting the site's dark tokens — print would otherwise drop
 * the backgrounds and leave white text on white paper.
 */

export type PrintRow = { label: string; value: string };
export type PrintGroup = { heading: string; rows: PrintRow[] };

const rule = "1px solid #c8c8c8";

function Group({ group }: { group: PrintGroup }) {
  return (
    <div style={{ breakInside: "avoid" }}>
      <h3
        style={{
          fontSize: "7.5pt",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "#555",
          borderBottom: rule,
          paddingBottom: "3pt",
          margin: "0 0 5pt",
        }}
      >
        {group.heading}
      </h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody>
          {group.rows.map((r) => (
            <tr key={r.label}>
              <th
                scope="row"
                style={{
                  textAlign: "left",
                  fontWeight: 400,
                  color: "#555",
                  fontSize: "8.5pt",
                  padding: "2.4pt 0",
                  whiteSpace: "nowrap",
                }}
              >
                {r.label}
              </th>
              <td
                style={{
                  textAlign: "right",
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontVariantNumeric: "tabular-nums",
                  fontSize: "8.5pt",
                  padding: "2.4pt 0",
                  color: "#000",
                }}
              >
                {r.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PrintSheet({
  title,
  groups,
  verdictLabel,
  verdictTone,
  checks,
  preview,
  previewCaption,
  shareUrl,
  note,
}: {
  /** Document title, e.g. "Perforation specification" */
  title: string;
  groups: PrintGroup[];
  verdictLabel: string;
  verdictTone: "ok" | "warn" | "fail";
  checks: string[];
  /** Pattern drawing or gauge — printed beside the inputs */
  preview?: ReactNode;
  previewCaption?: string;
  /** The URL that reopens this exact configuration */
  shareUrl: string;
  note: string;
}) {
  const plant = units.find((u) => u.primary)!;
  const printedOn = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const toneColour =
    verdictTone === "ok" ? "#1d6b5e" : verdictTone === "warn" ? "#8a6100" : "#b23c10";

  return (
    <div
      className="print-sheet hidden print:block"
      style={{ color: "#000", background: "#fff", fontSize: "9pt", lineHeight: 1.45 }}
    >
      {/* ---------- Letterhead ---------- */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "12mm",
          borderBottom: "2px solid #e8521a",
          paddingBottom: "4mm",
        }}
      >
        <div style={{ display: "flex", gap: "4mm", alignItems: "flex-start" }}>
          {/* The perforation-cell mark, drawn rather than fetched so it
              survives printing with images disabled. */}
          <svg
            width="34"
            height="34"
            viewBox="0 0 32 32"
            aria-hidden="true"
            style={{ flexShrink: 0 }}
          >
            <rect
              x="1.25"
              y="1.25"
              width="29.5"
              height="29.5"
              rx="4"
              fill="none"
              stroke="#e8521a"
              strokeWidth="2"
            />
            <g fill="#e8521a">
              <circle cx="11" cy="11" r="2.8" />
              <circle cx="21" cy="11" r="2.8" />
              <circle cx="16" cy="16" r="2.8" />
              <circle cx="11" cy="21" r="2.8" />
              <circle cx="21" cy="21" r="2.8" />
            </g>
          </svg>
          <div>
            <p
              style={{
                margin: 0,
                fontSize: "12.5pt",
                fontWeight: 600,
                letterSpacing: "-0.01em",
              }}
            >
              {site.name}
            </p>
            <p style={{ margin: "1pt 0 0", fontSize: "8pt", color: "#555" }}>
              {plant.role} · {plant.address[1]}, {plant.address[3]},{" "}
              {plant.city} {plant.pincode}
            </p>
            <p style={{ margin: "1pt 0 0", fontSize: "8pt", color: "#555" }}>
              {contact.phonePrimaryDisplay} · {contact.email} ·{" "}
              {site.brandDomain}
            </p>
          </div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <p
            style={{
              margin: 0,
              fontSize: "7.5pt",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#555",
            }}
          >
            {title}
          </p>
          <p
            style={{
              margin: "1.5pt 0 0",
              fontSize: "8pt",
              fontFamily: "var(--font-geist-mono), monospace",
            }}
          >
            {printedOn}
          </p>
        </div>
      </header>

      {/* ---------- Drawing + inputs ---------- */}
      <div
        style={{
          display: "flex",
          gap: "8mm",
          marginTop: "6mm",
          alignItems: "flex-start",
        }}
      >
        {preview && (
          <figure style={{ margin: 0, width: "62mm", flexShrink: 0 }}>
            <div style={{ border: rule, padding: "1.5mm", background: "#fff" }}>
              {preview}
            </div>
            {previewCaption && (
              <figcaption
                style={{ marginTop: "1.5mm", fontSize: "7pt", color: "#666" }}
              >
                {previewCaption}
              </figcaption>
            )}
          </figure>
        )}
        <div
          style={{
            flex: 1,
            display: "grid",
            gap: "5mm",
            gridTemplateColumns: groups.length > 2 ? "1fr 1fr" : "1fr",
          }}
        >
          {groups.map((g) => (
            <Group key={g.heading} group={g} />
          ))}
        </div>
      </div>

      {/* ---------- Verdict ---------- */}
      <div
        style={{
          marginTop: "6mm",
          border: `1px solid ${toneColour}`,
          padding: "3mm 4mm",
          breakInside: "avoid",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "9.5pt",
            fontWeight: 600,
            color: toneColour,
          }}
        >
          {verdictLabel}
        </p>
        {checks.length > 0 && (
          <ul
            style={{
              margin: "2.5mm 0 0",
              paddingLeft: "4mm",
              fontSize: "8pt",
              color: "#333",
            }}
          >
            {checks.map((c, i) => (
              <li key={i} style={{ marginTop: i ? "1.2mm" : 0 }}>
                {c}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ---------- Footer ---------- */}
      <footer
        style={{
          marginTop: "6mm",
          borderTop: rule,
          paddingTop: "3mm",
          fontSize: "7.5pt",
          color: "#555",
        }}
      >
        <p style={{ margin: 0, lineHeight: 1.5 }}>{note}</p>
        <p style={{ margin: "2.5mm 0 0", wordBreak: "break-all" }}>
          Reopen this specification:{" "}
          <span style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
            {shareUrl}
          </span>
        </p>
        <p
          style={{
            margin: "2.5mm 0 0",
            fontFamily: "var(--font-geist-mono), monospace",
          }}
        >
          {credentials.iso} · GST {credentials.gst} · IEC {credentials.iec}
        </p>
      </footer>
    </div>
  );
}
