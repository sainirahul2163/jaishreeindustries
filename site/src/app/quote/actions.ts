"use server";

import { contact } from "@/lib/site";

/**
 * Sends an enquiry straight to the plant.
 *
 * This is the one place on the site that talks to a third party at runtime,
 * and it exists because the old form handed off to `mailto:` — which opens
 * the visitor's mail client, looks unfinished, and loses the lead outright on
 * a phone with no mail account configured.
 *
 * Deliberately no SDK: Resend's REST API is one fetch, and a dependency that
 * ships a lead-capture path is a dependency worth not having.
 *
 * Nothing is persisted. The message is composed, posted and forgotten; the
 * only copy is the one in the plant's inbox.
 */

export type EnquiryState =
  | { status: "idle" }
  /** Sent. The UI swaps the form for the acknowledgement. */
  | { status: "sent" }
  /** No API key in the environment yet — the UI falls back to mailto. */
  | { status: "unconfigured" }
  | { status: "error"; message: string };

/** Fields the form collects, in the order they appear on the sheet. */
const FIELDS: [key: string, label: string][] = [
  ["name", "Name"],
  ["company", "Company"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["product", "Product"],
  ["material", "Material"],
  ["thickness", "Thickness"],
  ["size", "Sheet size"],
  ["quantity", "Quantity"],
  ["details", "Requirement"],
  /* Not typed by the visitor — a hidden field saying which page or tool
     produced the enquiry, so the plant can tell a pattern-designer spec
     from a cold contact-page message without asking. */
  ["source", "Came from"],
];

/** Escapes text for the HTML part. The plain-text part needs no escaping. */
function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Trims, collapses runs of whitespace, and caps length. */
function clean(v: FormDataEntryValue | null, max = 400) {
  return String(v ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

/**
 * Same, but keeps line breaks.
 *
 * The requirement box carries pasted spec sheets — the tools hand one over
 * ready-made, line per figure. Running those through `clean` turned the
 * sheet into a single run-on sentence that nobody wants to read off a
 * phone at the plant. Spaces and tabs still collapse; blank runs cap at
 * one; every line is trimmed.
 */
function cleanMultiline(v: FormDataEntryValue | null, max = 4000) {
  return String(v ?? "")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .split("\n")
    .map((l) => l.trim())
    .join("\n")
    .trim()
    .slice(0, max);
}

/** A header injection guard — no CR/LF reaches a header value. */
function headerSafe(v: string) {
  return v.replace(/[\r\n]+/g, " ").trim();
}

export async function sendEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  /* Honeypot. A real visitor never sees this field, so anything in it is a
     bot. Report success rather than an error — telling a bot it failed only
     invites it to try again with the field cleared. */
  if (clean(formData.get("website"), 80) !== "") return { status: "sent" };

  /* Bots submit instantly. A person cannot type a name and a phone number in
     under two seconds, and the timestamp is written when the form mounts. */
  const startedAt = Number(formData.get("startedAt"));
  if (Number.isFinite(startedAt) && Date.now() - startedAt < 2000) {
    return { status: "sent" };
  }

  const values = new Map(
    FIELDS.map(([k]) => [
      k,
      k === "details"
        ? cleanMultiline(formData.get(k))
        : clean(formData.get(k), 200),
    ]),
  );

  const name = values.get("name") ?? "";
  const phone = values.get("phone") ?? "";
  if (!name || !phone) {
    return { status: "error", message: "Name and phone are needed before sending." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  /* Until the key exists the form must still work, so the client falls back
     to the mail-client handoff rather than showing a failure. */
  if (!apiKey) return { status: "unconfigured" };

  const from = process.env.LEAD_FROM ?? `Jai Shree Industries <enquiries@${"jaishreeind.com"}>`;
  const to = (process.env.LEAD_TO ?? contact.email)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const rows = FIELDS.map(([k, label]) => [label, values.get(k) ?? ""] as const).filter(
    ([, v]) => v !== "",
  );

  const text = [
    "New enquiry from jaishreeind.com",
    "",
    ...rows.map(([label, v]) => `${label}: ${v}`),
  ].join("\n");

  const html = `<div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.6;color:#111">
<p style="margin:0 0 14px;font-weight:600">New enquiry from jaishreeind.com</p>
<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">
${rows
  .map(
    ([label, v]) =>
      /* pre-wrap so a pasted spec sheet keeps the shape it was written in. */
      `<tr><td style="padding:4px 18px 4px 0;color:#666;vertical-align:top;white-space:nowrap">${esc(
        label,
      )}</td><td style="padding:4px 0;color:#111;white-space:pre-wrap">${esc(v)}</td></tr>`,
  )
  .join("\n")}
</table>
</div>`;

  const customerEmail = values.get("email") ?? "";
  const subject = headerSafe(
    `Enquiry — ${name}${values.get("company") ? ` (${values.get("company")})` : ""}`,
  );

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        subject,
        text,
        html,
        /* So hitting reply in the inbox goes to the buyer, not to us. Only
           when it looks like an address — a malformed one makes Resend
           reject the whole send, losing a lead over a typo. */
        ...(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)
          ? { reply_to: headerSafe(customerEmail) }
          : {}),
      }),
    });

    if (!res.ok) {
      /* Log the provider's reason for the server console, never the lead's
         details. The visitor gets the fallback, not an error code. */
      console.error("[quote] Resend rejected the send:", res.status, await res.text());
      return {
        status: "error",
        message: "That did not send. Please use WhatsApp below, or call us.",
      };
    }
  } catch (e) {
    console.error("[quote] Could not reach Resend:", e);
    return {
      status: "error",
      message: "That did not send. Please use WhatsApp below, or call us.",
    };
  }

  return { status: "sent" };
}
