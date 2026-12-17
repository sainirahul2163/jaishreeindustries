import { contact, site, units } from "@/lib/site";

/**
 * The note that goes back to whoever sent the enquiry.
 *
 * It exists because, until now, sending the form got you a line of green text
 * on screen and nothing else. On a phone, in a noisy site office, that line is
 * gone in two seconds and the buyer has no way of knowing the thing worked —
 * so they call someone else while they wait. A note in the inbox is the
 * receipt, and it puts our name where they will search for it later.
 *
 * Three jobs, in the order they matter:
 *   1. Say we have it, and when they will hear back.
 *   2. Hand back a copy of what was sent, so a wrong digit in a phone number
 *      gets caught by the one person who can correct it.
 *   3. Put both numbers in front of them, in case they would rather call.
 *
 * Deliberately NOT styled like the site. Near-black with an orange accent is
 * right on a screen and wrong in an inbox: Gmail's dark mode re-inverts dark
 * mail into something muddy, Outlook drops background colours off block
 * elements, and a heavy dark template scores worse with corporate filters than
 * a plain one. So — white, near-black text, the brand orange as the single
 * accent, tables for layout because Outlook still needs them, no images (most
 * clients block them by default, so anything load-bearing must be text), and a
 * plain-text part carrying the same words for the filters that want one.
 *
 * No unsubscribe link, deliberately. This is a reply to something a person
 * sent by hand minutes ago, not marketing; offering to unsubscribe them from a
 * conversation they started is what a form letter does.
 */

/** The one address everything is made at. */
const plant = units[0];

/** The site accent, hard-coded because an email cannot read a CSS token. */
const BRAND = "#e8521a";

export type AckRow = readonly [label: string, value: string];

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const addressLines = [
  ...plant.address,
  `${plant.city} ${plant.pincode}`,
  plant.region,
];

/**
 * Builds the acknowledgement for one enquiry.
 *
 * `rows` is what the plant was sent, minus the routing field — see the caller.
 * Values arrive already trimmed and length-capped by the action.
 */
export function acknowledgement(name: string, rows: readonly AckRow[]) {
  const subject = `${site.name} — we have your enquiry`;

  const text = [
    `Hello ${name},`,
    "",
    "We have your enquiry. Someone from the plant will come back to you the",
    "same working day — the next morning if this reached us late in the evening.",
    "",
    "If it is urgent, call either number. Both take calls and WhatsApp:",
    `  ${contact.phonePrimaryDisplay}`,
    `  ${contact.phoneSecondaryDisplay}`,
    "",
    "WHAT YOU SENT US",
    ...rows.map(([label, v]) => `${label}: ${v}`),
    "",
    "—",
    site.name,
    ...addressLines,
    contact.email,
    site.url,
  ].join("\n");

  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#f4f4f4">
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;background:#f4f4f4">
<tr><td align="center" style="padding:28px 12px">

<table role="presentation" cellpadding="0" cellspacing="0" width="560" style="border-collapse:collapse;width:560px;max-width:100%;background:#ffffff;border:1px solid #e3e3e3">

<tr><td style="height:4px;background:${BRAND};font-size:0;line-height:0">&nbsp;</td></tr>

<tr><td style="padding:30px 32px 0">
  <p style="margin:0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:13px;letter-spacing:.09em;text-transform:uppercase;color:${BRAND};font-weight:700">${esc(
    site.name,
  )}</p>
  <p style="margin:4px 0 0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:13px;color:#666">Perforated sheet &amp; expanded metal &middot; Mumbai</p>
</td></tr>

<tr><td style="padding:26px 32px 0">
  <h1 style="margin:0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:21px;line-height:1.3;color:#111;font-weight:600">We have your enquiry.</h1>
  <p style="margin:14px 0 0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:15px;line-height:1.65;color:#333">Hello ${esc(
    name,
  )}, thank you for writing to us. Someone from the plant will come back to you the same working day &mdash; the next morning if this reached us late in the evening.</p>
  <p style="margin:14px 0 0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:15px;line-height:1.65;color:#333">If it is urgent, call either number below. Both take calls and WhatsApp.</p>
</td></tr>

<tr><td style="padding:22px 32px 0">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;background:#fafafa;border:1px solid #ececec">
    <tr>
      <td style="padding:14px 18px;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:16px;font-weight:600"><a href="tel:${
        contact.phonePrimary
      }" style="color:#111;text-decoration:none">${esc(contact.phonePrimaryDisplay)}</a></td>
      <td style="padding:14px 18px;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:16px;font-weight:600"><a href="tel:${
        contact.phoneSecondary
      }" style="color:#111;text-decoration:none">${esc(contact.phoneSecondaryDisplay)}</a></td>
    </tr>
  </table>
</td></tr>

<tr><td style="padding:30px 32px 0">
  <p style="margin:0 0 10px;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#888;font-weight:700">What you sent us</p>
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse">
${rows
  .map(
    ([label, v]) =>
      `    <tr><td style="padding:7px 18px 7px 0;border-top:1px solid #eee;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:14px;color:#777;vertical-align:top;white-space:nowrap">${esc(
        label,
      )}</td><td style="padding:7px 0;border-top:1px solid #eee;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:14px;line-height:1.6;color:#111;white-space:pre-wrap">${esc(
        v,
      )}</td></tr>`,
  )
  .join("\n")}
  </table>
  <p style="margin:12px 0 0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:13px;line-height:1.6;color:#777">If anything there is wrong &mdash; a digit in the phone number, a thickness &mdash; just reply to this message and tell us.</p>
</td></tr>

<tr><td style="padding:28px 32px 32px">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse">
    <tr><td style="padding-top:20px;border-top:1px solid #e3e3e3;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:13px;line-height:1.7;color:#777">
      <strong style="color:#111;font-weight:600">${esc(site.name)}</strong><br>
      ${addressLines.map(esc).join("<br>\n      ")}<br>
      <a href="mailto:${contact.email}" style="color:#777">${esc(contact.email)}</a>
      &nbsp;&middot;&nbsp;
      <a href="${site.url}" style="color:${BRAND}">${esc(site.domain)}</a>
    </td></tr>
  </table>
</td></tr>

</table>
</td></tr>
</table>
</body></html>`;

  return { subject, text, html };
}
