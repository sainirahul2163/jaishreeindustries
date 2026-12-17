/**
 * Single source of truth for company facts.
 * Verified against JaiShree Brochure-2022.pdf and IndiaMART/TradeIndia listings.
 * See ../../docs/00-RESEARCH-BRIEF.md
 */

export const site = {
  name: "Jai Shree Industries",
  shortName: "Jai Shree Industries",
  parent: "Jai Shree Group",
  /**
   * Sentence form, used in schema and as a fallback description.
   *
   * Filtration came out in December 2026: the plant stopped offering demister
   * pads, so every line that sold them had to go with it rather than linger
   * and collect enquiries nobody can fill.
   */
  tagline: "Perforated sheet & expanded metal, built to your drawing.",
  /** Sits under the logo, in the header. The company's own motto. */
  motto: "Accept challenges · Develop · Achieve",
  /** What we actually sell, for the header's second line and meta copy. */
  line: "Perforated Sheet & Expanded Metal · Mumbai",
  /**
   * Canonical host, and it must match what Vercel actually serves.
   *
   * The project has `www.jaishreeind.com` as its primary domain and 308s the
   * apex to it, so canonicals, the sitemap and OG URLs all have to carry the
   * `www.` — a canonical that points at a redirect is a signal we do not want
   * to send. To move to the bare apex instead, make `jaishreeind.com` primary
   * in Vercel (reversing the redirect) and change these two lines together.
   */
  domain: "www.jaishreeind.com",
  url: "https://www.jaishreeind.com",
  /** Bare form, for print and anywhere a human reads it. */
  brandDomain: "jaishreeind.com",
  established: 1985,
  groupEstablished: 1970,
  groupSite: "https://www.jaishreegroup.com",
} as const;

export const credentials = {
  iso: "ISO 9001:2015",
  gst: "27ACLPJ5081F1ZI",
  iec: "0304084174",
} as const;

export const contact = {
  /** Listed first, and the number already printed on existing material. */
  phonePrimary: "+919320204154",
  phonePrimaryDisplay: "+91 93202 04154",
  phoneSecondary: "+918169765872",
  phoneSecondaryDisplay: "+91 81697 65872",
  /**
   * Which number the WhatsApp buttons open. Both lines take calls and
   * WhatsApp, so this is a routing choice, not a property of the number —
   * never label it on the page as "the WhatsApp number", because that tells
   * a reader the other one cannot take a message. Change it here and it
   * changes in the footer, the floating button, the pattern designer, the
   * quote form and the printed spec sheets at once.
   */
  whatsapp: "918169765872",
  /** Domain email — the one to put on print and in directory listings. */
  email: "info@jaishreeind.com",
  /** Also monitored. Listed on the contact page, not used for links. */
  emailsAlt: ["jaishreejaliwala@gmail.com", "kritjangid1011@gmail.com"],
} as const;

export type Unit = {
  name: string;
  role: string;
  address: string[];
  /** The city as the postal address and the GST registration give it. */
  city: string;
  region: string;
  pincode: string;
  gst?: string;
  mapQuery: string;
  primary?: boolean;
};

/**
 * The plant. One address, confirmed by the client in November 2026.
 *
 * This was previously three entries — the Bhayandar plant plus a Masjid Bunder
 * trade counter and a Palghar unit. The site now presents the single
 * manufacturing address the business wants enquiries sent to, so the array has
 * one member. It stays an array because the layout's LocalBusiness schema, the
 * contact page and the footer all map over it, and a second address can be
 * added back here alone.
 *
 * Spelling: the site uses "Bhayandar" throughout, including the indexed URL
 * /mumbai/bhayandar. `mapQuery` keeps the client's own "Bhayander" wording
 * because that is the string verified to drop the Google Maps pin in the right
 * place — it is a lookup key, never shown to a reader.
 *
 * City: the postal address reads Thane, not Mumbai. Bhayandar East sits in
 * Mira-Bhayandar, Thane district, inside the Mumbai Metropolitan Region, so
 * both are true — but only one belongs in an address block. This has to match
 * the GST registration and the Google Business Profile letter for letter, or
 * the listing and the site disagree about where the company is. The Mumbai
 * positioning lives in the copy and the /mumbai pages, which is where a claim
 * about a region belongs.
 */
export const units: Unit[] = [
  {
    name: "Jai Shree Industries",
    role: "Manufacturing plant",
    address: [
      "L-8/9/11, Swastik Industrial Estate",
      "Behind Gaurav Dharam Kanta, Sonam Sagar",
      "Indira Nagar, Bhayandar East",
    ],
    city: "Mira Bhayandar",
    region: "Maharashtra",
    pincode: "401105",
    gst: credentials.gst,
    /* Left on the older wording deliberately: this exact string is the one
       verified to drop the pin on the right estate. It is a geocoding key,
       not an address — worth re-checking against the pin before changing. */
    mapQuery:
      "L-9, Swastik Industrial Estate, Behind Gaurav Dharam Kanta, Bhayander East, Mumbai- 401105",
    primary: true,
  },
];

/** Published manufacturing limits — also drive the Pattern Designer's checks. */
export const capabilities = {
  /**
   * One stated maximum for perforation: 14 mm, punched.
   *
   * The laser figure is the same thickness, not a higher one — it earns its
   * place on the site because it has no minimum hole-to-thickness rule, so
   * it is how a small hole in thick plate gets cut. Do not reintroduce copy
   * that reads "above X we move to the laser"; above 14 mm the part has to
   * be split or made another way.
   */
  maxPunchThickness: 14, // mm
  maxLaserThickness: 14, // mm
  maxSheetWidth: 2200, // mm
  maxSheetLength: 4000, // mm
  maxExpandedThickness: 6, // mm
  minHoleRule: "Hole diameter must be at least the sheet thickness",
} as const;

/**
 * Default enquiry text.
 *
 * Lives here rather than in a client component: importing a plain value
 * from a "use client" module into a server component yields a client
 * reference proxy, not the string — which silently serialises into the
 * WhatsApp link as React internals.
 */
export const QUOTE_MESSAGE =
  "Hello Jai Shree Industries, I'd like a quote. My requirement:";

/** Pre-fills a WhatsApp enquiry. Tools pass a computed spec here. */
export function whatsappUrl(message?: string) {
  const text = message ?? `Hello Jai Shree Industries, I'd like a quote.`;
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
