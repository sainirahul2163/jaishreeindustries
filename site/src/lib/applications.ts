/**
 * Sector pages. Each describes what that industry actually specifies and why,
 * rather than restating the product list with a different heading.
 */

import type { Faq } from "./products";

export type Application = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  body: string[];
  /** What this sector typically orders */
  typical: { item: string; detail: string }[];
  /** Specification points that matter in this sector specifically */
  watchFor: string[];
  materials: string[];
  relatedProducts: string[];
  faqs: Faq[];
};

export const applications: Application[] = [
  {
    slug: "architecture-facades",
    name: "Architecture & facades",
    metaTitle: "Perforated Metal for Facades — Mumbai",
    metaDescription:
      "Perforated aluminium facade panels, expanded jali and ceiling mesh for architects and facade contractors in Mumbai. Specified by open area.",
    lead: "Ventilated facades, jali screens, ceiling systems and balustrade infill — specified by open area and daylight rather than by part number.",
    body: [
      "Architectural perforation is really a daylight calculation. Open area governs how much light passes, how far the facade can be seen through, and how much solar gain the building takes. Everything else — hole shape, pitch, finish — follows from that decision.",
      "Mumbai adds two constraints that inland projects do not have. Salt air means exterior stainless should be specified as 316 rather than 304, and the monsoon means drainage behind a rainscreen matters as much as the panel itself. Aluminium dominates for weight: at roughly a third the density of steel it keeps the supporting structure light, and it anodises for a finish integral to the metal.",
      "The practical risk on facade work is bow. Removing 40% of a sheet leaves far less metal to resist the stresses perforation introduces, and a panel that arrives curved cannot be installed. Levelling is in-house here, which is why high open-area panels are quotable at all.",
    ],
    typical: [
      { item: "Rainscreen facade panels", detail: "1.5–3 mm aluminium, 30–40% open, anodised or powder-coated" },
      { item: "Car park screening", detail: "Higher open area for ventilation, often expanded metal" },
      { item: "Expanded metal jali", detail: "Diamond or hexagonal, interior and exterior screens" },
      { item: "Ceiling and soffit mesh", detail: "Fine perforation over acoustic backing" },
      { item: "Balustrade infill", detail: "Perforated or expanded panels to balustrade frames" },
      { item: "Solar shading louvres", detail: "Formed perforated elements" },
    ],
    watchFor: [
      "Specify open area, not just hole size — it is what governs daylight and the visual result",
      "Exterior stainless in coastal Mumbai should be 316, not 304",
      "Coating goes on after perforation, or cut edges are left bare",
      "Above 60% open area, allow for levelling in the programme",
      "Confirm the panel size against our 2200 × 4000 mm maximum before detailing",
    ],
    materials: ["Aluminium", "SS 316", "SS 304", "Mild Steel", "Brass"],
    relatedProducts: ["perforated-aluminium-facade-panel", "expanded-metal-jali", "perforated-ceiling-mesh", "decorative-perforated-screen"],
    faqs: [
      {
        q: "What open area gives good daylight without losing privacy?",
        a: "Between 30% and 40% is the usual compromise. It reads as a solid surface from outside in daylight while passing enough light to work behind. Below 20% the panel reads as solid; above 50% it reads as a mesh and will need levelling.",
      },
      {
        q: "Can you work from an architect's elevation drawing?",
        a: "Yes, as DXF or PDF. If the pattern falls outside our tooling we will say so and propose the nearest pattern we can actually make — before quoting, not after you have detailed around it.",
      },
      {
        q: "How are the panels fixed?",
        a: "We supply the perforated panel, and we shear, bend and form it in-house to your detail — returns, flanges and stiffeners included. The fixing system itself is normally the facade contractor's package.",
      },
    ],
  },
  {
    slug: "industrial-engineering",
    name: "Industrial & engineering",
    metaTitle: "Filter Screens, Strainer Baskets & Machine Guards — Mumbai",
    metaDescription:
      "Filter and strainer baskets, screening plates and machine guards in SS 316L, SS 304 and mild steel for process and engineering works across Mumbai.",
    lead: "Filter and strainer baskets, screening plates and machine guards for process plants and engineering works around Mumbai.",
    body: [
      "This is the work that keeps a plant running rather than the work that gets photographed. A strainer basket upstream of a pump, a screening plate on a classifier, a guard over a drive coupling — none of it is glamorous, and all of it stops production when it fails.",
      "Most of it arrives as a sample rather than a drawing. A basket comes in bent and blinded, and what matters is reading the part correctly: perforation size and pitch, sheet thickness, the rolled diameter, how the seam was joined, which way the burr faces. We measure the worn part and make the replacement to match, because a basket that is 2 mm out does not seat.",
      "Material follows the duty rather than the budget. Chlorides and wash-down mean 316L; dry abrasive screening is usually better served by thicker mild steel that can be replaced cheaply; guards are mild steel, expanded or perforated, powder coated so they survive the shop floor.",
    ],
    typical: [
      { item: "Filter and strainer baskets", detail: "Perforated and mesh-lined, rolled and welded to your dimensions" },
      { item: "Screening plates", detail: "Round, slot and oblong perforation in plate up to 14 mm" },
      { item: "Machine guards", detail: "Expanded metal and perforated panels, framed and coated" },
      { item: "Perforated cylinders", detail: "Rolled and seam-welded filter elements" },
      { item: "Support grids & walkways", detail: "Heavy perforated plate and expanded metal" },
    ],
    watchFor: [
      "Send the worn part if you have one — it beats a drawing for a replacement",
      "State the burr direction; on a screening plate it changes how the deck wears",
      "Give the rolled diameter and the seam detail, not just the flat size",
      "Chlorides or wash-down mean 316L; dry abrasive duty often suits thicker MS",
      "Say whether the guard needs a specific open area for ventilation or sight",
    ],
    materials: ["SS 316", "SS 304", "Mild steel", "GI"],
    relatedProducts: ["strainer-basket", "wire-mesh-filter-screen", "punching-plate", "custom-perforated-sheet"],
    faqs: [
      {
        q: "Can you copy a basket from the worn one?",
        a: "That is the usual way. Send the part and we measure hole size, pitch, thickness, rolled diameter, seam and burr direction, then make the replacement to match. A drawing from a machine manual often describes how it was specified rather than how it was actually made.",
      },
      {
        q: "What thickness can you perforate for screening plate?",
        a: "Up to 14 mm, punched or laser cut. Punched work needs the hole diameter to be at least the plate thickness; below that ratio it goes to the laser, which costs more per hole but has no such limit.",
      },
      {
        q: "Do you coat machine guards?",
        a: "Yes — powder coating or hot dip galvanising, applied after perforation so the cut edges are covered rather than exposed. Tell us the colour at enquiry and it is handled in one go.",
      },
    ],
  },
  {
    slug: "pharmaceutical",
    name: "Pharmaceutical",
    metaTitle: "Pharma Screens & Sieve Plates — Mumbai",
    metaDescription:
      "Perforated screens, sieve plates and clean-room panels in SS 316L for pharmaceutical manufacturers across Mumbai, Taloja, Tarapur and the Thane belt.",
    lead: "Sieve plates, screens and clean-room panels in 316L — for an industry where the finish matters as much as the hole.",
    body: [
      "Pharmaceutical work is less about capability than about consistency and documentation. A sieve plate that varies across a production run changes the particle size distribution, and in a validated process that is a deviation rather than an inconvenience.",
      "316L is effectively the default grade. The low-carbon variant resists sensitisation at welds, which matters on fabricated screens and baskets. Surface finish matters too: a rough or burred hole edge holds product and complicates cleaning, so deburring and polishing are specified more often here than in any other sector we serve.",
      "Mumbai and the surrounding belt — Taloja, Tarapur, Ambernath — carry a dense concentration of formulation and API plants, which is why this work sits with the Mumbai unit rather than Pune.",
    ],
    typical: [
      { item: "Sieve and screening plates", detail: "Round, square and oblong holes to drawing" },
      { item: "Perforated baskets", detail: "Fabricated screens for centrifuges and dryers" },
      { item: "Clean-room panels", detail: "Perforated infill and ventilation panels" },
      { item: "Filter screens", detail: "Fine perforation and mesh elements" },
      { item: "Granulator and mill screens", detail: "Specified by aperture and thickness" },
    ],
    watchFor: [
      "Specify 316L rather than 316 where the part will be welded",
      "State the surface finish — deburred, polished or mill — explicitly",
      "Hole tolerance should be on the drawing if the process depends on it",
      "Fine apertures below 1 mm need specialist tooling and a longer lead time",
      "Ask for material test certificates with the order",
    ],
    materials: ["SS 316", "SS 304", "Titanium"],
    relatedProducts: ["ss-perforated-sheet", "wire-mesh-filter-screen", "perforated-test-sieve"],
    faqs: [
      {
        q: "Why 316L rather than 316?",
        a: "The lower carbon content resists carbide precipitation at grain boundaries during welding, which would otherwise create a corrosion path at the weld. On any fabricated or welded screen, 316L is the safer specification.",
      },
      {
        q: "Can you hold a tolerance on hole size across a batch?",
        a: "Yes — CNC perforation holds position and size well across a run. Put the tolerance on the drawing and we will confirm we can hold it before quoting rather than discovering it at inspection.",
      },
      {
        q: "Do you deburr?",
        a: "On request, and we would recommend it for anything in product contact. A burred hole edge holds residue and makes cleaning validation harder. Say so on the enquiry so it is priced in.",
      },
    ],
  },
  {
    slug: "food-processing",
    name: "Food processing",
    metaTitle: "Huller Screens & De-stoners — Mumbai",
    metaDescription:
      "Huller screens, dimple de-stoners, herringbone screens and perforated trays for rice, grain and sugar machinery. Made to drawing in Mumbai.",
    lead: "Huller screens, de-stoners, herringbone screens and perforated trays — the specialist shapes that grain and sugar machinery runs on.",
    body: [
      "This is the oldest kind of work the group does, and the least catalogue-like. Huller screens for rice mills, dimple plates for de-stoning, herringbone screens for sugar, perforated trays for drying — most of it arrives as a drawing or a worn-out part to copy.",
      "Dimple and embossed work is different from ordinary perforation. The metal is formed rather than simply punched, which needs dedicated tooling for each pattern. Where no tooling exists our R&D team develops the die, which costs more and takes longer — we quote both before you commit.",
      "Food contact pushes most of this work to stainless, usually 304, with 316 where washdown chemicals or salt are involved. Burr-free edges matter for the same reason they do in pharmaceutical work.",
    ],
    typical: [
      { item: "Huller screens", detail: "Rice and grain hulling, to pattern or sample" },
      { item: "Dimple plates / de-stoners", detail: "Formed dimples for density separation" },
      { item: "Herringbone screens", detail: "Sugar processing and dewatering" },
      { item: "Perforated drying trays", detail: "Round and square hole, framed or plain" },
      { item: "Conveyor and elevator plate", detail: "Perforated sections to drawing" },
      { item: "Test sieves", detail: "Round, square, oblong, hex and conical apertures" },
    ],
    watchFor: [
      "A worn sample part is often a better brief than a redrawn sketch — send a photograph",
      "Dimple and embossed patterns may need new tooling; ask for that cost up front",
      "Specify stainless for food contact; 316 where washdown chemicals are used",
      "Burr-free edges should be requested explicitly",
      "Conical and tapered holes are possible but need to be called out on the drawing",
    ],
    materials: ["SS 304", "SS 316", "Mild Steel", "GI"],
    relatedProducts: ["huller-screen", "de-stoner-dimple-plate", "vibrating-screen-mesh", "ss-perforated-sheet"],
    faqs: [
      {
        q: "Can you copy a worn screen we already have?",
        a: "Usually yes, and it is often the fastest route. Send photographs with a few key dimensions, or the part itself. We will confirm the pattern and the material before making anything.",
      },
      {
        q: "What is a dimple de-stoner plate?",
        a: "A plate with formed dimples rather than through-holes, used to separate material by density — stones travel differently across the dimpled surface than grain does. It is formed, not punched, so it needs its own tooling.",
      },
      {
        q: "Do you make conical holes?",
        a: "Yes — tapered and conical apertures are among the special jobs the group has always taken. They need the taper direction called out on the drawing, since it determines which way the screen is installed.",
      },
    ],
  },
  {
    slug: "water-treatment",
    name: "Water & effluent treatment",
    metaTitle: "Intake Screens & Strainer Baskets — Mumbai",
    metaDescription:
      "Perforated intake screens, strainer baskets, filter underdrains and effluent screens in SS 316 and Monel for water and effluent treatment plants in Mumbai.",
    lead: "Intake screens, strainer baskets, underdrain plate and effluent screening — where corrosion is constant rather than occasional.",
    body: [
      "Water treatment is relentless on materials. The part is wet permanently, often in motion, and frequently carrying chlorides or treatment chemicals. Mild steel has no place in it beyond temporary works, and 304 is marginal anywhere near brackish or coastal water.",
      "The specification question is usually aperture rather than open area. An intake screen is defined by what it must exclude; an underdrain by what it must retain. Once the aperture is fixed, open area follows from how much pressure drop the system can tolerate.",
      "Mumbai's coastal position and its effluent-heavy industrial belt mean most of this work ends up in 316 at minimum, and Monel where seawater is involved.",
    ],
    typical: [
      { item: "Intake and trash screens", detail: "Heavy perforated plate, often framed" },
      { item: "Strainer baskets", detail: "Fabricated perforated cylinders and cones" },
      { item: "Filter underdrain plate", detail: "Fine aperture, high open area" },
      { item: "Effluent screening", detail: "Perforated and wedge-profile screens" },
      { item: "Fine mesh elements", detail: "Woven and knitted mesh for polishing duty" },
    ],
    watchFor: [
      "Specify the aperture the process requires; open area then follows from pressure drop",
      "304 is marginal in brackish or coastal water — specify 316",
      "Seawater duty usually needs Monel",
      "State whether the screen is framed, rolled or flat before quoting",
      "Flow direction matters on tapered and conical apertures",
    ],
    materials: ["SS 316", "Monel", "SS 304", "GI"],
    relatedProducts: ["strainer-basket", "punching-plate", "wire-mesh-filter-screen", "ss-perforated-sheet"],
    faqs: [
      {
        q: "What aperture should an intake screen have?",
        a: "It is set by what has to be excluded — debris size for a trash screen, media retention for an underdrain. Tell us the exclusion requirement and the allowable pressure drop, and the open area follows from those two.",
      },
      {
        q: "Is 304 adequate for a coastal plant?",
        a: "Usually not. Chlorides in coastal and brackish water pit 304 over time. For anything permanently wet near the coast, 316 is the sensible minimum and Monel is the answer for genuine seawater service.",
      },
      {
        q: "Can you fabricate the basket, not just the sheet?",
        a: "Yes. Rolling, welding and framing are in-house, so a strainer basket or perforated cylinder arrives as a finished part rather than as flat sheet for someone else to form.",
      },
    ],
  },
  {
    slug: "interiors-ceilings",
    name: "Interiors & ceilings",
    metaTitle: "Perforated Ceiling Panels & Decorative Screens — Mumbai",
    metaDescription:
      "Perforated ceiling panels, expanded metal jali and decorative screens for interiors, in aluminium, MS and stainless. Powder coated to your shade. Mumbai.",
    lead: "Perforated ceiling panels, expanded jali and decorative screens for interiors, cut and coated to the detail you send.",
    body: [
      "Interior work is judged from two metres away, which makes it a different job from the same panel on an elevation. The hole pattern has to be consistent panel to panel, the edges have to be clean enough to sit in an open reveal, and the coating has to match across a batch that may be installed months apart.",
      "Ceilings are usually specified by open area, because the perforation is doing acoustic work as well as visual work. Open area, hole size and the backing fleece together decide how much sound the plenum absorbs; a 1.5 mm aluminium panel at 16% open with fleece behind it behaves nothing like the same panel at 40% open with nothing behind it. Tell us what the acoustic consultant asked for and we will perforate to it.",
      "Screens and jali are the opposite problem: here the pattern is the point. Expanded jali, round-hole and slot patterns all read differently at a distance, and a pattern that looks right on an A3 print can disappear entirely at full size. We will send a sample panel before the production run where the elevation matters.",
    ],
    typical: [
      { item: "Perforated ceiling panels", detail: "Aluminium and MS, lay-in or clip-in, with acoustic fleece if specified" },
      { item: "Expanded metal jali", detail: "Flattened expanded sheet for partitions, soffits and feature walls" },
      { item: "Decorative screens", detail: "Round, slot and custom patterns, cut to the opening" },
      { item: "Column and duct cladding", detail: "Rolled perforated sheet, formed to radius" },
      { item: "Backlit and signage panels", detail: "Fine perforation for lit lettering and soffits" },
    ],
    watchFor: [
      "Give the open area the acoustic consultant asked for, not just a hole size",
      "Say whether the panel is lay-in or clip-in — it changes the edge detail",
      "Name the coating shade (RAL or equivalent) so a batch matches on site",
      "Thin aluminium at high open area will oil-can; ask us before specifying it",
      "Ask for a sample panel when the elevation is the point",
    ],
    materials: ["Aluminium", "Mild steel", "SS 304", "GI"],
    relatedProducts: ["perforated-ceiling-mesh", "expanded-metal-jali", "decorative-perforated-screen", "aluminium-perforated-sheet"],
    faqs: [
      {
        q: "What open area should a perforated ceiling have?",
        a: "It depends on what the acoustics need, not on looks. Common ceiling patterns run between about 10% and 25% open with an acoustic fleece behind them. Send us the consultant's figure and we will perforate to it; without one we will propose a pattern and say what it will and will not absorb.",
      },
      {
        q: "Can you match a coating shade across a later batch?",
        a: "Yes, if you give us the RAL or the exact shade reference at order stage. Powder coating is applied after perforation so the cut edges are covered, and holding the reference means a replacement panel next year still matches the ceiling it goes into.",
      },
      {
        q: "Will a thin aluminium panel stay flat?",
        a: "Not always. Thin sheet at a high open area curls as the perforation releases stress — above roughly 60% open it is common. We level in-house, which is why we take work others turn down, but say so at enquiry so the levelling is scheduled rather than discovered.",
      },
    ],
  },
];

export const applicationSlugs = applications.map((a) => a.slug);

/**
 * The patterns each sector actually specifies, most typical first.
 *
 * Used twice: the first one is the card thumbnail and the page's hero image,
 * and the whole list is the gallery on the sector page. Every id here is one
 * we hold a photograph of, so a sector page never falls back to a drawing —
 * the point of the gallery is to show a buyer our own sheet.
 */
export const SECTOR_PATTERNS: Record<string, string[]> = {
  "architecture-facades": ["round60", "hexStag", "ornamental"],
  "industrial-engineering": ["straightSquare", "sideSlot", "straightRound"],
  pharmaceutical: ["round45", "round60", "straightRound"],
  "food-processing": ["straightRound", "round60", "endSlot"],
  "water-treatment": ["sideSlot", "endSlot", "straightRound"],
  "interiors-ceilings": ["ornamental", "hexStag", "round45"],
};

/** The one that represents the sector — its thumbnail and hero image. */
export const SECTOR_PATTERN: Record<string, string> = Object.fromEntries(
  Object.entries(SECTOR_PATTERNS).map(([k, v]) => [k, v[0]]),
);
