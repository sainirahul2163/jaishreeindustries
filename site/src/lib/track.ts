/**
 * Conversion events.
 *
 * Pageviews answer "did anyone visit". These answer the question this site is
 * actually built around: does the pattern designer turn browsers into
 * specified enquiries? Keep the set small — an event nobody reads is noise.
 *
 * No personal data is ever passed here. Properties are specification values
 * and page identifiers only; names, phone numbers and emails stay out.
 */
import { track as vercelTrack } from "@vercel/analytics";

export type TrackEvent =
  /** A pattern spec was sent to WhatsApp from the designer */
  | "spec_sent"
  /** Retired December 2026 with the demister selector. Kept so historical
      analytics rows still resolve to a label rather than a raw event name. */
  | "sizing_sent"
  /** A spec or datasheet was copied to the clipboard */
  | "spec_copied"
  /** A spec sheet was printed or saved as PDF */
  | "spec_printed"
  /** The designer offered a correction and the user accepted it */
  | "fix_applied"
  /** A quote enquiry opened WhatsApp from anywhere on the site */
  | "quote_whatsapp"
  /** The RFQ form was sent, by WhatsApp or email */
  | "quote_form_sent";

export function track(
  event: TrackEvent,
  properties?: Record<string, string | number | boolean | null>,
) {
  try {
    vercelTrack(event, properties);
  } catch {
    // Analytics must never break a conversion path
  }
}
