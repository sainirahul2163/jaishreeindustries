/**
 * Single source of truth for company facts.
 * Verified against JaiShree Brochure-2022.pdf and IndiaMART/TradeIndia listings.
 * See ../../docs/00-RESEARCH-BRIEF.md
 */

export const site = {
  name: "Jai Shree Industries",
  shortName: "Jai Shree Industries",
  parent: "Jai Shree Group",
  tagline: "Architectural metal & filtration media, built to your drawing.",
  domain: "jaishreeindustries.co",
  url: "https://jaishreeindustries.co",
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
  /** The number enquiries should land on — WhatsApp and calls alike. */
  phonePrimary: "+919320204154",
  phonePrimaryDisplay: "+91 93202 04154",
  phoneSecondary: "+918181815592",
  phoneSecondaryDisplay: "+91 81818 15592",
  whatsapp: "919320204154",
  email: "inder@jaishreegroup.in",
  emailAlt: "inderjangid@gmail.com",
} as const;

export type Unit = {
  name: string;
  role: string;
  address: string[];
  city: string;
  pincode: string;
  gst?: string;
  mapQuery: string;
  primary?: boolean;
};

export const units: Unit[] = [
  {
    name: "Jai Shree Industries",
    role: "Manufacturing plant",
    address: [
      "Factory L-8, L-9, L-11",
      "Swastik Industrial Estate, Goddev Road",
      "Near Phatak, Behind Gaurav Dharam Kanta",
      "Bhayandar East",
    ],
    city: "Mumbai",
    pincode: "401105",
    gst: credentials.gst,
    mapQuery:
      "Swastik Industrial Estate, Goddev Road, Bhayandar East, Mumbai 401105",
    primary: true,
  },
  {
    name: "Jai Shree Filtration",
    role: "Trade counter & filtration",
    address: [
      "Shop No. 80-B, Ground Floor",
      "Keshavji Jadhavji Building, 24/26",
      "Khadak Street, Near Satkar Hotel",
      "Masjid Bunder Road",
    ],
    city: "Mumbai",
    pincode: "400009",
    gst: "27AAHPJ7800J1ZM",
    mapQuery: "Khadak Street, Masjid Bunder, Mumbai 400009",
  },
  {
    name: "Jai Shree Perforator",
    role: "Palghar unit",
    address: [
      "2, Marudhar Estate",
      "Village Aliyali, Next to Tembhode Village",
      "New Satpati Road",
    ],
    city: "Palghar West",
    pincode: "401404",
    mapQuery: "New Satpati Road, Aliyali, Palghar West, Maharashtra",
  },
];

/** Published manufacturing limits — also drive the Pattern Designer's checks. */
export const capabilities = {
  maxPunchThickness: 12, // mm
  maxLaserThickness: 14, // mm
  maxSheetWidth: 2200, // mm
  maxSheetLength: 4000, // mm
  maxExpandedThickness: 6, // mm
  minHoleRule: "Hole diameter must be at least the sheet thickness",
} as const;

export type ProductLine = {
  slug: string;
  name: string;
  blurb: string;
  items: string[];
  buyer: string;
  signature: { label: string; value: string };
};

export const productLines: ProductLine[] = [
  {
    slug: "facade-architectural",
    name: "Facade & Architectural",
    blurb:
      "Perforated aluminium facades, jali, ceiling mesh and decorative panels — specified by open area, not by catalogue number.",
    items: [
      "Perforated aluminium facade",
      "Expanded metal jali",
      "Ceiling & acoustic mesh",
      "Decorative panels",
      "Screens & partitions",
      "Balustrade infill",
    ],
    buyer: "Architects, facade consultants, interior contractors",
    signature: { label: "Open area", value: "5–80%" },
  },
  {
    slug: "filtration-media",
    name: "Filtration Media",
    blurb:
      "Demister pads, filter screens and strainer baskets. Knitted wire mesh in SS 316L, Monel and copper for separation duty.",
    items: [
      "Demister pads (knitted mesh)",
      "Filter & strainer screens",
      "Vibrating screen cloth",
      "Strainer baskets",
      "Perforated cylinders",
    ],
    buyer: "Process engineers, EPC contractors, pharma & petrochemical",
    signature: { label: "Droplet removal", value: "≥ 99% @ 5µm" },
  },
  {
    slug: "specialty-alloys",
    name: "Specialty Alloys & Fine Perforation",
    blurb:
      "Monel, SS 316L, titanium, copper and brass — perforated to tolerances that hold across a production run.",
    items: [
      "Monel 400",
      "SS 316 / 316L",
      "SS 304",
      "Copper & brass",
      "Fine perforation below 1mm",
      "Dimple, capsule & oblong holes",
    ],
    buyer: "OEMs, exporters, equipment builders",
    signature: { label: "Minimum hole", value: "0.5 mm" },
  },
  {
    slug: "custom-to-drawing",
    name: "Custom to Drawing",
    blurb:
      "Embossed plates, de-stoners, huller and herringbone screens, test sieves. Send a drawing; we will tell you if we can make it.",
    items: [
      "Embossed plates",
      "Dimple / de-stoners",
      "Huller screens",
      "Herringbone screens",
      "Perforated test sieves",
      "Ladder sheets, coils & rolls",
    ],
    buyer: "Anyone with a drawing",
    signature: { label: "Max sheet", value: "2200 × 4000 mm" },
  },
];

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
