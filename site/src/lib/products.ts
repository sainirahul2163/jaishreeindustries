/**
 * Detailed product-line content.
 * Specifications and material lists are from JaiShree Brochure-2022.pdf.
 * Product names verified against the unit's own IndiaMART listings.
 */

export type SpecRow = { label: string; value: string; note?: string };
export type Faq = { q: string; a: string };

export type ProductDetail = {
  slug: string;
  /** Short heading used in nav and cards */
  name: string;
  /** Page <h1> */
  heading: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  /** Two or three paragraphs of genuine substance */
  body: string[];
  items: { name: string; note: string }[];
  specs: SpecRow[];
  materials: string[];
  applications: string[];
  faqs: Faq[];
  /** Hole patterns relevant to this line, keyed to HolePattern ids */
  patterns?: string[];
};

export const productDetails: Record<string, ProductDetail> = {
  "facade-architectural": {
    slug: "facade-architectural",
    name: "Facade & Architectural",
    heading: "Perforated facade, jali & ceiling mesh",
    metaTitle: "Perforated Aluminium Facade & Expanded Metal Jali — Mumbai",
    metaDescription:
      "Perforated aluminium facade panels, expanded metal jali, ceiling mesh and decorative screens from Bhayandar, Mumbai. Specified by open area. ISO 9001:2015.",
    lead: "Panels specified by open area, not by catalogue number. Aluminium facades, expanded jali, ceiling mesh and decorative screens, made to the elevation you send us.",
    body: [
      "Architectural perforation is a daylight problem before it is a metal problem. The open area you choose decides how much light passes, how much the facade is seen through, and how much solar gain the building takes. We would rather talk about that than about hole sizes.",
      "Aluminium dominates this work for one reason — at 2,700 kg/m³ it is roughly a third the weight of steel, which keeps the supporting structure light. It also anodises well, so colour is durable rather than painted on. For interior screens and ceilings, mild steel powder-coated is usually the cheaper answer.",
      "We perforate the sheet, and we also shear, bend and level it in-house. That matters here more than elsewhere: a facade panel that arrives bowed cannot be installed, and high open-area sheets bow readily. Bow control is a specialisation of this plant.",
    ],
    items: [
      { name: "Perforated aluminium facade", note: "Ventilated facades and rainscreen panels, anodised or powder-coated" },
      { name: "Expanded metal jali", note: "Diamond, square and hexagonal mesh for screens and balustrades" },
      { name: "Ceiling & acoustic mesh", note: "Fine perforation over acoustic backing" },
      { name: "Decorative panels", note: "Ornamental and custom patterns to drawing" },
      { name: "Screens & partitions", note: "Interior dividers and privacy screens" },
      { name: "Balustrade infill", note: "Perforated and expanded infill panels" },
      { name: "Sunshades & louvres", note: "Solar shading elements" },
      { name: "Signage backing", note: "Perforated backing panels" },
    ],
    specs: [
      { label: "Open area range", value: "5 – 80%", note: "Above 60% expect bow; we level in-house" },
      { label: "Maximum panel size", value: "2200 × 4000 mm", note: "Width × length" },
      { label: "Aluminium thickness", value: "0.5 – 6 mm", note: "1.5–3 mm typical for facade" },
      { label: "Expanded metal thickness", value: "up to 6 mm" },
      { label: "Expanded standard widths", value: "900, 1250, 1500 mm", note: "Custom lengths and coil available" },
      { label: "Minimum hole", value: "= sheet thickness", note: "A 3 mm panel takes a 3 mm hole, not smaller" },
      { label: "Finishes", value: "Anodising, powder coat, mill" },
    ],
    materials: ["Aluminium", "SS 304", "SS 316", "Mild Steel", "Copper", "Brass"],
    applications: [
      "Ventilated facades and rainscreens",
      "Car park screening",
      "Balcony and balustrade infill",
      "Ceiling systems and soffits",
      "Interior partitions and privacy screens",
      "Solar shading and louvres",
    ],
    faqs: [
      {
        q: "What open area should I specify for a facade?",
        a: "It depends what the facade is for. 30–40% is the usual range for a screen that still reads as solid from outside while giving reasonable daylight behind. Below 20% it reads as a solid panel; above 50% it reads as a mesh and will bow unless levelled. Tell us the daylight and privacy you want and we will suggest a pattern.",
      },
      {
        q: "Can you match a pattern from an architect's drawing?",
        a: "Yes. Send the drawing as DXF or PDF. If the pattern is outside our tooling, we will say so and propose the nearest pattern we can actually make rather than quoting something we cannot deliver.",
      },
      {
        q: "Aluminium or steel for an exterior facade?",
        a: "Aluminium, in almost every case. It is about a third the weight, which lightens the support structure, and it anodises for a durable finish. Steel is the better answer for interior screens where cost matters more than weight.",
      },
      {
        q: "Do you supply anodised or powder-coated panels?",
        a: "Both. Anodising applies to aluminium only and is harder than paint. Powder coating comes in any RAL shade and suits both aluminium and mild steel. Coating is applied after perforation so cut edges are covered.",
      },
    ],
    patterns: ["round60", "round45", "squareStag", "hexStag", "ornamental"],
  },

  "filtration-media": {
    slug: "filtration-media",
    name: "Filtration Media",
    heading: "Demister pads, screens & filtration media",
    metaTitle: "Demister Pad Manufacturer Mumbai | Filter Screens & Wire Mesh",
    metaDescription:
      "Knitted wire mesh demister pads, filter screens, strainer baskets and vibrating screen cloth in SS 316L, Monel and copper. Bhayandar, Mumbai. ISO 9001:2015.",
    lead: "Knitted wire mesh demister pads, filter and strainer screens, vibrating screen cloth. Separation duty in SS 316L, Monel and copper.",
    body: [
      "Filtration is where this unit started — the sister company at Masjid Bunder is still called Jai Shree Filtration. A demister pad is a deceptively simple product: knitted wire mesh, compressed to a density, in a thickness. Get the density and wire diameter wrong and it either floods or passes droplets.",
      "Pad selection follows the Souders–Brown relation, which sets the maximum gas velocity for a given liquid and gas density. Run below that velocity and the pad separates; run above it and liquid re-entrains and carries over. Vessel diameter, operating pressure and service all feed into it.",
      "Material matters more here than in most of our work. Chloride and amine streams need 316L, not 304. Seawater and acid service usually need Monel. We would rather ask about the stream than quote the cheapest alloy.",
    ],
    items: [
      { name: "Demister pads", note: "Knitted wire mesh, plain and corrugated weave" },
      { name: "Filter & strainer screens", note: "Perforated and mesh screens to drawing" },
      { name: "Vibrating screen cloth", note: "Crimped and woven mesh for screening duty" },
      { name: "Strainer baskets", note: "Fabricated perforated baskets" },
      { name: "Perforated cylinders", note: "Rolled and welded filter elements" },
      { name: "Wire mesh", note: "Plain, twill and crimped weave" },
    ],
    specs: [
      { label: "Demister pad width", value: "25 – 600 mm", note: "Custom sizes on request" },
      { label: "Pad thickness", value: "100 / 150 / 200 / 250 / 300 mm", note: "150 mm is the usual default" },
      { label: "Pad density", value: "80 / 112 / 144 / 192 kg/m³" },
      { label: "Wire diameter", value: "0.15 / 0.23 / 0.28 mm" },
      { label: "Weave types", value: "Plain, corrugated" },
      { label: "Typical efficiency", value: "> 99% at ≥ 5 µm", note: "Depends on velocity and pad selection" },
      { label: "Mesh weaves", value: "Plain, twill, crimped" },
    ],
    materials: ["SS 316", "SS 304", "Monel", "Copper", "Aluminium", "GI"],
    applications: [
      "Vapour–liquid separators and knock-out drums",
      "Refinery and petrochemical columns",
      "Amine and glycol contactors",
      "Pharmaceutical process vessels",
      "Evaporators and scrubbers",
      "Water and effluent treatment",
    ],
    faqs: [
      {
        q: "How do I size a demister pad?",
        a: "Start from the Souders–Brown equation: V_max = K × √((ρ_liquid − ρ_gas) / ρ_gas). For a standard horizontal pad with vertical flow, K is about 0.107 m/s. Operate below that velocity. Send us vessel diameter, gas and liquid densities and the service, and we will size it — or use the selector tool when it launches.",
      },
      {
        q: "SS 304 or SS 316L for a demister pad?",
        a: "316L wherever chlorides or amines are present, which covers most refinery and coastal service. The molybdenum in 316 resists pitting that would perforate 304. For clean hydrocarbon service at moderate temperature, 304 is usually sufficient and cheaper.",
      },
      {
        q: "Can you supply pads in segments for a manhole?",
        a: "Yes. Pads above roughly 1200 mm diameter will not pass through a standard manhole, so we supply them in segments with an overlap. Tell us the manhole diameter and we will work out the segment count.",
      },
      {
        q: "What pressure drop should I expect?",
        a: "A clean 150 mm pad at normal design velocity typically runs around 2 mbar. It rises as the pad fouls. If low pressure drop is critical, a thinner pad at lower density is the usual answer, at some cost in efficiency.",
      },
    ],
  },

  "specialty-alloys": {
    slug: "specialty-alloys",
    name: "Specialty Alloys & Fine Perforation",
    heading: "Specialty alloys & fine perforation",
    metaTitle: "SS 316 & Monel Perforated Sheet Manufacturer — Mumbai",
    metaDescription:
      "Monel, SS 316L, titanium, copper and brass perforated sheets. Fine perforation from 0.5 mm, dimple, capsule and oblong holes. Bhayandar, Mumbai.",
    lead: "Monel, SS 316L, titanium, copper and brass — perforated to tolerances that hold across a production run, in hole forms most plants will not quote.",
    body: [
      "Most perforation shops in Mumbai run mild steel and 304. This unit also runs Monel, 316L, titanium, copper and brass, in hole forms — dimple, capsule, oblong, hexagonal — that need dedicated tooling rather than a stock punch.",
      "Fine perforation is its own discipline. Below about 1 mm the tooling is specialist, the feed is slower, and the web between holes becomes the limiting factor rather than the hole itself. We will quote it, but we will also tell you when a mesh would do the same job for less.",
      "The group has had an import-export code since well before it was fashionable, and material test certificates are handled in-house. For OEMs and exporters that documentation is usually the deciding factor, not the price per sheet.",
    ],
    items: [
      { name: "Monel 400", note: "Seawater and acid service, slot and round hole" },
      { name: "SS 316 / 316L", note: "Chloride and pharmaceutical duty" },
      { name: "SS 304", note: "General stainless perforation" },
      { name: "Copper & brass", note: "Decorative and electrical applications" },
      { name: "Titanium", note: "Aggressive chemical service" },
      { name: "Fine perforation", note: "From 0.5 mm hole diameter" },
      { name: "Dimple & capsule holes", note: "Formed and slot perforation" },
      { name: "Oblong & hexagonal", note: "Staggered and straight-line layouts" },
    ],
    specs: [
      { label: "Minimum hole diameter", value: "0.5 mm", note: "Specialist tooling, longer lead time" },
      { label: "Maximum punch thickness", value: "12 mm" },
      { label: "Maximum laser thickness", value: "14 mm" },
      { label: "Hole-to-thickness rule", value: "hole ≥ thickness", note: "Governs what is punchable" },
      { label: "Maximum sheet size", value: "2200 × 4000 mm" },
      { label: "Hole forms", value: "Round, square, hex, slot, oblong, capsule, dimple" },
      { label: "Documentation", value: "Material test certificates", note: "IEC 0304084174 held in-house" },
    ],
    materials: ["Monel", "SS 316", "SS 304", "Titanium", "Copper", "Brass", "Aluminium"],
    applications: [
      "Process equipment internals",
      "Heat exchanger and condenser screens",
      "Marine and offshore components",
      "Speaker grilles and instrument panels",
      "Sugar and food machinery screens",
      "Export OEM components",
    ],
    faqs: [
      {
        q: "What is the smallest hole you can punch?",
        a: "0.5 mm, but the governing rule is that hole diameter must be at least the sheet thickness. So 0.5 mm holes need sheet of 0.5 mm or thinner. On a 3 mm plate the minimum hole is 3 mm. Our pattern designer checks this as you type.",
      },
      {
        q: "Do you supply material test certificates?",
        a: "Yes, for alloy work where it is normally required — Monel, 316L, titanium. We have held an import-export code (IEC 0304084174) for years and handle export documentation in-house.",
      },
      {
        q: "Why is Monel specified instead of 316L?",
        a: "Seawater and hydrofluoric acid. Monel is a nickel-copper alloy that resists both where even 316L pits and fails. It costs considerably more, so it is specified when the service genuinely demands it — most often in marine and offshore demister pads.",
      },
      {
        q: "Can you hold a tolerance across a production run?",
        a: "Yes — that is what CNC perforation is for. Tell us the tolerance the drawing calls for and we will confirm whether we can hold it before quoting rather than after.",
      },
    ],
    patterns: ["round60", "straightRound", "squareStag", "hexStag", "sideSlot", "endSlot"],
  },

  "custom-to-drawing": {
    slug: "custom-to-drawing",
    name: "Custom to Drawing",
    heading: "Custom perforation to drawing",
    metaTitle: "Custom Perforated Components & Screens to Drawing — Mumbai",
    metaDescription:
      "Embossed plates, dimple de-stoners, huller screens, herringbone screens, perforated test sieves and ladder sheets made to drawing. Bhayandar, Mumbai.",
    lead: "Embossed plates, de-stoners, huller and herringbone screens, test sieves, ladder sheets. Send a drawing — we will tell you plainly whether we can make it.",
    body: [
      "This is the line that does not fit a catalogue. Embossed plates, dimple de-stoners, huller screens, herringbone screens, perforated test sieves — mostly for sugar, food processing and mineral handling, mostly one-off or small batch, almost always from a drawing rather than a part number.",
      "It is also the line where an honest no is worth most. A plant that quotes everything and then discovers the tooling will not hold it wastes a month of your schedule. We check feasibility against our own limits first — maximum 12 mm punching, 14 mm laser, hole diameter at least the sheet thickness, sheet up to 2200 × 4000 mm — and say so before quoting.",
      "The research and development team develops dies and tooling for jobs that do not have any. That is slower and costs more, but it is the reason this unit still takes work the volume plants turn down.",
    ],
    items: [
      { name: "Embossed plates", note: "Raised and formed patterns" },
      { name: "Dimple plates / de-stoners", note: "Grain and mineral separation" },
      { name: "Huller screens", note: "Rice and grain hulling" },
      { name: "Herringbone screens", note: "Sugar and process screening" },
      { name: "Perforated test sieves", note: "Round, square, oblong, hex and conical holes" },
      { name: "Ladder sheets", note: "Anti-slip walkway and stair treads" },
      { name: "Perforated coils & rolls", note: "Coil-to-coil and coil-to-piece" },
      { name: "Cable trays", note: "Perforated tray and accessories" },
    ],
    specs: [
      { label: "Maximum punch thickness", value: "12 mm", note: "Above this we move to laser" },
      { label: "Maximum laser thickness", value: "14 mm", note: "Fibre laser, any drawing" },
      { label: "Maximum sheet size", value: "2200 × 4000 mm" },
      { label: "Hole-to-thickness rule", value: "hole ≥ thickness" },
      { label: "Hole shapes", value: "Round, square, rectangular, oblong, hex, conical" },
      { label: "In-house finishing", value: "Shearing, bending, levelling" },
      { label: "Drawing formats", value: "DXF, PDF, or a photographed sketch" },
    ],
    materials: ["SS 304", "SS 316", "Mild Steel", "GI", "Aluminium", "Brass", "Copper"],
    applications: [
      "Sugar mills and refineries",
      "Rice and grain processing",
      "Mineral and stone handling",
      "Walkways, stair treads and platforms",
      "Cable management",
      "Machine guards and enclosures",
    ],
    faqs: [
      {
        q: "What drawing formats do you accept?",
        a: "DXF and PDF are ideal. A clear photograph of a dimensioned hand sketch is genuinely fine for simpler jobs — plenty of our work starts that way. Send it on WhatsApp or by email.",
      },
      {
        q: "Will you make a one-off?",
        a: "Yes. One-off and small-batch work is a large part of this line. Where no tooling exists, our R&D team develops the die — that costs more and takes longer, and we will tell you both figures before you commit.",
      },
      {
        q: "How do I know if my design is manufacturable?",
        a: "The three rules that catch most designs: we punch to 12 mm (laser to 14 mm), hole diameter must be at least the sheet thickness, and the web between holes should be at least 0.7 times the thickness or the tooling breaks. Our pattern designer checks all three live.",
      },
      {
        q: "Do you do the bending and finishing too?",
        a: "Yes — shearing, bending and precision levelling are in-house. That matters for perforated work because high open-area sheets bow during perforation, and bow control is a specialisation of this plant.",
      },
    ],
    patterns: ["round60", "squareStag", "straightSquare", "sideSlot", "straightRect", "endSlot"],
  },
};

export const productSlugs = Object.keys(productDetails);
