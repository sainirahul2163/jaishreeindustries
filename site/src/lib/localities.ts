/**
 * Mumbai-region locality pages.
 *
 * One page per locality rather than locality × product. Forty thin
 * permutations would be a liability; eight pages that say something true
 * about each area are an asset. Every entry carries a real industrial
 * character, a real distance from the Bhayandar plant, and the product mix
 * that area genuinely asks for.
 *
 * Distances are approximate road distances from Bhayandar East.
 */

import type { Faq } from "./products";

export type Locality = {
  slug: string;
  name: string;
  district: string;
  distanceKm: number;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  /** What this area actually does industrially */
  character: string[];
  /** The product mix this area typically orders */
  demand: { item: string; why: string }[];
  /** Honest logistics from the Bhayandar plant */
  logistics: string;
  sectors: string[];
  relatedProducts: string[];
  faqs: Faq[];
};

export const localities: Locality[] = [
  {
    slug: "bhayandar",
    name: "Bhayandar",
    district: "Mira-Bhayandar, Thane",
    distanceKm: 0,
    metaTitle: "Perforated Sheet Manufacturer in Bhayandar — Jai Shree Industries",
    metaDescription:
      "Perforated sheet, expanded metal jali and demister pads made in Bhayandar East since 1985. Factory L-8, L-9 and L-11, Swastik Industrial Estate. ISO 9001:2015.",
    lead: "This is where the plant is. Three bays of Swastik Industrial Estate on Goddev Road, perforating metal since 1985.",
    character: [
      "Mira-Bhayandar's industrial estates carry a dense cluster of small and medium fabrication, engineering and packaging units",
      "Swastik Industrial Estate itself is a working estate of sheet-metal and light engineering workshops",
      "Proximity to the Western Express Highway and the Western Railway freight corridor makes it a practical despatch point for the whole northern belt",
    ],
    demand: [
      { item: "Perforated sheet, cut to size", why: "Local fabricators collecting directly from the plant" },
      { item: "Expanded metal jali", why: "Builders and contractors across Mira Road and Bhayandar" },
      { item: "Machine guards and enclosures", why: "The surrounding engineering workshops" },
      { item: "Architectural screens", why: "Residential development across Mira-Bhayandar" },
    ],
    logistics:
      "Collection from the plant is straightforward and often same-day for stock sizes. We are on Goddev Road behind Gaurav Dharam Kanta, a few minutes from Bhayandar station.",
    sectors: ["Fabrication", "Construction", "Light engineering", "Packaging"],
    relatedProducts: ["facade-architectural", "custom-to-drawing"],
    faqs: [
      {
        q: "Can I visit the plant?",
        a: "Yes — we would prefer it for anything complicated. Call first so the right person is free, and bring the drawing or the worn part. Factory L-8, L-9 and L-11, Swastik Industrial Estate, Goddev Road, Bhayandar East.",
      },
      {
        q: "Do you sell small quantities locally?",
        a: "Yes. A single sheet is a perfectly reasonable order, and local fabricators collect from us regularly. Larger or custom work is quoted the same way regardless of quantity.",
      },
    ],
  },
  {
    slug: "vasai-virar",
    name: "Vasai & Virar",
    district: "Palghar",
    distanceKm: 15,
    metaTitle: "Perforated Sheet & Expanded Metal Supplier — Vasai, Virar",
    metaDescription:
      "Perforated sheet, expanded metal and fabrication screens delivered to Vasai, Virar and the Vasai East industrial belt from our Bhayandar plant, about 15 km away.",
    lead: "The Vasai East industrial belt is the nearest large concentration of fabrication and engineering work to our plant — close enough that delivery is routine rather than scheduled.",
    character: [
      "Vasai East carries one of the region's larger clusters of small-scale engineering, fabrication and chemical units",
      "A high density of job-work fabricators who buy perforated sheet as input rather than as a finished product",
      "Growing residential development across Vasai and Virar driving architectural and balustrade work",
    ],
    demand: [
      { item: "Perforated sheet in standard sizes", why: "Fabricators using it as stock input" },
      { item: "Expanded metal", why: "Grating, guards and infill panels" },
      { item: "Machine guards", why: "The engineering cluster" },
      { item: "Balustrade and railing infill", why: "Residential construction" },
    ],
    logistics:
      "About 15 km up the Western corridor from Bhayandar. Short enough that deliveries are usually next-day and often same-day for stock sizes.",
    sectors: ["Fabrication", "Engineering", "Chemicals", "Construction"],
    relatedProducts: ["facade-architectural", "custom-to-drawing"],
    faqs: [
      {
        q: "How quickly can you deliver to Vasai East?",
        a: "Next day is normal for stock sizes, and same-day is often possible if the enquiry comes in early. It is a short run from the plant, so delivery is rarely the constraint — production is.",
      },
      {
        q: "Do you supply cut-to-size sheet for job work?",
        a: "Yes, and it is a large part of what we do for this belt. Shearing is in-house, so sheet arrives at the size you actually need rather than full size to be cut again.",
      },
    ],
  },
  {
    slug: "palghar-boisar",
    name: "Palghar & Boisar",
    district: "Palghar",
    distanceKm: 55,
    metaTitle: "Perforated Screens & Filtration for Tarapur MIDC — Palghar, Boisar",
    metaDescription:
      "Perforated screens, filter elements and demister pads in SS 316L for chemical and pharmaceutical plants at Tarapur MIDC, Boisar and Palghar. Group unit in Palghar West.",
    lead: "Tarapur MIDC is one of Maharashtra's heaviest concentrations of chemical and pharmaceutical manufacturing — and the group has its own unit in Palghar West.",
    character: [
      "Tarapur MIDC at Boisar holds a dense cluster of chemical, dyestuff, pharmaceutical and engineering plants",
      "Process plant means process internals: screens, filter elements, demister pads and strainer baskets",
      "Corrosive duty is the norm rather than the exception, which pushes material selection toward 316L and above",
    ],
    demand: [
      { item: "Demister pads", why: "Separators and scrubber vessels across the chemical belt" },
      { item: "Filter and strainer screens", why: "Process filtration in chemical and pharma plants" },
      { item: "SS 316L perforated plate", why: "Corrosive streams where 304 would pit" },
      { item: "Perforated baskets and cylinders", why: "Centrifuges, dryers and filtration vessels" },
    ],
    logistics:
      "About 55 km north of Bhayandar, and the group operates Jai Shree Perforator at Marudhar Estate, Aliyali, on the New Satpati Road in Palghar West — so there is a presence in the district as well as delivery into it.",
    sectors: ["Chemicals", "Pharmaceutical", "Engineering", "Textiles"],
    relatedProducts: ["filtration-media", "specialty-alloys"],
    faqs: [
      {
        q: "Do you have a unit near Tarapur?",
        a: "Yes — Jai Shree Perforator at 2, Marudhar Estate, Village Aliyali, New Satpati Road, Palghar West. The Bhayandar plant handles manufacture; the Palghar unit serves the northern belt.",
      },
      {
        q: "Which grade for a Tarapur chemical plant?",
        a: "Usually 316L, and often higher. Most streams in that belt carry chlorides or aggressive chemistry that would pit 304. Send the stream composition with the enquiry and we will recommend rather than guess.",
      },
    ],
  },
  {
    slug: "thane",
    name: "Thane",
    district: "Thane",
    distanceKm: 25,
    metaTitle: "Perforated Metal Supplier in Thane — Wagle Estate & Around",
    metaDescription:
      "Perforated sheet, expanded metal and custom screens for Wagle Estate and the Thane engineering belt, delivered from our Bhayandar plant about 25 km away.",
    lead: "Wagle Estate and the surrounding belt hold a long-established mix of engineering, electrical and packaging manufacture — steady, specification-driven work.",
    character: [
      "Wagle Industrial Estate is one of the region's oldest planned industrial areas, with a broad engineering and electrical base",
      "Substantial commercial and residential redevelopment across Thane driving architectural and interior work",
      "A mix of OEM manufacture and job-work fabrication, so both repeat orders and one-offs",
    ],
    demand: [
      { item: "Machine guards and enclosures", why: "The engineering and electrical base" },
      { item: "Perforated sheet to drawing", why: "OEM components and panels" },
      { item: "Cable trays", why: "Electrical contracting" },
      { item: "Architectural screens and ceiling mesh", why: "Commercial fit-out and redevelopment" },
    ],
    logistics:
      "About 25 km from the plant via the Ghodbunder Road corridor. Deliveries are routine; schedule a day ahead for anything sizeable.",
    sectors: ["Engineering", "Electrical", "Packaging", "Construction"],
    relatedProducts: ["custom-to-drawing", "facade-architectural"],
    faqs: [
      {
        q: "Do you supply perforated cable trays?",
        a: "Yes — perforated tray and accessories are long-standing group products, and electrical contracting across Thane is a regular source of that work.",
      },
      {
        q: "Can you work to an OEM drawing for repeat orders?",
        a: "Yes. CNC perforation holds the pattern consistently across runs, which is what repeat OEM supply needs. Once a part is established, subsequent orders reference the same drawing.",
      },
    ],
  },
  {
    slug: "navi-mumbai",
    name: "Navi Mumbai",
    district: "Thane",
    distanceKm: 45,
    metaTitle: "Perforated Sheet Supplier in Navi Mumbai — Turbhe, Rabale, MIDC",
    metaDescription:
      "Perforated sheet, expanded metal and process screens for the Turbhe, Rabale and Mahape MIDC belt in Navi Mumbai, supplied from our Bhayandar plant.",
    lead: "The Turbhe–Rabale–Mahape corridor is a planned engineering belt with a strong OEM and electronics presence — drawing-led work with tolerances that matter.",
    character: [
      "TTC Industrial Area across Turbhe, Rabale and Mahape is among the largest planned industrial zones in the region",
      "Strong engineering, electronics, packaging and pharmaceutical presence",
      "Proximity to JNPT makes it a natural base for export-oriented manufacture",
    ],
    demand: [
      { item: "Precision perforated components", why: "OEM and electronics manufacture" },
      { item: "Speaker grilles and vent panels", why: "Electronics and appliance assembly" },
      { item: "Process screens in 316L", why: "Pharmaceutical and chemical units" },
      { item: "Perforated sheet for export packing", why: "Export-oriented manufacture near JNPT" },
    ],
    logistics:
      "About 45 km from Bhayandar, across the Thane–Belapur corridor. Worth consolidating into a single despatch rather than running part loads.",
    sectors: ["Engineering", "Electronics", "Pharmaceutical", "Export"],
    relatedProducts: ["specialty-alloys", "custom-to-drawing"],
    faqs: [
      {
        q: "Can you hold a tolerance for OEM supply?",
        a: "Yes. Put the tolerance on the drawing and we will confirm we can hold it before quoting. CNC perforation holds hole position and size well across a production run, which is what repeat OEM work depends on.",
      },
      {
        q: "Do you supply for export consignments?",
        a: "Yes — we hold import-export code 0304084174 and handle documentation in-house. Tell us the destination and any certification your buyer requires at enquiry stage.",
      },
    ],
  },
  {
    slug: "taloja",
    name: "Taloja",
    district: "Raigad",
    distanceKm: 65,
    metaTitle: "Process Screens & Demister Pads for Taloja MIDC — Mumbai",
    metaDescription:
      "SS 316L perforated screens, filter elements and knitted mesh demister pads for chemical and pharmaceutical plants at Taloja MIDC, supplied from Bhayandar, Mumbai.",
    lead: "Taloja MIDC is chemical and pharmaceutical territory, and the work that comes from it is almost entirely process internals in corrosion-resistant grades.",
    character: [
      "Taloja MIDC carries a heavy concentration of chemical, pharmaceutical and dyestuff manufacturing",
      "Process vessels mean separation and filtration duty — demister pads, screens, baskets and distributors",
      "Specification here is driven by stream chemistry rather than by cost, which pushes toward 316L, Monel and titanium",
    ],
    demand: [
      { item: "Demister pads", why: "Separators, scrubbers and knock-out drums" },
      { item: "SS 316L screens and plate", why: "Chloride-bearing and aggressive streams" },
      { item: "Perforated baskets", why: "Centrifuges and filtration vessels" },
      { item: "Monel and titanium components", why: "Where even 316L will not hold" },
    ],
    logistics:
      "About 65 km from the plant. For process work the lead time is normally set by material procurement and fabrication rather than by the delivery run.",
    sectors: ["Chemicals", "Pharmaceutical", "Dyestuffs", "Process plant"],
    relatedProducts: ["filtration-media", "specialty-alloys"],
    faqs: [
      {
        q: "Can you size a demister pad for our vessel?",
        a: "Yes. Send vessel diameter, gas velocity, and liquid and gas densities at operating conditions, and we will size it using the Souders–Brown method — or run it yourself on our demister selector first.",
      },
      {
        q: "Do you supply material test certificates?",
        a: "Yes, for alloy work where specification requires it. Request them with the order so they are prepared alongside the goods rather than chased afterwards.",
      },
    ],
  },
  {
    slug: "masjid-bunder",
    name: "Masjid Bunder",
    district: "Mumbai City",
    distanceKm: 45,
    metaTitle: "Perforated Sheet & Wire Mesh at Masjid Bunder — Jai Shree Filtration",
    metaDescription:
      "Jai Shree Filtration, Khadak Street, Masjid Bunder — the group's Mumbai trade counter for perforated sheet, wire mesh and filtration products. Since 1970.",
    lead: "Masjid Bunder is Mumbai's steel and hardware market, and the group's trade counter — Jai Shree Filtration — has been on Khadak Street for decades.",
    character: [
      "Khadak Street and the surrounding lanes form one of India's oldest and densest steel and hardware trading markets",
      "Buyers here want availability and a counter to walk into, not a lead time",
      "The trading arm serves contractors, traders and smaller fabricators across the island city",
    ],
    demand: [
      { item: "Perforated sheet in standard sizes", why: "Counter sales to contractors and traders" },
      { item: "Wire mesh and welded mesh", why: "General trade demand" },
      { item: "Expanded metal", why: "Fabricators and contractors across south Mumbai" },
      { item: "Filtration mesh", why: "The arm is named for it — knitted and woven mesh" },
    ],
    logistics:
      "Jai Shree Filtration is at Shop 80-B, Keshavji Jadhavji Building, 24/26 Khadak Street, near Satkar Hotel, Masjid Bunder Road, Mumbai 400009. Manufacture happens at Bhayandar; the counter handles trade supply.",
    sectors: ["Trading", "Contracting", "Fabrication", "Hardware"],
    relatedProducts: ["filtration-media", "facade-architectural"],
    faqs: [
      {
        q: "Is the Masjid Bunder unit a factory?",
        a: "No — it is the group's trade counter and filtration arm. Manufacturing happens at the Bhayandar plant. For custom or drawing-led work, the enquiry is best directed to Bhayandar.",
      },
      {
        q: "Can I buy a single sheet over the counter?",
        a: "Standard sizes are what the counter is for. Anything custom — specific hole pattern, material or size — is quoted from Bhayandar and made to order.",
      },
    ],
  },
  {
    slug: "andheri",
    name: "Andheri & western suburbs",
    district: "Mumbai Suburban",
    distanceKm: 30,
    metaTitle: "Architectural Perforated Metal — Andheri & Western Suburbs, Mumbai",
    metaDescription:
      "Perforated aluminium facade panels, ceiling mesh and decorative screens for architects, interior contractors and fit-out firms across Andheri and the western suburbs.",
    lead: "Andheri and the western suburbs are where the architects and fit-out contractors are — so the work from here is architectural rather than industrial.",
    character: [
      "Andheri MIDC holds light engineering and media production, but the dominant demand is commercial fit-out",
      "A heavy concentration of architectural practices, interior contractors and facade consultants across the western suburbs",
      "Commercial redevelopment along the Andheri–BKC corridor generating continuous facade and interior work",
    ],
    demand: [
      { item: "Perforated aluminium facade panels", why: "Commercial facades and rainscreens" },
      { item: "Ceiling and acoustic mesh", why: "Office and retail fit-out" },
      { item: "Decorative screens and partitions", why: "Interior contractors" },
      { item: "Expanded metal jali", why: "Balustrades, screens and feature walls" },
    ],
    logistics:
      "About 30 km from Bhayandar along the Western Express Highway. Fit-out work usually runs to a site programme, so we schedule despatch to the installation date rather than to stock availability.",
    sectors: ["Architecture", "Interior fit-out", "Commercial construction", "Retail"],
    relatedProducts: ["facade-architectural"],
    faqs: [
      {
        q: "Can you supply samples for client approval?",
        a: "Yes, and we would encourage it. Perforated metal is hard to judge from a render — the directional transparency and the way it reads in raking light only become clear at full size. Order a sample panel before committing a facade package.",
      },
      {
        q: "Which material for an exterior facade in Mumbai?",
        a: "Aluminium in most cases — about a third the weight of steel, and it anodises for a durable finish. If stainless is specified for an exterior elevation, make it 316 rather than 304; coastal salt air pits 304 over time.",
      },
    ],
  },
];

export const localitySlugs = localities.map((l) => l.slug);
