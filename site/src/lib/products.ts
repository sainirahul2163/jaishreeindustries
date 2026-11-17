/**
 * Product catalogue.
 *
 * One page per term a buyer actually types. The search language for this
 * trade is material-first and product-first — "ss perforated sheet",
 * "gi perforated sheet", "demister pad", "expanded metal jali", "huller
 * screen" — so the slugs match that language rather than our internal
 * product-line names. Verified against IndiaMART/TradeIndia category names
 * and competitor title tags, Nov 2026. See ../../docs/05-SEO-2026-11-07.md
 *
 * Specifications are from JaiShree Brochure-2022.pdf and the published
 * capability limits in site.ts.
 */

export type SpecRow = { label: string; value: string; note?: string };
export type Faq = { q: string; a: string };

export type ProductFamily = {
  slug: string;
  name: string;
  blurb: string;
  buyer: string;
  signature: { label: string; value: string };
  /** The page a family card links to. */
  flagship: string;
};

export const productFamilies: ProductFamily[] = [
  {
    slug: "architectural",
    name: "Facade & Architectural",
    blurb:
      "Perforated aluminium facade panels, expanded metal jali, ceiling mesh and decorative screens — specified by open area, not by catalogue number.",
    buyer: "Architects, facade consultants, interior contractors",
    signature: { label: "Open area", value: "5–80%" },
    flagship: "perforated-aluminium-facade-panel",
  },
  {
    slug: "sheet",
    name: "Perforated Sheet by Material",
    blurb:
      "SS 304 and 316, mild steel, GI, aluminium, copper, brass, Monel and titanium — perforated to tolerances that hold across a production run.",
    buyer: "Fabricators, OEMs, stockists, exporters",
    signature: { label: "Minimum hole", value: "0.5 mm" },
    flagship: "ss-perforated-sheet",
  },
  {
    slug: "filtration",
    name: "Filtration & Separation",
    blurb:
      "Demister pads, filter screens, strainer baskets and screen cloth. Knitted wire mesh in SS 316L, Monel and copper for separation duty.",
    buyer: "Process engineers, EPC contractors, pharma & petrochemical",
    signature: { label: "Droplet removal", value: "≥ 99% @ 5µm" },
    flagship: "demister-pad",
  },
  {
    slug: "industrial",
    name: "Process & Custom Screens",
    blurb:
      "Huller screens, de-stoner plates, test sieves and anything else on a drawing. Send the drawing; we will tell you if we can make it.",
    buyer: "Rice and dal mills, equipment builders, anyone with a drawing",
    signature: { label: "Max sheet", value: "2200 × 4000 mm" },
    flagship: "custom-perforated-sheet",
  },
];

export const familySlugs = productFamilies.map((f) => f.slug);

export type ProductDetail = {
  slug: string;
  family: string;
  /** Short heading used in nav and cards */
  name: string;
  /** Page <h1> — carries the searched term in plain words */
  heading: string;
  metaTitle: string;
  metaDescription: string;
  /** The terms this page is written to answer. Also feeds keywords meta. */
  keywords: string[];
  lead: string;
  /** Two or three paragraphs of genuine substance */
  body: string[];
  items: { name: string; note: string }[];
  specs: SpecRow[];
  materials: string[];
  applications: string[];
  faqs: Faq[];
  /** Hole patterns relevant to this product, keyed to HolePattern ids */
  patterns?: string[];
  /** Hand-picked siblings, strongest first. Falls back to family. */
  related?: string[];
  /** Sitemap priority. Money pages get 0.9. */
  priority?: number;
};

export const productDetails: Record<string, ProductDetail> = {
  /* ─────────────────────────── Architectural ─────────────────────────── */

  "perforated-aluminium-facade-panel": {
    slug: "perforated-aluminium-facade-panel",
    family: "architectural",
    name: "Perforated aluminium facade panels",
    heading: "Perforated aluminium facade panels",
    metaTitle: "Perforated Aluminium Facade Panels — Mumbai",
    metaDescription:
      "Perforated aluminium facade panels made to your elevation in Bhayandar, Mumbai. 5–80% open area, 1050/3003/5052, anodised or RAL powder coated. Get a quote.",
    keywords: [
      "perforated aluminium facade panel",
      "perforated facade panel manufacturer Mumbai",
      "aluminium cladding perforated sheet",
      "CNC perforated panel",
      "facade jali panel",
    ],
    lead: "Panels specified by open area, not by catalogue number. Cut, perforated and finished to the elevation you send us — anodised or powder coated to a RAL shade, ready to fix.",
    body: [
      "Architectural perforation is a daylight problem before it is a metal problem. The open area you pick decides how much light passes, how far the facade can be seen through, and how much solar gain the building takes. We would rather have that conversation than a conversation about hole sizes, because the hole size usually falls out of it.",
      "As a rough guide: below 20% open area a panel reads as solid from the street and cuts most of the glare; 30–40% is the usual balance for a car park screen or a brise-soleil, where you want air movement and a view out but not in; above 50% the panel starts to read as mesh. Perception also depends on viewing distance and on which side is lit, which is why we send a physical sample before a large run rather than a rendering.",
      "Aluminium dominates facade work for one reason: at roughly a third the weight of steel, the sub-frame gets cheaper and the panels can be handled by two people on a scaffold. We work 1050, 3003 and 5052 in 1–4 mm. Anything thinner than 1.2 mm in a large panel wants a return flange or a stiffener, or it will oil-can in the sun; we will say so at quotation rather than after installation.",
      "Finishing happens after perforation, never before — punching through a coated sheet tears the film at every hole edge. Anodising gives natural, bronze or black in a harder surface than paint; powder coating gives any RAL shade and is the usual choice when the architect has matched the facade to a colour board.",
    ],
    items: [
      { name: "Flat facade panels", note: "Cut to size with fixing holes, ready to rivet or screw to the sub-frame" },
      { name: "Cassette panels", note: "Returned edges on all four sides for a shadow-gap facade" },
      { name: "Brise-soleil & louvre blades", note: "Perforated blades for solar shading, usually 2–3 mm" },
      { name: "Car park screening", note: "High open area for natural ventilation, typically 40–50%" },
      { name: "Balustrade infill", note: "Perforated infill panels within a steel or aluminium frame" },
      { name: "Signage & soffit panels", note: "Fine perforation for backlit lettering and ventilated soffits" },
    ],
    specs: [
      { label: "Materials", value: "Aluminium 1050, 3003, 5052" },
      { label: "Thickness", value: "1 – 4 mm", note: "1.5 mm upward for panels over 1 m" },
      { label: "Max panel size", value: "2200 × 4000 mm" },
      { label: "Open area", value: "5 – 80%" },
      { label: "Hole sizes", value: "0.5 – 50 mm" },
      { label: "Patterns", value: "Round, square, slot, hex, ornamental, graduated" },
      { label: "Finishes", value: "Anodised, RAL powder coat, mill finish" },
      { label: "Tolerance", value: "± 0.2 mm on hole, ± 1 mm on panel" },
    ],
    materials: ["Aluminium", "SS 304", "SS 316", "MS"],
    applications: [
      "Building facades & rain screens",
      "Car park ventilation screening",
      "Brise-soleil & solar shading",
      "Balustrade & balcony infill",
      "Ventilated soffits",
      "Plant room & DG enclosure screens",
    ],
    faqs: [
      {
        q: "What open area should I specify for a facade?",
        a: "It depends what the panel has to do. For glare control and privacy with a view out, 30–40% is the usual answer. For a car park, where ventilation area is set by code, 40–50% is common. For a screen that should read as solid, stay under 20%. Our pattern designer computes open area from hole size and pitch, and our daylight note explains the trade-offs with worked numbers.",
      },
      {
        q: "Can you match a RAL colour and an architect's pattern drawing?",
        a: "Yes. Send the RAL number and the pattern as a DXF or a dimensioned PDF. We perforate first and coat afterwards, so the finish is unbroken at the hole edges. For graduated or image-based perforation, send the pattern as a drawing rather than a photograph so hole centres are unambiguous.",
      },
      {
        q: "What is the largest panel you can make in one piece?",
        a: "2200 × 4000 mm is the limit of our bed. Larger elevations are made as a panel array with the joint lines set out on the drawing, which is normally what the facade consultant wants anyway so that thermal movement has somewhere to go.",
      },
      {
        q: "How thin can the aluminium be?",
        a: "We can perforate from 1 mm, but flatness, not punching, is the limit. A 1 mm panel over about 600 mm square will oil-can visibly in direct sun. For large panels we recommend 2 mm, or 1.5 mm with a returned edge.",
      },
      {
        q: "Do you supply to site in Mumbai, or only ex-works?",
        a: "Both. The plant is in Bhayandar East, so delivery across Mumbai, Thane, Vasai–Virar and Navi Mumbai is routine. Tell us the site and whether you need panels bundled by elevation — it saves a day of sorting on site.",
      },
    ],
    patterns: ["round60", "straightRound", "squareStag", "hexStag", "ornamental"],
    related: ["expanded-metal-jali", "perforated-ceiling-mesh", "decorative-perforated-screen", "aluminium-perforated-sheet"],
    priority: 0.9,
  },

  "expanded-metal-jali": {
    slug: "expanded-metal-jali",
    family: "architectural",
    name: "Expanded metal jali & mesh",
    heading: "Expanded metal jali & expanded mesh",
    metaTitle: "Expanded Metal Jali & Mesh — Mumbai",
    metaDescription:
      "Expanded metal jali and expanded mesh in aluminium, MS, GI and stainless from Bhayandar, Mumbai. Raised or flattened, up to 6 mm. Ask for a sample and a quote.",
    keywords: [
      "expanded metal jali",
      "expanded metal mesh manufacturer Mumbai",
      "aluminium expanded mesh jali",
      "expanded metal sheet supplier",
      "facade jali mesh",
    ],
    lead: "Slit and stretched from solid sheet, so there is no waste and no weld to fail. Raised or flattened, in aluminium, mild steel, GI and stainless.",
    body: [
      "Expanded metal is made by slitting a sheet and stretching it, so the mesh is one continuous piece of metal with no joints and no welded intersections to come apart. For the same open area it is cheaper than perforation because nothing is punched out and scrapped — the whole sheet becomes mesh, typically covering two to three times its original area.",
      "The strand plane is the thing to decide. Raised (standard) expanded metal keeps the strands at an angle to the sheet face, which gives a stiff, grippy mesh that is ideal for walkways, guards and ventilation. Flattened expanded metal is passed through a rolling mill afterwards so the strands lie flush, which is what you want for a facade, a ceiling or anything that has to sit tight against a frame.",
      "For jali work the diamond aperture reads very differently from a round hole: it has direction. Run the long axis of the diamond horizontally and the mesh screens a standing viewer well while letting light up into the soffit; run it vertically and you get the opposite. We will send both as samples because photographs do not settle this argument.",
      "We expand up to 6 mm thickness. Above that the sheet wants perforation or laser cutting instead, and we will say so rather than taking the order and delivering something that has torn at the strand junctions.",
    ],
    items: [
      { name: "Raised expanded metal", note: "Standard strand plane — stiff, grippy, the default for guards and walkways" },
      { name: "Flattened expanded metal", note: "Rolled flat after expanding, for facades, ceilings and tight frames" },
      { name: "Architectural jali panels", note: "Cut to size and powder coated or anodised for elevations and partitions" },
      { name: "Expanded metal grating", note: "Heavy gauge for platforms, walkways and trench covers" },
      { name: "Fine expanded mesh", note: "Light gauge for filters, speaker grilles and insect screening" },
      { name: "Plaster & render lath", note: "Keyed mesh for rendering over masonry and steel" },
    ],
    specs: [
      { label: "Materials", value: "Aluminium, MS, GI, SS 304, SS 316" },
      { label: "Thickness", value: "0.5 – 6 mm" },
      { label: "Strand plane", value: "Raised or flattened" },
      { label: "Max sheet", value: "2200 × 4000 mm" },
      { label: "Aperture", value: "Short way 6 – 100 mm" },
      { label: "Finishes", value: "Mill, powder coat, anodised, hot dip galvanised" },
      { label: "Weight saving", value: "One sheet covers 2–3× its area" },
      { label: "Joints", value: "None — single continuous sheet" },
    ],
    materials: ["Aluminium", "MS", "GI", "SS 304", "SS 316"],
    applications: [
      "Facade & elevation jali",
      "Interior partitions & screens",
      "Machine guards & enclosures",
      "Walkways, platforms & grating",
      "Plaster & render lath",
      "Fencing & compound screening",
    ],
    faqs: [
      {
        q: "What is the difference between expanded metal and perforated sheet?",
        a: "Expanded metal is slit and stretched, so no metal is removed and the mesh is one continuous piece — cheaper per square metre and stiffer for its weight. Perforated sheet is punched, so metal is scrapped, but you get exact round or square holes, a flat face and precise open area. Facades and precision screens usually want perforation; guards, lath and large jali areas usually want expanded.",
      },
      {
        q: "Should I specify raised or flattened?",
        a: "Flattened for anything visible or anything that must sit flush in a frame — facades, ceilings, partitions. Raised for guards, walkways and ventilation, where the angled strands add stiffness and grip. Flattening costs a little more and reduces stiffness slightly.",
      },
      {
        q: "What is the thickest sheet you can expand?",
        a: "6 mm. Beyond that the strand junctions start to tear rather than stretch, and the honest answer is to perforate or laser cut a plate instead. We would rather tell you that at enquiry than after the run.",
      },
      {
        q: "Can expanded metal jali be powder coated to a RAL shade?",
        a: "Yes, and it should be — coating after expanding means the cut strand edges are covered. Aluminium can also be anodised. For outdoor mild steel, hot dip galvanising after expanding is the longest-lasting option.",
      },
      {
        q: "Do you supply expanded metal in coils or only sheets?",
        a: "Sheets as standard, up to 2200 × 4000 mm, and coil or roll form in lighter gauges. Tell us the fixing centres and we will set the sheet size so you are not cutting on site.",
      },
    ],
    related: ["perforated-aluminium-facade-panel", "decorative-perforated-screen", "perforated-ceiling-mesh", "ms-perforated-sheet"],
    priority: 0.9,
  },

  "perforated-ceiling-mesh": {
    slug: "perforated-ceiling-mesh",
    family: "architectural",
    name: "Perforated ceiling mesh",
    heading: "Perforated ceiling mesh & acoustic panels",
    metaTitle: "Perforated Ceiling Mesh Panels — Mumbai",
    metaDescription:
      "Perforated metal ceiling mesh and acoustic panels in aluminium and GI from Bhayandar, Mumbai. Fine perforation with acoustic fleece backing. Request a quote.",
    keywords: [
      "perforated ceiling mesh",
      "acoustic perforated ceiling panel",
      "metal false ceiling perforated sheet",
      "perforated ceiling tile manufacturer Mumbai",
    ],
    lead: "Fine perforation for metal ceilings, with or without acoustic fleece behind. Supplied as lay-in tiles, clip-in panels, baffles or plain sheet for your own fabrication.",
    body: [
      "A perforated metal ceiling does two jobs at once: it hides the services and it absorbs sound. The absorption comes from the holes plus what sits behind them — a perforated panel on its own does very little, but the same panel with a 20 mm fleece and a cavity behind it becomes a Helmholtz absorber and can take a serious bite out of mid-frequency reverberation.",
      "For acoustic work, open area matters more than hole size: 15–20% open is the usual target, and once you are above about 12% the absorption is governed by the backing and the cavity depth rather than the perforation. That is useful, because it means you can pick the hole pattern on looks. Ø1.5 mm at 3 mm pitch reads as a smooth grey from two metres; Ø3 mm at 6 mm reads as a visible pattern.",
      "Fine perforation in thin gauge is where flatness gets difficult. Punching 0.7 mm aluminium at 20% open area puts the sheet into tension and it will not stay flat on its own, so ceiling panels are either hemmed, stiffened with a hat section, or made as a clip-in tray with returned edges. We make all three; tell us the ceiling system you are using and we will match the tile module and the edge detail to it.",
    ],
    items: [
      { name: "Lay-in ceiling tiles", note: "600 × 600 and 600 × 1200 mm modules for standard T-grid" },
      { name: "Clip-in trays", note: "Returned edges, concealed fixing, for a flush monolithic ceiling" },
      { name: "Linear baffles & planks", note: "Perforated blades for open-cell and baffle ceilings" },
      { name: "Acoustic fleece backing", note: "Black non-woven tissue bonded behind the perforation" },
      { name: "Curved & bullnose panels", note: "Rolled perforated panels for soffits and bulkheads" },
      { name: "Plain fine-perforated sheet", note: "For ceiling contractors doing their own pressing" },
    ],
    specs: [
      { label: "Materials", value: "Aluminium, GI, SS 304" },
      { label: "Thickness", value: "0.5 – 1.5 mm" },
      { label: "Typical holes", value: "Ø1.5 / 2 / 2.5 / 3 mm" },
      { label: "Open area", value: "10 – 25%", note: "15–20% is the usual acoustic target" },
      { label: "Backing", value: "Black acoustic fleece, optional" },
      { label: "Tile modules", value: "600 × 600, 600 × 1200, custom" },
      { label: "Finishes", value: "RAL powder coat, anodised, pre-coated GI" },
      { label: "Edge options", value: "Plain, hemmed, returned, clip-in" },
    ],
    materials: ["Aluminium", "GI", "SS 304"],
    applications: [
      "Office & commercial false ceilings",
      "Auditoriums & conference rooms",
      "Airport & metro station soffits",
      "Hospital & laboratory ceilings",
      "Ventilated soffits & canopies",
      "Acoustic wall linings",
    ],
    faqs: [
      {
        q: "How much open area does an acoustic ceiling need?",
        a: "15–20% is the usual specification. Above roughly 12% the absorption is set by the fleece and the cavity depth behind the panel rather than by the perforation itself, so you can then choose the hole pattern on appearance. Below 10% the panel starts to reflect rather than absorb.",
      },
      {
        q: "Do I need the acoustic fleece?",
        a: "If the ceiling is there for acoustics, yes. Perforation alone gives very little absorption; the fleece plus the cavity is what does the work. If the panel is purely visual — a ventilated soffit, a services screen — you can leave it out.",
      },
      {
        q: "Will a thin perforated ceiling panel stay flat?",
        a: "Not as a plain sheet. Punching 0.7–0.8 mm aluminium at 20% open area leaves the sheet in tension. Ceiling panels need a hem, a stiffener or a returned clip-in edge; we supply them that way as standard and will flag it if your drawing asks for plain sheet at a size that will not hold.",
      },
      {
        q: "Can you supply to match an existing ceiling system?",
        a: "Usually. Tell us the system and module — T-grid, clip-in, lay-in, baffle — and the existing panel's hole pattern, and we will match the module and the perforation. A sample of the old panel is better than a description.",
      },
    ],
    patterns: ["round60", "straightRound", "round45"],
    related: ["perforated-aluminium-facade-panel", "decorative-perforated-screen", "aluminium-perforated-sheet", "gi-perforated-sheet"],
    priority: 0.8,
  },

  "decorative-perforated-screen": {
    slug: "decorative-perforated-screen",
    family: "architectural",
    name: "Decorative screens & partitions",
    heading: "Decorative perforated screens & partitions",
    metaTitle: "Decorative Perforated Screens — Mumbai",
    metaDescription:
      "Decorative perforated metal screens, jali partitions and room dividers in aluminium, brass, copper and stainless. Made to your pattern in Bhayandar, Mumbai.",
    keywords: [
      "decorative perforated screen",
      "jali partition panel",
      "perforated metal room divider",
      "decorative metal screen manufacturer Mumbai",
      "laser cut jali panel",
    ],
    lead: "Jali partitions, room dividers and feature panels in aluminium, brass, copper and stainless — perforated or laser cut to a pattern of your own.",
    body: [
      "Interior screens are judged at arm's length, which changes everything. On a facade a 0.3 mm burr is invisible; on a reception partition it is the first thing a client runs a hand over. Decorative work therefore gets deburred and, where the finish demands it, polished or brushed before coating, and we quote it that way rather than treating it as a facade panel in a smaller size.",
      "Ornamental patterns — the perforated jali vocabulary of arches, florals and geometric repeats — are punched with shaped tools where we have them and laser cut where we do not. Laser is slower and costs more per square metre, but it will cut any closed curve you can draw, and for a one-off feature wall that is usually the right trade. Punching becomes cheaper once the same panel repeats more than a few dozen times.",
      "Brass and copper are specified here more for appearance than performance. Both are soft and work-harden as they are punched, so thin webs between closely spaced holes tear more readily than they would in steel; we keep the web width at or above the sheet thickness in these metals. Both also move: copper will take a patina and brass will dull unless lacquered. If the architect wants the bright finish to stay bright, say so, and we will lacquer it.",
    ],
    items: [
      { name: "Jali partition panels", note: "Floor-to-ceiling screens in frames, ornamental or geometric" },
      { name: "Room dividers", note: "Freestanding or suspended perforated panels" },
      { name: "Laser cut feature panels", note: "Any closed curve — logos, florals, custom artwork" },
      { name: "Brass & copper screens", note: "Polished, brushed or lacquered decorative metal" },
      { name: "Staircase & balustrade infill", note: "Perforated infill within a steel frame" },
      { name: "Furniture & shutter mesh", note: "Fine perforation for cabinet fronts and ventilated shutters" },
    ],
    specs: [
      { label: "Materials", value: "Aluminium, brass, copper, SS 304, SS 316, MS" },
      { label: "Thickness", value: "0.8 – 6 mm" },
      { label: "Max panel", value: "2200 × 4000 mm" },
      { label: "Methods", value: "Punching, CNC laser cutting" },
      { label: "Patterns", value: "Ornamental, geometric, custom artwork" },
      { label: "Edge finish", value: "Deburred; polished or brushed on request" },
      { label: "Finishes", value: "Powder coat, anodised, electroplated, lacquered, PVD" },
      { label: "Minimum web", value: "≥ sheet thickness in brass & copper" },
    ],
    materials: ["Aluminium", "Brass", "Copper", "SS 304", "SS 316", "MS"],
    applications: [
      "Reception & lobby screens",
      "Restaurant & hotel partitions",
      "Residential jali & balcony screens",
      "Retail fixtures & shopfronts",
      "Temple & institutional jali",
      "Furniture & shutter panels",
    ],
    faqs: [
      {
        q: "Punched or laser cut — which should I choose?",
        a: "Laser for one-offs and for any pattern with free curves; punching for repeats. A single feature wall is almost always cheaper to laser cut. Once the same panel repeats a few dozen times, a punch tool pays for itself and the unit price drops sharply.",
      },
      {
        q: "Can you cut a pattern from our artwork?",
        a: "Yes. Send a DXF or vector PDF with closed paths. We will check minimum web widths and minimum internal radii against the material and thickness and come back with anything that needs adjusting before cutting — thin ligatures in a decorative pattern are the usual casualty.",
      },
      {
        q: "Will a brass screen stay bright?",
        a: "Not on its own. Brass dulls and copper patinates, both unevenly where hands touch them. If the architect wants the as-delivered finish held, we lacquer it; if the patina is the point, we leave it bare and say so on the drawing.",
      },
      {
        q: "Do you fabricate the frame as well?",
        a: "We make the perforated infill and can supply it with returned edges, fixing holes or a simple welded frame. Full joinery and installation we leave to your contractor, and we will coordinate hole positions with their drawing.",
      },
    ],
    patterns: ["ornamental", "hexStag", "squareStag", "round45"],
    related: ["perforated-aluminium-facade-panel", "copper-brass-perforated-sheet", "expanded-metal-jali", "perforated-ceiling-mesh"],
    priority: 0.8,
  },

  /* ─────────────────── Perforated sheet, by material ─────────────────── */

  "ss-perforated-sheet": {
    slug: "ss-perforated-sheet",
    family: "sheet",
    name: "SS perforated sheet",
    heading: "SS perforated sheet — 304 & 316 / 316L",
    metaTitle: "SS Perforated Sheet 304 / 316 — Mumbai",
    metaDescription:
      "Stainless steel perforated sheet in SS 304 and SS 316/316L, 0.5–14 mm, up to 2200 × 4000 mm. Manufactured in Bhayandar, Mumbai with mill test certificates.",
    keywords: [
      "ss perforated sheet",
      "stainless steel perforated sheet manufacturer Mumbai",
      "ss 304 perforated sheet",
      "ss 316 perforated sheet price",
      "perforated stainless steel plate supplier India",
    ],
    lead: "SS 304 and 316/316L perforated to your hole size, pitch and sheet size — with the mill test certificate that the inspection engineer is going to ask for.",
    body: [
      "Stainless is the bulk of what leaves this plant, and the grade question comes up on nearly every enquiry. 304 is the default: good corrosion resistance at sensible cost, right for general filtration, architectural work and food contact. 316 and 316L add molybdenum, which resists chloride pitting where 304 will fail — coastal exposure, amine and brine streams, pharmaceutical and marine duty. The L is the low-carbon variant, specified when the part will be welded and you want to avoid carbide precipitation at the weld.",
      "Buying 316 where 304 would do is one of the commonest ways to overspend on a screen; buying 304 where 316 was needed is one of the commonest ways to replace one early. Our note on the two grades sets out where the line actually falls, with the Mumbai coastal case worked through.",
      "On the perforation itself the governing rule is that the hole diameter should be at least the sheet thickness. Punch a 2 mm hole in 3 mm stainless and you are asking the tool to do something it will not survive for long — stainless work-hardens as it deforms, so punch loads are roughly 60% higher than in mild steel and tool life is correspondingly shorter. Below that ratio we quote laser cutting instead, up to 14 mm.",
      "Sheets are supplied as punched, or pickled and passivated where the surface matters — pharmaceutical and food work usually calls for it, since punching drags carbon steel tooling residue across the surface and that is where rust spots start. Mill test certificates to EN 10204 3.1 come with the goods, not a fortnight later.",
    ],
    items: [
      { name: "SS 304 perforated sheet", note: "The general-purpose grade — filtration, architectural, food contact" },
      { name: "SS 316 / 316L perforated sheet", note: "Chloride, marine, amine and pharmaceutical duty" },
      { name: "Perforated coils & rolls", note: "Lighter gauges in coil form for continuous fabrication" },
      { name: "Fine perforated sheet", note: "Holes below 1 mm for instrument and filter screens" },
      { name: "Thick perforated plate", note: "Up to 14 mm, punched or laser cut" },
      { name: "Pickled & passivated sheet", note: "Surface-treated after punching for food and pharma service" },
    ],
    specs: [
      { label: "Grades", value: "SS 304, 304L, 316, 316L" },
      { label: "Standard", value: "ASTM A240 / EN 10088" },
      { label: "Thickness", value: "0.5 – 14 mm" },
      { label: "Hole sizes", value: "0.5 – 50 mm" },
      { label: "Max sheet", value: "2200 × 4000 mm" },
      { label: "Open area", value: "5 – 80%" },
      { label: "Minimum hole", value: "≥ sheet thickness" },
      { label: "Certification", value: "EN 10204 3.1 mill test certificate" },
    ],
    materials: ["SS 304", "SS 316"],
    applications: [
      "Filter & strainer screens",
      "Food & pharmaceutical equipment",
      "Architectural cladding & railings",
      "Chemical plant internals",
      "Sugar & distillery screens",
      "Marine & coastal installations",
    ],
    faqs: [
      {
        q: "Do I need SS 304 or SS 316?",
        a: "304 unless chlorides are involved. If the screen sees seawater, brine, coastal air, amine service or pharmaceutical washdown, specify 316 or 316L. Coastal Mumbai installations within a kilometre or so of the water generally justify 316. Our SS 304 vs SS 316 note works the decision through case by case.",
      },
      {
        q: "What is the smallest hole you can punch in stainless?",
        a: "0.5 mm, and the rule that governs it is that the hole should be at least as large as the sheet is thick. So 0.5 mm holes need 0.5 mm sheet. For small holes in thicker plate we laser cut up to 14 mm instead, which costs more per hole but holds the tolerance.",
      },
      {
        q: "Will you supply mill test certificates?",
        a: "Yes, EN 10204 3.1 as standard, supplied with the goods. If your client needs third-party inspection — TPI by a named agency, or a PMI check on the delivered sheet — tell us at enquiry so it can be arranged before despatch rather than after.",
      },
      {
        q: "Is the sheet pickled and passivated after punching?",
        a: "On request, and we recommend it for food, dairy and pharmaceutical work. Punching drags tooling residue across the surface, and free iron on a stainless surface is where rust staining begins. For structural or architectural work it is usually unnecessary.",
      },
      {
        q: "How is perforated stainless sheet priced — by kilo or by square foot?",
        a: "We quote by the sheet against your specification, because open area changes the weight by a factor of two or more. Give us hole size, pitch, thickness, sheet size and quantity and you will get a firm number rather than a rate that has to be corrected later.",
      },
    ],
    patterns: ["round60", "straightRound", "squareStag", "sideSlot", "round45"],
    related: ["monel-perforated-sheet", "wire-mesh-filter-screen", "punching-plate", "custom-perforated-sheet"],
    priority: 0.9,
  },

  "ms-perforated-sheet": {
    slug: "ms-perforated-sheet",
    family: "sheet",
    name: "MS perforated sheet",
    heading: "MS perforated sheet — mild steel",
    metaTitle: "MS Perforated Sheet Manufacturer — Mumbai",
    metaDescription:
      "MS perforated sheet in mild steel to IS 2062, 1–14 mm, up to 2200 × 4000 mm, powder coated or galvanised after punching. Made in Bhayandar, Mumbai.",
    keywords: [
      "ms perforated sheet",
      "mild steel perforated sheet manufacturer",
      "ms perforated sheet price Mumbai",
      "perforated ms plate supplier",
      "cr ca perforated sheet",
    ],
    lead: "The workhorse. Mild steel to IS 2062, punched from 1 mm to 14 mm, then powder coated, painted or hot dip galvanised — because bare mild steel will not last a monsoon.",
    body: [
      "Mild steel is the cheapest way to get a perforated panel and the most common thing we punch by tonnage. It takes punching more easily than any other metal we work: lower punch loads than stainless, longer tool life, and tighter patterns achievable at a given thickness. If the application allows a coating, mild steel is usually the right commercial answer.",
      "The catch is corrosion, and it is not a small one in Mumbai. Bare mild steel will show surface rust within weeks of the first monsoon rain, and a perforated panel has far more exposed edge per square metre than a plain one — every hole adds its own cut edge. So the coating is not an optional extra on this material, it is part of the specification.",
      "Coating goes on after perforation, never before. Powder coating gives any RAL shade and is the normal choice for machine guards, enclosures and interior screens. Hot dip galvanising is heavier, uglier and far more durable, and is what we recommend for anything outdoors and unpainted — fencing, compound screens, cable trays. Where the panel will be welded into an assembly on site, leave it bare, weld, then coat the finished assembly; we will supply it oiled to get it there without flash rust.",
      "For thicker plate — screens for crushers, chutes, trommels — the limit is 14 mm. Past that the screen has to be split and joined, or the holes nested differently so the punch loads stay within the press.",
    ],
    items: [
      { name: "MS perforated sheet", note: "IS 2062 / CRCA, 1–14 mm, mill finish or oiled" },
      { name: "Powder coated panels", note: "Any RAL shade, coated after punching" },
      { name: "Hot dip galvanised sheet", note: "Heavy zinc coat for outdoor and unpainted service" },
      { name: "Perforated plate for chutes & screens", note: "Thick gauge for crushers, trommels and hoppers" },
      { name: "Machine guard panels", note: "Cut to size with fixing holes and returned edges" },
      { name: "Perforated coils & rolls", note: "Light gauge in coil for continuous fabrication" },
    ],
    specs: [
      { label: "Materials", value: "MS (IS 2062), CRCA, HR sheet" },
      { label: "Thickness", value: "1 – 14 mm" },
      { label: "Hole sizes", value: "1 – 50 mm" },
      { label: "Max sheet", value: "2200 × 4000 mm" },
      { label: "Open area", value: "5 – 80%" },
      { label: "Finishes", value: "Mill, oiled, powder coat, paint, hot dip galvanised" },
      { label: "Minimum hole", value: "≥ sheet thickness" },
      { label: "Tolerance", value: "± 0.2 mm on hole, ± 1 mm on sheet" },
    ],
    materials: ["MS", "GI"],
    applications: [
      "Machine guards & enclosures",
      "Crusher, chute & trommel screens",
      "Cable trays & cladding",
      "Fencing & compound screens",
      "Silencers & acoustic enclosures",
      "Grain and aggregate handling",
    ],
    faqs: [
      {
        q: "Does MS perforated sheet have to be coated?",
        a: "For any outdoor or damp use, yes. A perforated panel has far more cut edge per square metre than a plain sheet, and in Mumbai's monsoon bare mild steel will bloom with rust within weeks. Interior, dry applications can run bare or oiled.",
      },
      {
        q: "Powder coating or galvanising?",
        a: "Powder coating for appearance and interior use — any RAL shade, clean finish. Hot dip galvanising for outdoor, unpainted and long-life service; it is thicker, duller and far more durable. Both are applied after punching so hole edges are protected.",
      },
      {
        q: "What thickness can you punch?",
        a: "Up to 14 mm in mild steel, with the hole diameter at least equal to the thickness. For small holes in thick plate — where the punch cannot go at any thickness — we laser cut instead, to the same 14 mm.",
      },
      {
        q: "Can you supply CRCA rather than hot rolled?",
        a: "Yes. CRCA for anything that will be visible or coated, where the surface matters; HR for structural and heavy screens where it does not. Say which at enquiry — the price difference is real and so is the finish difference.",
      },
      {
        q: "Do you supply in sheets or cut to size?",
        a: "Either. We cut to your panel size with fixing holes punched in the same operation, which saves your fabricator a setup and keeps the hole pattern registered to the panel edge.",
      },
    ],
    patterns: ["round60", "straightRound", "straightSquare", "straightRect"],
    related: ["gi-perforated-sheet", "punching-plate", "expanded-metal-jali", "ss-perforated-sheet"],
    priority: 0.9,
  },

  "gi-perforated-sheet": {
    slug: "gi-perforated-sheet",
    family: "sheet",
    name: "GI perforated sheet",
    heading: "GI perforated sheet — galvanised",
    metaTitle: "GI Perforated Sheet Manufacturer — Mumbai",
    metaDescription:
      "GI perforated sheet — galvanised iron, 0.5–4 mm, up to 2200 × 4000 mm — for ducting, trays and outdoor guards. Made in Bhayandar, Mumbai. Ask for a quote.",
    keywords: [
      "gi perforated sheet",
      "galvanised perforated sheet manufacturer",
      "gi perforated sheet price",
      "perforated gi sheet for ducting",
      "galvanized iron perforated sheet supplier Mumbai",
    ],
    lead: "Pre-galvanised sheet, perforated. The economical outdoor choice — provided you know what happens to the zinc at the hole edge, and plan for it.",
    body: [
      "GI is mild steel with a zinc coating already on it, and perforating it is the cheapest route to a corrosion-resistant panel. It is the default for HVAC ducting, cable trays, equipment guards and light outdoor screening, and for interior work it is effectively maintenance-free.",
      "There is one thing to understand before specifying it. Punching cuts through the zinc, so every hole edge is bare steel. Zinc protects steel sacrificially, which means a thin cut edge is still protected by the zinc around it — but a thick one is not, and in a wet or coastal environment the hole edges will start to show rust first. As a working rule: below about 1.5 mm the sacrificial protection handles the hole edges indefinitely; above 2.5 mm, in outdoor or humid service, specify hot dip galvanising after perforation instead of pre-galvanised sheet.",
      "That trade-off is the whole decision. Pre-galvanised GI is cheaper, flatter and available in light gauge; hot dip after punching costs more and warps thin sheet, but leaves no bare edge anywhere. For ducting and trays indoors, pre-galvanised is right. For a coastal compound screen, it is not.",
      "GI also takes powder coating well, and pre-coated GI — zinc plus a factory colour coat — is common for ceiling and ventilation panels. In that case punching breaks both layers, and the same edge logic applies.",
    ],
    items: [
      { name: "GI perforated sheet", note: "Pre-galvanised, 0.5–4 mm, light to medium gauge" },
      { name: "Perforated duct & grille panels", note: "HVAC return air grilles and duct screening" },
      { name: "Cable tray & trunking mesh", note: "Perforated trays and covers for electrical routing" },
      { name: "Hot dip galvanised after punching", note: "For heavy gauge and coastal exposure — no bare hole edges" },
      { name: "Pre-coated GI panels", note: "Zinc plus factory colour coat for ceilings and louvres" },
      { name: "Fencing & guard panels", note: "Cut to size with fixing holes" },
    ],
    specs: [
      { label: "Material", value: "GI — galvanised mild steel" },
      { label: "Thickness", value: "0.5 – 4 mm" },
      { label: "Zinc coating", value: "80 – 275 GSM" },
      { label: "Hole sizes", value: "1 – 50 mm" },
      { label: "Max sheet", value: "2200 × 4000 mm" },
      { label: "Open area", value: "5 – 80%" },
      { label: "Hole edges", value: "Bare steel — sacrificially protected below ~1.5 mm" },
      { label: "Alternative", value: "Hot dip galvanise after punching for heavy gauge" },
    ],
    materials: ["GI", "MS"],
    applications: [
      "HVAC ducting & return air grilles",
      "Cable trays & electrical trunking",
      "Outdoor equipment guards",
      "Fencing & compound screening",
      "Ceiling & louvre panels",
      "Grain dryer and silo screens",
    ],
    faqs: [
      {
        q: "Will the hole edges rust on GI perforated sheet?",
        a: "In light gauge, no — zinc protects the exposed edge sacrificially and below roughly 1.5 mm that works indefinitely. In heavier gauge, or in coastal and persistently wet service, the edges will eventually show. For those, we punch plain mild steel and hot dip galvanise afterwards so no bare edge is left.",
      },
      {
        q: "GI or hot dip galvanised after punching?",
        a: "Pre-galvanised GI if the sheet is thin and the service is indoor or sheltered — it is cheaper and flatter. Hot dip after punching if the sheet is thick, the exposure is coastal, or the panel has to last decades unpainted. Thin sheet distorts in the galvanising bath, which is why it is not the default.",
      },
      {
        q: "What zinc coating weight do you supply?",
        a: "80 to 275 GSM depending on gauge and service. 120 GSM covers most interior ducting and tray work; 275 GSM is the specification for exposed outdoor panels. Tell us the exposure and we will recommend rather than guess.",
      },
      {
        q: "Can GI perforated sheet be powder coated?",
        a: "Yes, and the zinc makes an excellent base for it. Pre-coated GI — zinc plus a factory colour coat — is also available for ceiling and louvre work, though punching breaks both layers at the hole edge just as it does with plain GI.",
      },
    ],
    patterns: ["round60", "straightRound", "sideSlot", "straightSquare"],
    related: ["ms-perforated-sheet", "perforated-ceiling-mesh", "aluminium-perforated-sheet", "custom-perforated-sheet"],
    priority: 0.9,
  },

  "aluminium-perforated-sheet": {
    slug: "aluminium-perforated-sheet",
    family: "sheet",
    name: "Aluminium perforated sheet",
    heading: "Aluminium perforated sheet",
    metaTitle: "Aluminium Perforated Sheet — Mumbai",
    metaDescription:
      "Aluminium perforated sheet in 1050, 3003 and 5052 alloys, 0.5–6 mm, anodised or powder coated. Manufactured in Bhayandar, Mumbai. Request a quote today.",
    keywords: [
      "aluminium perforated sheet",
      "aluminum perforated sheet manufacturer Mumbai",
      "perforated aluminium sheet price",
      "anodised perforated aluminium",
      "3003 aluminium perforated plate",
    ],
    lead: "A third the weight of steel, which is why it dominates facade and ceiling work. 1050, 3003 and 5052 in 0.5–6 mm, anodised or RAL powder coated.",
    body: [
      "Aluminium's advantage is density: at about 2,700 kg/m³ against steel's 7,850, a perforated aluminium panel weighs roughly a third of its steel equivalent. On a facade that cascades — lighter panels mean a lighter sub-frame, fewer fixings and two people on a scaffold instead of four. Add natural corrosion resistance and the fact that it anodises, and the choice for architectural work makes itself.",
      "The alloy matters more than buyers usually expect. 1050 is nearly pure, very soft, cheap and excellent for anodising — good for decorative and interior work. 3003 adds manganese for strength with most of the formability retained, and it is the general-purpose facade alloy. 5052 is the strongest of the three and the one to specify where the panel is structural or exposed to marine air; it also holds a crease better if the panel needs folding.",
      "Punching aluminium is easy on tools and hard on flatness. The metal is soft enough to deform rather than shear cleanly if the tool clearance is wrong, which leaves a burr, and a high open area in thin gauge leaves the sheet with nowhere to put its internal stress. In practice that means we run tighter tool clearances than for steel, deburr as a matter of course on visible work, and recommend 1.5 mm or more — or a returned edge — for panels over about a metre.",
      "Finishing is where aluminium earns its keep. Anodising builds a hard oxide layer in natural, bronze or black that will not chip the way paint does; powder coating matches any RAL shade. Both go on after perforation, because punching through a finished sheet damages the coating at every hole.",
    ],
    items: [
      { name: "1050 aluminium perforated sheet", note: "Soft, pure, anodises beautifully — decorative and interior" },
      { name: "3003 aluminium perforated sheet", note: "The general-purpose facade and ceiling alloy" },
      { name: "5052 aluminium perforated sheet", note: "Strongest of the three; marine air and structural panels" },
      { name: "Anodised perforated sheet", note: "Natural, bronze and black; harder than paint" },
      { name: "Powder coated panels", note: "Any RAL shade, applied after punching" },
      { name: "Fine perforated aluminium", note: "Sub-millimetre holes for grilles, speakers and filters" },
    ],
    specs: [
      { label: "Alloys", value: "1050, 3003, 5052" },
      { label: "Thickness", value: "0.5 – 6 mm" },
      { label: "Density", value: "2,700 kg/m³", note: "About a third of steel" },
      { label: "Hole sizes", value: "0.5 – 50 mm" },
      { label: "Max sheet", value: "2200 × 4000 mm" },
      { label: "Open area", value: "5 – 80%" },
      { label: "Finishes", value: "Mill, anodised, RAL powder coat" },
      { label: "Flatness note", value: "1.5 mm+ or returned edge above ~1 m panels" },
    ],
    materials: ["Aluminium"],
    applications: [
      "Building facades & rain screens",
      "Metal ceilings & soffits",
      "Sunshades & louvres",
      "Signage & backlit panels",
      "Speaker grilles & ventilation",
      "Lightweight filter frames",
    ],
    faqs: [
      {
        q: "Which aluminium alloy should I specify?",
        a: "3003 for most facade and ceiling work — a good balance of strength and formability. 1050 if the panel is decorative and will be anodised, since it takes the finish best. 5052 where the panel is structural or faces marine air, and where it needs to hold a fold.",
      },
      {
        q: "Anodised or powder coated?",
        a: "Anodising if you want a metallic finish that will not chip — natural, bronze, black — and a harder surface. Powder coating if the architect has specified a RAL colour. Anodising is integral to the metal, so it wears better at edges; powder coating offers far more colours.",
      },
      {
        q: "Will thin perforated aluminium stay flat?",
        a: "Not at high open area in large panels. A 1 mm sheet at 40% open area over a metre square will oil-can visibly. Specify 1.5–2 mm, or let us return the edges, which stiffens the panel without adding thickness across the face.",
      },
      {
        q: "Do you deburr aluminium perforated sheet?",
        a: "On visible work, always — aluminium is soft and burrs readily, and a burr you cannot see on a facade is one you can feel on a handrail or a ceiling tile. On concealed work we leave it as punched unless you ask.",
      },
    ],
    patterns: ["round60", "straightRound", "hexStag", "squareStag", "round45"],
    related: ["perforated-aluminium-facade-panel", "perforated-ceiling-mesh", "ss-perforated-sheet", "copper-brass-perforated-sheet"],
    priority: 0.9,
  },

  "copper-brass-perforated-sheet": {
    slug: "copper-brass-perforated-sheet",
    family: "sheet",
    name: "Copper & brass perforated sheet",
    heading: "Copper & brass perforated sheet",
    metaTitle: "Copper & Brass Perforated Sheet — Mumbai",
    metaDescription:
      "Copper and brass perforated sheet, 0.5–4 mm, for decorative screens, grilles and filtration. Punched and deburred in Bhayandar, Mumbai. Samples on request.",
    keywords: [
      "copper perforated sheet",
      "brass perforated sheet manufacturer",
      "perforated brass sheet price India",
      "decorative copper mesh panel",
      "perforated copper plate supplier Mumbai",
    ],
    lead: "Specified for appearance more often than performance, and worth treating accordingly. Soft metals, careful tooling, deburred edges, lacquered if the finish has to hold.",
    body: [
      "Copper and brass are the decorative end of what we punch — restaurant screens, instrument grilles, lamp shades, temple jali, furniture fronts. They are also the metals where the punch tool has to be handled most carefully, because both are soft and both work-harden as they deform. A pattern that runs happily in stainless can tear the webs between holes in brass if the web is thinner than the sheet, so we keep the web width at or above the thickness in these metals and say so when a drawing asks for less.",
      "Copper is also used in filtration, where its properties rather than its looks are the point — knitted copper mesh in demister service, copper filter screens where the stream would attack steel, and electrical screening where conductivity matters. That work is specified on mesh and alloy, not on finish.",
      "Both metals move after delivery. Copper patinates, going from bright pink through brown to green depending on exposure, and it does so unevenly wherever hands touch it. Brass dulls and develops fingerprints. If the architect wants the as-delivered brightness held, the panel has to be lacquered, and we will quote it that way; if the patina is the intent, we leave it bare and note it on the drawing so nobody is surprised in six months.",
    ],
    items: [
      { name: "Copper perforated sheet", note: "0.5–4 mm, decorative and filtration grades" },
      { name: "Brass perforated sheet", note: "Polished, brushed or antique finish" },
      { name: "Decorative grilles", note: "Instrument, speaker, cabinet and radiator grilles" },
      { name: "Lacquered panels", note: "Clear lacquer to hold the bright finish" },
      { name: "Copper filter screens", note: "Where process chemistry rules out steel" },
      { name: "Fine perforated foil", note: "Light gauge for electrical and screening work" },
    ],
    specs: [
      { label: "Materials", value: "Copper, brass" },
      { label: "Thickness", value: "0.5 – 4 mm" },
      { label: "Hole sizes", value: "0.5 – 25 mm" },
      { label: "Minimum web", value: "≥ sheet thickness", note: "Softer than steel — thin webs tear" },
      { label: "Max sheet", value: "2200 × 4000 mm" },
      { label: "Edge finish", value: "Deburred as standard" },
      { label: "Finishes", value: "Natural, polished, brushed, antique, lacquered" },
      { label: "Weathering", value: "Copper patinates; brass dulls unless lacquered" },
    ],
    materials: ["Copper", "Brass"],
    applications: [
      "Decorative screens & jali",
      "Instrument & speaker grilles",
      "Lighting & lamp shades",
      "Furniture & cabinet fronts",
      "Copper filtration screens",
      "Electrical & EMI screening",
    ],
    faqs: [
      {
        q: "Can you punch a fine pattern in brass?",
        a: "Within limits. Brass work-hardens as it deforms, so webs thinner than the sheet thickness tend to tear. Send the pattern and the thickness and we will tell you whether it will run as drawn or needs the pitch opening slightly — far better than finding out on the first sheet.",
      },
      {
        q: "Will the copper go green?",
        a: "Outdoors, yes — through brown to a green patina over years, and unevenly where it is handled or where water runs. Indoors it will darken more slowly. Lacquering holds the delivered colour; leaving it bare lets it weather. Both are legitimate, but the choice should be made before fabrication.",
      },
      {
        q: "Do you supply perforated copper for filtration rather than decoration?",
        a: "Yes. Copper filter screens and knitted copper mesh for demister pads are both regular work, specified on mesh size and alloy rather than finish. The filtration pages cover that side.",
      },
      {
        q: "Is there a minimum order for brass or copper?",
        a: "Practically, a sheet. These are expensive metals and we would rather quote a single sheet accurately than hold stock in a pattern nobody else wants. Sample pieces for finish approval we send free.",
      },
    ],
    patterns: ["ornamental", "round45", "hexStag", "squareStag"],
    related: ["decorative-perforated-screen", "ss-perforated-sheet", "wire-mesh-filter-screen", "aluminium-perforated-sheet"],
    priority: 0.8,
  },

  "monel-perforated-sheet": {
    slug: "monel-perforated-sheet",
    family: "sheet",
    name: "Monel & titanium perforated sheet",
    heading: "Monel & titanium perforated sheet",
    metaTitle: "Monel & Titanium Perforated Sheet — Mumbai",
    metaDescription:
      "Monel 400 and titanium perforated sheet for seawater, acid and chloride duty. Export documentation and test certificates handled in-house. Bhayandar, Mumbai.",
    keywords: [
      "monel perforated sheet",
      "monel 400 perforated plate",
      "titanium perforated sheet India",
      "monel demister pad mesh",
      "specialty alloy perforated sheet exporter",
    ],
    lead: "For service where even 316L is not enough. Monel 400 and titanium, perforated to tolerance, with the material test certificates and export paperwork handled here rather than through an agent.",
    body: [
      "Monel 400 is a nickel-copper alloy specified where chlorides or hydrofluoric acid would destroy stainless — seawater intakes, brine streams, refinery overheads, marine demister pads. Titanium goes a step further in oxidising chemical service and in heat exchangers, at a third less weight than steel. Both are expensive enough that nobody specifies them casually, and both reward getting the perforation right the first time.",
      "These alloys are also the hardest things we punch. Monel work-hardens rapidly and galls against tool steel; titanium has a tendency to spring back and to pick up on the punch face. Tool life in both is a fraction of what it is in stainless, lead times are longer, and the minimum hole-to-thickness ratio we are prepared to quote is more conservative. That is why we would rather discuss the specification than take a drawing over email and hope.",
      "Documentation is usually what decides these orders rather than price. Mill test certificates, heat-number traceability from coil to finished sheet, positive material identification on request, and — for overseas buyers — the commercial invoice, packing list and certificate of origin. We have held import-export code 0304084174 for years and handle that paperwork in-house, so the certificates arrive with the goods rather than a fortnight behind them.",
    ],
    items: [
      { name: "Monel 400 perforated sheet", note: "Seawater, brine and HF acid service" },
      { name: "Titanium perforated sheet", note: "Aggressive oxidising chemistry, heat exchangers" },
      { name: "Monel knitted mesh & demister pads", note: "Marine and offshore separation duty" },
      { name: "Perforated cylinders & baskets", note: "Rolled and seam-welded in specialty alloy" },
      { name: "SS 316L perforated plate", note: "Where 316L is the specified grade, not a substitute" },
      { name: "Heat-traceable production", note: "Coil heat number carried to the finished sheet" },
    ],
    specs: [
      { label: "Materials", value: "Monel 400, titanium, SS 316L" },
      { label: "Thickness", value: "0.8 – 8 mm" },
      { label: "Hole sizes", value: "1 – 50 mm" },
      { label: "Max sheet", value: "2200 × 4000 mm" },
      { label: "Certification", value: "EN 10204 3.1, heat traceability, PMI on request" },
      { label: "Export code", value: "IEC 0304084174" },
      { label: "Documentation", value: "Invoice, packing list, certificate of origin in-house" },
      { label: "Lead time", value: "Longer than stainless — alloy procurement" },
    ],
    materials: ["Monel", "Titanium", "SS 316"],
    applications: [
      "Seawater intake & cooling screens",
      "Refinery overhead demister pads",
      "Brine & chlor-alkali plant internals",
      "Offshore and marine equipment",
      "Heat exchanger components",
      "Export OEM supply",
    ],
    faqs: [
      {
        q: "When is Monel justified over SS 316L?",
        a: "Chlorides at concentration and temperature, hydrofluoric acid, and sustained seawater immersion. 316L handles coastal air and moderate chloride streams; it pits in warm seawater and fails in HF. If an inspection body has specified Monel, we would not talk you out of it — but if the specification is open, tell us the service and we will say honestly which is enough.",
      },
      {
        q: "Do you hold Monel and titanium in stock?",
        a: "Not as a rule — these alloys are procured against the order, which is why the lead time is longer than for stainless. Tell us the quantity and grade early and we will confirm the mill availability before you commit to a delivery date.",
      },
      {
        q: "Can you supply with heat-number traceability?",
        a: "Yes. The coil heat number is carried through to the finished sheet and appears on the certificate. Positive material identification on the delivered part can be arranged, as can third-party inspection by a named agency — ask at enquiry, not at despatch.",
      },
      {
        q: "Do you export directly?",
        a: "Yes. We hold import-export code 0304084174 and handle the documentation in-house rather than through an agent — commercial invoice, packing list, certificate of origin and material test certificates as required by the destination.",
      },
    ],
    patterns: ["round60", "straightRound", "squareStag"],
    related: ["ss-perforated-sheet", "demister-pad", "strainer-basket", "custom-perforated-sheet"],
    priority: 0.8,
  },

  "punching-plate": {
    slug: "punching-plate",
    family: "sheet",
    name: "Punching plate",
    heading: "Punching plate — thick perforated plate",
    metaTitle: "Punching Plate & Thick Perforated Plate",
    metaDescription:
      "Punching plate — thick perforated plate to 14 mm, punched or laser cut, in MS, stainless and alloy. Screens for crushers, chutes and hoppers. Mumbai.",
    keywords: [
      "punching plate",
      "thick perforated plate manufacturer",
      "perforated plate 10mm 12mm",
      "heavy duty perforated screen plate",
      "punched plate screen India",
    ],
    lead: "The heavy end of perforation. Plate from 6 mm to 14 mm, punched or laser cut, for screens that take impact rather than light.",
    body: [
      "Punching plate — the trade name for thick perforated plate — is a different job from sheet perforation. Above about 6 mm the press is working near its limit, the punch loads go up with the square of nothing convenient, and the governing constraint stops being the pattern and starts being the tonnage available. A 10 mm plate at 40% open area in one pass is not a realistic request; the same plate perforated in stages, or with the pattern re-nested, is.",
      "What thick plate buys you is a screen that survives abrasion and impact: crusher discharge screens, chute liners, trommel panels, hopper and bunker screens, de-watering decks. Here the hole is a wear part. Open area trades directly against remaining web, and a screen specified for maximum throughput will fail at the webs long before one specified a few percent tighter.",
      "Fourteen millimetres is the limit on the press and on the fibre laser alike, so choosing between them is not a question of thickness. The punch needs the hole diameter to be at least the plate thickness; the laser imposes no such ratio, which makes it the route for small holes in thick plate — a 4 mm hole in 10 mm plate is a laser job, not a punching job, and quoting it as punching would be dishonest. Laser is slower and dearer per hole, so we put work on it where it is the only honest answer, not by default.",
      "Plate at this thickness also needs its edges and flatness thought about. Punching leaves a pronounced burr on the exit face and induces bow across the plate; we flatten after perforation and can grind the burr where the screen beds against a frame.",
    ],
    items: [
      { name: "Punched plate 6–14 mm", note: "MS, CRCA, stainless and alloy" },
      { name: "Laser cut plate to 14 mm", note: "Small holes in thick plate, no hole-to-thickness limit" },
      { name: "Crusher & chute screens", note: "Abrasion duty, open area traded against web strength" },
      { name: "Trommel & drum panels", note: "Rolled to radius after perforation" },
      { name: "Hopper & bunker screens", note: "Heavy gauge with reinforced edges" },
      { name: "De-watering & dewater decks", note: "Slotted plate for solids separation" },
    ],
    specs: [
      { label: "Materials", value: "MS, CRCA, SS 304, SS 316, alloy" },
      { label: "Thickness", value: "6 – 14 mm, punched or laser cut" },
      { label: "Hole sizes", value: "From 4 mm (laser), ≥ thickness (punched)" },
      { label: "Max plate", value: "2200 × 4000 mm" },
      { label: "Open area", value: "5 – 50%", note: "Web strength governs at this gauge" },
      { label: "Post-processing", value: "Flattened; burr ground on request" },
      { label: "Forming", value: "Rolled to radius for drums and trommels" },
      { label: "Finishes", value: "Mill, painted, hot dip galvanised" },
    ],
    materials: ["MS", "SS 304", "SS 316"],
    applications: [
      "Crusher discharge screens",
      "Chute & hopper liners",
      "Trommel & drum screens",
      "De-watering decks",
      "Mining & aggregate screening",
      "Heavy machine guards",
    ],
    faqs: [
      {
        q: "What is the thickest plate you can perforate?",
        a: "Fourteen millimetres, punched or laser cut — the two reach the same thickness. Punched work needs the hole diameter to be at least the plate thickness; laser has no such limit, which is why small holes in thick plate go to the laser even though it costs more per hole.",
      },
      {
        q: "Can I have 40% open area in 10 mm plate?",
        a: "Not in one operation, and probably not at all in a screen that has to survive. At that gauge the remaining web is what carries impact load, and a screen specified for maximum open area tends to fail at the webs. Tell us the duty and we will propose an open area the plate will live with.",
      },
      {
        q: "Does thick punched plate come out flat?",
        a: "Not as punched — perforating induces bow and leaves a heavy burr on the exit face. We flatten afterwards as standard and grind the burr where the screen has to bed against a frame. Say if it does.",
      },
      {
        q: "Can the plate be rolled to a radius after punching?",
        a: "Yes, for trommels, drum screens and cylinders. Perforate flat, then roll. Tell us the finished radius at enquiry because the pattern orientation relative to the roll axis affects both the forming and the finished aperture.",
      },
    ],
    patterns: ["round60", "straightRound", "straightRect", "endSlot"],
    related: ["ms-perforated-sheet", "ss-perforated-sheet", "vibrating-screen-mesh", "custom-perforated-sheet"],
    priority: 0.8,
  },

  /* ───────────────────────── Filtration media ───────────────────────── */

  "demister-pad": {
    slug: "demister-pad",
    family: "filtration",
    name: "Demister pads",
    heading: "Demister pads & mist eliminators",
    metaTitle: "Demister Pad & Mist Eliminator — Mumbai",
    metaDescription:
      "Demister pads and wire mesh mist eliminators in SS 304, 316L, Monel and copper. ≥99% removal at 5µm. Sized with Souders–Brown. Bhayandar, Mumbai. Get a quote.",
    keywords: [
      "demister pad",
      "demister pad manufacturer Mumbai",
      "wire mesh mist eliminator",
      "demister pad price",
      "knitted wire mesh demister supplier India",
    ],
    lead: "Knitted wire mesh pads that take entrained droplets out of a gas stream — ≥99% removal down to 5 microns, in SS 304, 316L, Monel and copper.",
    body: [
      "A demister pad works by impaction. Gas carrying liquid droplets passes through a thick layer of knitted wire; the gas follows the tortuous path between the wires, the droplets cannot turn fast enough, and they strike a wire, coalesce, and drain back down. Nothing is filtered in the sieving sense — which is why a pad with 97% voidage removes droplets a tiny fraction of its own pore size.",
      "The number that governs the design is the gas velocity. Below the design velocity the droplets lack the inertia to impact and efficiency drops; above it the drainage cannot keep up, the pad floods, and liquid is re-entrained out of the top — which is worse than having no pad at all. The Souders–Brown equation sets the velocity from the two phase densities and a K factor that depends on the service, and from that you get the required pad area and hence the vessel diameter. Our demister selector runs that calculation, and the sizing note works an example through by hand.",
      "Standard construction is 100–150 mm of knitted mesh at 110–150 kg/m³ density on a grid, which gives ≥99% removal at 5 micron in clean service. Dirtier streams get a lower density and more thickness so that solids have somewhere to go before the pad plugs; vacuum service gets a lower K; high-pressure separators often get a thinner pad at higher density. There is no single right pad, which is why we ask about the service before quoting one.",
      "Material follows the chemistry, not the budget. SS 304 for clean, non-chloride duty; 316L wherever chlorides are present, which in coastal Mumbai is most of the time; Monel for seawater and acid; copper and galvanised for specific legacy specifications. Pads are supplied in one piece for small vessels, or in segments sized to pass the manhole for anything that cannot be split in place.",
    ],
    items: [
      { name: "Standard demister pads", note: "100–150 mm knitted mesh on a grid, ≥99% at 5µm" },
      { name: "Segmented pads", note: "Sized to pass the vessel manhole and assemble inside" },
      { name: "High-efficiency pads", note: "Finer wire and higher density for sub-micron carry-over" },
      { name: "Vane-pack & coalescer combinations", note: "Where pressure drop or liquid loading rules out mesh alone" },
      { name: "Monel & 316L pads", note: "Seawater, brine and amine service" },
      { name: "Replacement pads to sample", note: "Send the old pad; we match density, wire and grid" },
    ],
    specs: [
      { label: "Efficiency", value: "≥ 99% at 5 µm", note: "Clean service, at design velocity" },
      { label: "Pad thickness", value: "100 – 150 mm typical" },
      { label: "Mesh density", value: "110 – 150 kg/m³" },
      { label: "Wire diameter", value: "0.10 – 0.28 mm" },
      { label: "Voidage", value: "97 – 99%" },
      { label: "Pressure drop", value: "Typically < 25 mm WC" },
      { label: "Materials", value: "SS 304, SS 316L, Monel, copper, GI" },
      { label: "Max diameter", value: "One piece to 1200 mm; segmented beyond" },
    ],
    materials: ["SS 304", "SS 316", "Monel", "Copper", "GI"],
    applications: [
      "Knock-out drums & separators",
      "Refinery column overheads",
      "Amine & glycol contactors",
      "Evaporators & crystallisers",
      "Scrubber outlets",
      "Steam drums & flash vessels",
    ],
    faqs: [
      {
        q: "How do I size a demister pad?",
        a: "From the gas velocity, not from the flow rate alone. The Souders–Brown equation gives the maximum velocity from the vapour and liquid densities and a K factor for the service; dividing the volumetric flow by that velocity gives the required pad area. Our demister selector does the arithmetic from vessel diameter, flow and densities, and the sizing note shows a worked example.",
      },
      {
        q: "What happens if the gas velocity is too high?",
        a: "The pad floods. Drainage cannot keep up with the liquid being collected, the pad holds liquid, pressure drop climbs, and droplets are re-entrained off the top face — so a flooded pad can carry over more liquid than no pad at all. That is why the velocity, not the pad, is the first thing to check when a separator starts carrying over.",
      },
      {
        q: "SS 304 or 316L for a demister pad?",
        a: "316L whenever chlorides are present — seawater, brine, coastal air, amine systems. 304 is adequate for clean hydrocarbon and air service. The wire in a pad is 0.1–0.28 mm, so a pitting mechanism that would take years to matter in a plate can sever a wire in months; this is not a place to economise on grade.",
      },
      {
        q: "Can you make a pad to fit an existing vessel?",
        a: "Yes, and segmented so it passes the manhole. Send the vessel internal diameter, the manhole size, the existing grid or support ring detail, and ideally a piece of the old pad — matching the density and wire diameter from a sample is more reliable than matching it from a datasheet that may not describe what was actually installed.",
      },
      {
        q: "What is the pressure drop across a demister pad?",
        a: "Typically under 25 mm water column when clean and running at design velocity. It rises as the pad loads with solids, which is why a dirty service gets a lower-density pad and more thickness — the solids have somewhere to accumulate before the drop becomes a process problem.",
      },
    ],
    related: ["wire-mesh-filter-screen", "monel-perforated-sheet", "strainer-basket", "ss-perforated-sheet"],
    priority: 0.9,
  },

  "wire-mesh-filter-screen": {
    slug: "wire-mesh-filter-screen",
    family: "filtration",
    name: "Wire mesh filter screens",
    heading: "Wire mesh filter screens & filter discs",
    metaTitle: "Wire Mesh Filter Screens — Mumbai",
    metaDescription:
      "Wire mesh filter screens, filter discs and multilayer elements in SS 304 and 316L, 20–400 mesh. Cut, spot-welded or rimmed to your drawing. Mumbai.",
    keywords: [
      "wire mesh filter screen",
      "filter mesh disc manufacturer",
      "ss 316 filter screen supplier Mumbai",
      "woven wire mesh filter India",
      "multilayer sintered filter mesh",
    ],
    lead: "Woven and knitted mesh made up into filter screens, discs and elements — cut, rimmed, spot-welded or sandwiched, to the drawing or to the old part.",
    body: [
      "A filter screen is mesh plus whatever holds it in place, and most of the engineering is in the second part. Loose mesh in a housing will deform, bypass at the edges and eventually tear at the clamping face. We make the mesh up: rimmed discs with a rolled edge, mesh spot-welded to a perforated backing plate, multilayer sandwiches with a coarse support behind a fine filtering layer, and mesh clamped into frames.",
      "Mesh count is the usual specification — 20 mesh to 400 mesh — but it is aperture and wire diameter that determine what passes, and two 100-mesh cloths from different mills can differ noticeably in both. For anything where the cut point matters we work from aperture in microns rather than mesh number, and say which weave: plain for general duty, twill for finer apertures in a given wire, and Dutch weave where the particle retention has to be well below what a plain weave of the same wire can give.",
      "Fine mesh on its own has almost no strength, which is why multilayer construction exists. A typical element is a 5–20 micron Dutch-weave filtering layer, a coarse mesh behind it for drainage, and a perforated plate behind that to take the differential pressure. Built that way an element can be back-flushed and reused for years; built as a single layer it collapses on the first pressure spike.",
    ],
    items: [
      { name: "Filter discs", note: "Cut and rimmed, single or multilayer, to diameter" },
      { name: "Mesh on perforated backing", note: "Spot-welded to a punched plate for pressure duty" },
      { name: "Multilayer filter elements", note: "Fine layer, drainage layer, support plate" },
      { name: "Framed mesh panels", note: "Mesh clamped or welded into MS or SS frames" },
      { name: "Knitted mesh filters", note: "Compressible knitted mesh for coalescing duty" },
      { name: "Conical & cylindrical screens", note: "Formed and seam-welded mesh elements" },
    ],
    specs: [
      { label: "Mesh range", value: "20 – 400 mesh" },
      { label: "Aperture", value: "5 µm – 1 mm" },
      { label: "Weaves", value: "Plain, twill, plain Dutch, twill Dutch" },
      { label: "Materials", value: "SS 304, SS 316L, brass, copper, GI" },
      { label: "Construction", value: "Rimmed, spot-welded, multilayer, framed" },
      { label: "Backing", value: "Perforated plate, coarse mesh or both" },
      { label: "Shapes", value: "Disc, panel, cone, cylinder, bespoke" },
      { label: "Edge options", value: "Rolled rim, welded band, bare cut" },
    ],
    materials: ["SS 304", "SS 316", "Brass", "Copper", "GI"],
    applications: [
      "In-line and basket filters",
      "Polymer and extruder screens",
      "Hydraulic and lube oil filtration",
      "Pharmaceutical process filters",
      "Paint and ink straining",
      "Air intake and vent screens",
    ],
    faqs: [
      {
        q: "Should I specify mesh count or micron rating?",
        a: "Micron, if the cut point matters. Mesh count counts openings per inch and says nothing directly about aperture, because that also depends on wire diameter — two 100-mesh cloths can have noticeably different apertures. Give us the particle size you need to retain and we will choose mesh, wire and weave to achieve it.",
      },
      {
        q: "What is a Dutch weave and when do I need it?",
        a: "A weave with different warp and weft wire diameters, which produces a much smaller effective aperture than a plain weave of the same wire. It is how you get down to 5–20 micron retention with mesh robust enough to handle. For anything above about 50 micron a plain or twill weave is cheaper and easier to clean.",
      },
      {
        q: "Will fine mesh hold up to pressure?",
        a: "Not alone. A fine filtering layer needs a coarse drainage mesh and a perforated support plate behind it to carry the differential. Built as a multilayer element it will take back-flushing for years; built as a single layer it deforms on the first pressure spike and then bypasses.",
      },
      {
        q: "Can you copy an existing filter element?",
        a: "Usually, and that is the most reliable way to order. Send the old element — we will measure the mesh, wire diameter, weave, backing and rim detail and reproduce it. A drawing from the equipment manual often describes what was specified rather than what was fitted.",
      },
    ],
    related: ["demister-pad", "strainer-basket", "ss-perforated-sheet", "perforated-test-sieve"],
    priority: 0.8,
  },

  "strainer-basket": {
    slug: "strainer-basket",
    family: "filtration",
    name: "Strainer baskets & cylinders",
    heading: "Strainer baskets & perforated cylinders",
    metaTitle: "Strainer Baskets & Filter Cylinders — Mumbai",
    metaDescription:
      "Perforated strainer baskets, filter cylinders and temporary cone strainers in SS 304, 316L and MS. Made to flange size and open area. Bhayandar, Mumbai.",
    keywords: [
      "strainer basket manufacturer",
      "perforated strainer basket SS 316",
      "basket strainer screen supplier Mumbai",
      "temporary cone strainer",
      "perforated cylinder filter element",
    ],
    lead: "Perforated baskets, cylinders and cone strainers — rolled, seam-welded and rimmed to suit the housing you already have.",
    body: [
      "A basket strainer is a perforated cylinder with a flange or a rim, and the thing that makes it work or fail is the ratio of open area to pipe area. The rule most process engineers use is that the strainer's net open area should be at least three to four times the cross-sectional area of the pipe — less than that and the strainer itself becomes the restriction, pressure drop climbs, and the basket collapses the first time it blinds with debris.",
      "That ratio drives the construction. For a given basket diameter, the only ways to increase open area are a larger hole, a tighter pitch, or a longer basket; all three have limits, and when they run out the answer is mesh lining over a coarser perforated carrier rather than finer perforation. We make both, and we will tell you which your duty needs.",
      "Temporary cone strainers — the witch's hat fitted in a flange during commissioning to catch welding slag and construction debris — are a different animal. They are meant to be removed, so they are built light, but they still have to survive a start-up transient with a blinding screen. We make them in perforated plate with a mesh lining and a reinforced rim, in the standard flange sizes, and we keep the handle long enough to actually get them out.",
      "Baskets are supplied with the lifting handle, the drain plug boss and the gasket seat detail to match the existing housing. Send the old basket if you have it — dimensions off a worn basket are more reliable than dimensions off a strainer catalogue.",
    ],
    items: [
      { name: "Basket strainer screens", note: "Perforated cylinder with rim or flange, to housing size" },
      { name: "Mesh-lined baskets", note: "Fine mesh over a perforated carrier for low micron duty" },
      { name: "Temporary cone strainers", note: "Commissioning strainers in standard flange sizes" },
      { name: "Y-strainer screens", note: "Replacement screens for Y-type and T-type bodies" },
      { name: "Perforated cylinders", note: "Seam-welded tubes for filters and distributors" },
      { name: "Suction & foot strainers", note: "Pump intake screens with coarse perforation" },
    ],
    specs: [
      { label: "Materials", value: "SS 304, SS 316L, MS, Monel" },
      { label: "Plate thickness", value: "1 – 4 mm" },
      { label: "Perforation", value: "1.5 – 10 mm holes" },
      { label: "Open area rule", value: "≥ 3–4 × pipe cross-section" },
      { label: "Mesh lining", value: "40 – 200 mesh over the perforation" },
      { label: "Construction", value: "Rolled, seam-welded, rimmed or flanged" },
      { label: "Fittings", value: "Lifting handle, drain boss, gasket seat" },
      { label: "Sizes", value: "To suit standard flanges or your housing" },
    ],
    materials: ["SS 304", "SS 316", "MS", "Monel"],
    applications: [
      "Pump suction protection",
      "Pipeline basket strainers",
      "Commissioning & start-up strainers",
      "Cooling water intakes",
      "Effluent and process lines",
      "Oil and lube circuits",
    ],
    faqs: [
      {
        q: "How much open area should a strainer basket have?",
        a: "At least three to four times the cross-sectional area of the pipe, net of the mesh if it is lined. Below that the strainer becomes the restriction in the line: pressure drop climbs, the basket deforms when it blinds, and the pump sees a suction problem that looks like a pump fault.",
      },
      {
        q: "Perforated plate or mesh lining?",
        a: "Perforation alone down to roughly 1.5 mm holes. Below that, a fine mesh lining over a coarser perforated carrier is stronger, cheaper and easier to clean than fine perforation in the basket wall. The carrier takes the pressure; the mesh does the filtering.",
      },
      {
        q: "Can you make a replacement basket for an existing strainer?",
        a: "Yes, and sending the old basket is the best way to order one. We will match the diameter, height, rim detail, handle and perforation. Catalogue dimensions for a strainer body often do not match what is actually in the line after a repair or two.",
      },
      {
        q: "Do you supply temporary cone strainers for commissioning?",
        a: "Yes, in standard flange sizes, perforated plate with a mesh lining and a reinforced rim. Tell us the line size, the rating and whether the flow is into or out of the cone — fitting one the wrong way round is a surprisingly common commissioning failure.",
      },
    ],
    related: ["wire-mesh-filter-screen", "demister-pad", "ss-perforated-sheet", "punching-plate"],
    priority: 0.8,
  },

  "vibrating-screen-mesh": {
    slug: "vibrating-screen-mesh",
    family: "filtration",
    name: "Vibrating screen mesh",
    heading: "Vibrating screen mesh & screen cloth",
    metaTitle: "Vibrating Screen Mesh & Cloth — Mumbai",
    metaDescription:
      "Vibrating screen mesh, screen cloth and hooked screen panels in high-carbon spring steel, SS 304 and 316. Made to deck size with hooks. Bhayandar, Mumbai.",
    keywords: [
      "vibrating screen mesh",
      "screen cloth manufacturer Mumbai",
      "hooked vibrating screen panel",
      "spring steel screen mesh supplier",
      "sieve screen mesh for vibro screen",
    ],
    lead: "Screen cloth and hooked panels made to the deck, in high-carbon spring steel for abrasion or stainless where the product demands it.",
    body: [
      "Screen cloth on a vibrating deck is a consumable, and the reason it fails is almost always tension rather than wear. A cloth that is not pulled tight across the deck flaps, the wires fatigue at the crimp, and it tears at the hook line long before the apertures have worn. So the panel has to be made to the deck — hook form, hook length, overall width and crimp pitch all matching the tensioning rails — and that means measurements from the machine, not from the manual.",
      "Material choice is a wear-against-contamination decision. High-carbon spring steel is the standard for aggregates, sand and minerals: it is harder than stainless, so it lasts materially longer under abrasion. Stainless 304 or 316 is specified where the product cannot pick up iron — food, pharmaceutical, chemical — and is accepted as a shorter-lived screen in exchange.",
      "Aperture and wire diameter together set both the cut and the life. A heavier wire at the same aperture means a lower open area and less throughput but a longer-lived screen; a lighter wire gives throughput and a shorter life. Most operations settle this empirically over a few changes, and we will supply a trial panel in two wire diameters so the comparison is on the same machine rather than on paper.",
      "We also make the perforated and slotted plate decks that replace cloth in heavy duty, and polyurethane-free hooked panels where the deck has no provision for tensioning.",
    ],
    items: [
      { name: "Hooked screen panels", note: "Hook form and length matched to the deck rails" },
      { name: "Flat screen cloth", note: "Cut to deck size, crimped or plain" },
      { name: "Spring steel screen mesh", note: "High-carbon wire for abrasive duty" },
      { name: "Stainless screen cloth", note: "304 and 316 for food, pharma and chemical product" },
      { name: "Slotted & perforated decks", note: "Plate decks for heavy wear and de-watering" },
      { name: "Trial panels", note: "Two wire diameters, same aperture, for on-machine comparison" },
    ],
    specs: [
      { label: "Materials", value: "High-carbon spring steel, SS 304, SS 316" },
      { label: "Aperture", value: "0.5 – 50 mm" },
      { label: "Wire diameter", value: "0.3 – 8 mm" },
      { label: "Weaves", value: "Plain, crimped, piano wire, harp" },
      { label: "Hook forms", value: "To suit deck — specify or send a sample" },
      { label: "Max panel", value: "2200 mm wide" },
      { label: "Edge options", value: "Hooked, hemmed, bare, polyurethane-bound" },
      { label: "Plate decks", value: "Perforated or slotted, to 14 mm" },
    ],
    materials: ["SS 304", "SS 316", "MS"],
    applications: [
      "Aggregate & sand screening",
      "Mineral and ore classification",
      "Grain and pulse grading",
      "Chemical and fertiliser screening",
      "Sugar and food grading",
      "De-watering decks",
    ],
    faqs: [
      {
        q: "Why does screen cloth tear at the hook line?",
        a: "Almost always under-tensioning. A loose cloth flaps on the deck, the wires fatigue at the crimp and the panel fails at the hooks while the apertures still look new. Check the tensioning rails and the hook length before blaming the mesh — and send us the hook detail off the machine so the replacement fits the rails properly.",
      },
      {
        q: "Spring steel or stainless?",
        a: "Spring steel for abrasion — aggregates, minerals, sand. It is harder and lasts significantly longer. Stainless where the product cannot pick up iron: food, pharmaceutical, chemical. You trade screen life for product purity, and the decision belongs to the product rather than the maintenance budget.",
      },
      {
        q: "How do I choose the wire diameter?",
        a: "It trades throughput against life. Heavier wire at the same aperture means less open area and less throughput but a longer-lasting screen. We will supply trial panels in two wire diameters at the same aperture so you can compare on your own machine, which settles it faster than any calculation.",
      },
      {
        q: "Can you supply perforated plate decks instead of cloth?",
        a: "Yes, punched or slotted to 14 mm. Plate decks last far longer in heavy abrasive duty and in de-watering, at the cost of open area and weight. For fine screening cloth remains the better answer.",
      },
    ],
    patterns: ["straightRect", "endSlot", "sideSlot", "round60"],
    related: ["punching-plate", "huller-screen", "wire-mesh-filter-screen", "perforated-test-sieve"],
    priority: 0.8,
  },

  /* ─────────────────── Process & custom screens ─────────────────── */

  "huller-screen": {
    slug: "huller-screen",
    family: "industrial",
    name: "Huller screens",
    heading: "Huller screens & rice mill screens",
    metaTitle: "Huller Screens for Rice Mills — Mumbai",
    metaDescription:
      "Huller screens, herringbone and rice mill screens punched to your machine's pattern, in MS or stainless. Made in Bhayandar, Mumbai — send a sample for a quote.",
    keywords: [
      "huller screen",
      "rice mill huller screen manufacturer",
      "herringbone screen plate",
      "rice polisher screen supplier India",
      "dal mill screen",
    ],
    lead: "Screens for hullers, polishers and graders — punched and formed to your machine's pattern, in mild steel or stainless.",
    body: [
      "Huller and polisher screens are a replacement business: the machine exists, the screen wears out, and what is needed is a part that fits it exactly. Hole size, pitch, the burr direction, the roll radius, the bolt-hole positions and the edge reinforcement all have to match, and the quickest way to get all of that right is to send us the worn screen. We will measure it and reproduce it, including the wear pattern, which often tells us more about the duty than a drawing would.",
      "Burr direction is the detail that gets missed. In a huller the grain is rubbed against the screen, so the punching burr must face away from the grain path or it will both abrade the bran layer and tear at the kernel — a screen fitted the wrong way round polishes badly and breaks rice. We punch to the burr orientation the machine needs and mark the face.",
      "Herringbone screens — angled slots in a chevron pattern — do a different job: they grade and convey at once, moving material along the screen while the slots classify it. The chevron angle determines the conveying rate, so copying one is a matter of getting the angle as well as the slot right.",
      "Material is usually mild steel, because it is harder-wearing per rupee than stainless and the screen is a consumable. Where the mill is on a food-safety audit, or where the product is washed, stainless is specified and accepted as a shorter life.",
    ],
    items: [
      { name: "Huller screens", note: "Punched and rolled to the drum radius, burr direction marked" },
      { name: "Polisher screens", note: "Fine perforation for whitening and polishing cones" },
      { name: "Herringbone screens", note: "Chevron slots that grade and convey together" },
      { name: "Grader & sifter screens", note: "Flat punched plate for rotary and plansifter decks" },
      { name: "Dal & pulse mill screens", note: "Slot and round patterns for splitting and grading" },
      { name: "Aspirator & destoner decks", note: "Perforated decks for gravity separation" },
    ],
    specs: [
      { label: "Materials", value: "MS, CRCA, SS 304" },
      { label: "Thickness", value: "0.8 – 3 mm" },
      { label: "Hole sizes", value: "1 – 12 mm round, slot and oblong" },
      { label: "Forms", value: "Flat, rolled to radius, conical" },
      { label: "Burr direction", value: "Specified and marked on the part" },
      { label: "Edges", value: "Reinforced, hemmed or flanged to suit the machine" },
      { label: "Fixing", value: "Bolt holes punched in the same operation" },
      { label: "Ordering", value: "From a sample screen or a dimensioned drawing" },
    ],
    materials: ["MS", "SS 304", "GI"],
    applications: [
      "Rice hullers & whiteners",
      "Rice polishers",
      "Dal & pulse mills",
      "Grain graders & sifters",
      "Destoners & aspirators",
      "Flour and spice milling",
    ],
    faqs: [
      {
        q: "Can you copy a worn huller screen?",
        a: "Yes, and it is the best way to order. Send the old screen: we measure the hole size, pitch, pattern orientation, radius, bolt positions, edge detail and burr direction and reproduce it. The wear pattern also tells us how the machine is actually loaded, which sometimes suggests a better hole size than the original.",
      },
      {
        q: "Which way should the punching burr face?",
        a: "Away from the grain path. The grain is rubbed against the screen in a huller, so a burr facing into the flow abrades the kernel and increases breakage. We punch to the orientation your machine needs and mark the working face so it cannot be fitted the wrong way round.",
      },
      {
        q: "MS or stainless for mill screens?",
        a: "Mild steel for most mills — harder-wearing per rupee, and the screen is a consumable anyway. Stainless where a food-safety audit requires it or where the screen is washed down, accepting a shorter wear life in exchange.",
      },
      {
        q: "Can you roll the screen to the drum radius?",
        a: "Yes. We punch flat and roll afterwards, which is the only way to keep the hole shape true. Give us the finished internal radius and the pattern orientation relative to the roll axis, or send the old screen and we will take both off it.",
      },
    ],
    patterns: ["straightRound", "endSlot", "sideSlot", "round60"],
    related: ["de-stoner-dimple-plate", "vibrating-screen-mesh", "custom-perforated-sheet", "ms-perforated-sheet"],
    priority: 0.8,
  },

  "de-stoner-dimple-plate": {
    slug: "de-stoner-dimple-plate",
    family: "industrial",
    name: "De-stoner & dimple plates",
    heading: "De-stoner plates & embossed dimple plates",
    metaTitle: "De-stoner & Dimple Plates — Mumbai",
    metaDescription:
      "De-stoner plates, embossed dimple plates and raised-pattern sheet for gravity separation and grip. Made to pattern in Bhayandar, Mumbai. Request a quote.",
    keywords: [
      "de-stoner plate",
      "dimple plate manufacturer",
      "embossed perforated sheet",
      "destoner deck plate supplier India",
      "raised dimple sheet",
    ],
    lead: "Embossed rather than punched through. Dimples and raised patterns that give grip, stratification or stiffness where a hole would let material through.",
    body: [
      "A de-stoner deck separates stones from grain by fluidising a bed on an inclined, vibrating surface: the lighter grain floats and travels down-slope while the denser stones stay in contact with the deck and are walked up it. The deck surface has to grip the stones without abrading the grain, which is what the dimple pattern does — raised bosses that catch dense particles while presenting a smooth face to everything else.",
      "Because the dimples are embossed, not punched, the sheet stays closed. That matters: a de-stoner deck with holes in it would pass fines into the air chamber and change the fluidisation. Embossing also work-hardens the sheet locally, so a dimpled plate is noticeably stiffer than the plain sheet it came from — the reason the same process is used for walkway plate, tread plate and stiffened panels where no perforation is wanted at all.",
      "Dimple geometry is the specification: boss diameter, boss height, pitch and whether the pattern is staggered or in line. Those four numbers set the grip. Copying an existing deck is the usual way to order, and as with mill screens, the wear pattern on a worn deck is informative — flattened bosses at one end mean the air distribution has been uneven.",
      "We also emboss patterns purely for appearance and traction: raised-pattern cladding, non-slip steps, and textured panels where a flat sheet would show every handling mark.",
    ],
    items: [
      { name: "De-stoner deck plates", note: "Dimple pattern matched to boss diameter, height and pitch" },
      { name: "Embossed dimple sheet", note: "Raised bosses for grip and stiffness, no through-holes" },
      { name: "Tread & walkway plate", note: "Non-slip embossed patterns for steps and platforms" },
      { name: "Stiffened panels", note: "Embossing used to stiffen thin sheet without ribbing" },
      { name: "Textured cladding", note: "Decorative raised patterns that hide handling marks" },
      { name: "Combination plate", note: "Embossed and perforated in the same sheet" },
    ],
    specs: [
      { label: "Materials", value: "MS, CRCA, GI, SS 304, aluminium" },
      { label: "Thickness", value: "0.8 – 3 mm" },
      { label: "Boss diameter", value: "3 – 20 mm" },
      { label: "Boss height", value: "1 – 5 mm" },
      { label: "Arrangement", value: "Staggered or in-line" },
      { label: "Max sheet", value: "2200 × 4000 mm" },
      { label: "Through-holes", value: "None — sheet remains closed" },
      { label: "Ordering", value: "From a sample deck or four pattern dimensions" },
    ],
    materials: ["MS", "GI", "SS 304", "Aluminium"],
    applications: [
      "De-stoner & gravity separator decks",
      "Grain and pulse cleaning",
      "Walkways, steps & platforms",
      "Stiffened enclosure panels",
      "Decorative textured cladding",
      "Conveyor and chute liners",
    ],
    faqs: [
      {
        q: "What is the difference between a dimple plate and a perforated sheet?",
        a: "A dimple plate is embossed — the metal is pushed into a raised boss but not removed, so the sheet stays closed. A perforated sheet has the metal punched out. On a de-stoner that distinction is the whole point: holes would pass fines into the air chamber and upset the fluidisation.",
      },
      {
        q: "How do I specify a de-stoner deck?",
        a: "Four numbers: boss diameter, boss height, pitch and arrangement — staggered or in line. Those set the grip on the stones. Easiest is to send a piece of the worn deck; we will measure all four and also read the wear pattern, which often shows uneven air distribution.",
      },
      {
        q: "Does embossing stiffen the sheet?",
        a: "Noticeably, yes. The metal work-hardens locally at each boss, so a dimpled plate is stiffer than the plain sheet it was made from. That is why the same process is used to stiffen enclosure panels where no grip or separation is wanted.",
      },
      {
        q: "Can a sheet be both embossed and perforated?",
        a: "Yes, in two operations — perforate, then emboss between the holes, or the reverse depending on the pattern. Send the drawing; we will tell you which order works and whether the two patterns can coexist without tearing the webs.",
      },
    ],
    related: ["huller-screen", "custom-perforated-sheet", "punching-plate", "ms-perforated-sheet"],
    priority: 0.7,
  },

  "perforated-test-sieve": {
    slug: "perforated-test-sieve",
    family: "industrial",
    name: "Test sieves & sieve plates",
    heading: "Perforated test sieves & sieve plates",
    metaTitle: "Perforated Test Sieves & Sieve Plates",
    metaDescription:
      "Perforated test sieves and sieve plates to IS 460 / ISO 3310-2 aperture sizes, in SS 304 and brass frames. Made in Bhayandar, Mumbai. Ask for a quote.",
    keywords: [
      "perforated test sieve",
      "sieve plate manufacturer India",
      "IS 460 test sieve",
      "perforated plate sieve 200mm",
      "laboratory sieve supplier Mumbai",
    ],
    lead: "Round and square aperture sieve plates in standard frames, cut to IS 460 and ISO 3310-2 aperture series — for aggregate, mineral and pharmaceutical laboratories.",
    body: [
      "Above about 1 mm, sieving is done with perforated plate rather than woven wire, because a punched hole holds its size where a woven aperture distorts. The standards recognise this: ISO 3310-1 covers wire cloth sieves, ISO 3310-2 covers perforated plate, and the aperture series for plate sieves runs in round and square holes from roughly 1 mm up to 125 mm. IS 460 sets the equivalent Indian series.",
      "What makes a sieve plate a sieve rather than just a punched disc is aperture control. Every hole has to be within tolerance of the nominal, the plate has to be flat so that material does not hang at a raised web, and the holes must be free of the burr that punching naturally leaves — a burr narrows the effective aperture and will shift a particle-size distribution in a direction nobody notices until the results are questioned.",
      "We punch sieve plates to the standard aperture series and fit them into 200 mm and 300 mm frames in stainless or brass, with the aperture and the standard stamped on the frame. Non-standard apertures we make too, for process control where the cut point matters more than conformance to a series — but we will mark those clearly as non-standard rather than letting a laboratory assume otherwise.",
      "For certification against the standard, plates can be supplied with a dimensional inspection report listing measured apertures against nominal. Full third-party calibration we do not do in-house, and we will say so rather than implying a certificate we cannot issue.",
    ],
    items: [
      { name: "Round aperture sieve plates", note: "ISO 3310-2 / IS 460 series, 1 mm upward" },
      { name: "Square aperture sieve plates", note: "Square-hole series for aggregate grading" },
      { name: "200 mm framed sieves", note: "Standard laboratory frame in stainless or brass" },
      { name: "300 mm & 450 mm framed sieves", note: "Larger frames for aggregate and mineral work" },
      { name: "Non-standard apertures", note: "Process cut points, marked as non-standard" },
      { name: "Replacement sieve plates", note: "Plate only, to refit an existing frame" },
    ],
    specs: [
      { label: "Standards", value: "ISO 3310-2, IS 460 aperture series" },
      { label: "Apertures", value: "1 – 125 mm, round and square" },
      { label: "Plate materials", value: "SS 304, brass, MS" },
      { label: "Frame sizes", value: "200, 300, 450 mm" },
      { label: "Frame materials", value: "Stainless steel, brass" },
      { label: "Burr", value: "Removed — a burr narrows the effective aperture" },
      { label: "Flatness", value: "Flattened after punching" },
      { label: "Inspection", value: "Dimensional report on request" },
    ],
    materials: ["SS 304", "Brass", "MS"],
    applications: [
      "Aggregate & concrete testing",
      "Mineral and ore sizing",
      "Pharmaceutical granulation control",
      "Food and spice grading",
      "Fertiliser and chemical QC",
      "Foundry sand analysis",
    ],
    faqs: [
      {
        q: "When should I use a perforated plate sieve instead of wire cloth?",
        a: "Above roughly 1 mm aperture. A punched hole holds its dimension where a woven aperture distorts under handling and tapping, which is why ISO 3310-2 exists for plate sieves alongside 3310-1 for wire cloth. Below 1 mm, wire cloth is the practical choice.",
      },
      {
        q: "Are your sieves certified?",
        a: "We supply plates punched to the standard aperture series and can include a dimensional inspection report comparing measured apertures with nominal. We do not issue third-party calibration certificates in-house — if your laboratory accreditation needs one, the plate should go to a calibration house after manufacture and we will say so rather than implying otherwise.",
      },
      {
        q: "Why does the burr matter on a sieve plate?",
        a: "Because it narrows the effective aperture. A burr of a tenth of a millimetre around a 2 mm hole is a measurable shift in cut point, and it will bias a particle-size distribution in a way nobody questions until a result looks wrong. Sieve plates are deburred as a matter of course.",
      },
      {
        q: "Can you supply just the plate for an existing frame?",
        a: "Yes. Send the frame or its internal diameter and the aperture you need, and we will supply the plate cut to fit. Re-fitting an existing frame is usually a third of the cost of a new framed sieve.",
      },
    ],
    patterns: ["round60", "straightSquare", "squareStag", "straightRound"],
    related: ["vibrating-screen-mesh", "wire-mesh-filter-screen", "punching-plate", "custom-perforated-sheet"],
    priority: 0.7,
  },

  "custom-perforated-sheet": {
    slug: "custom-perforated-sheet",
    family: "industrial",
    name: "Custom perforation to drawing",
    heading: "Custom perforated sheet, made to drawing",
    metaTitle: "Custom Perforated Sheet to Drawing — Mumbai",
    metaDescription:
      "Custom perforated sheet and screens made to your drawing — any pattern, any metal to 14 mm, up to 2200 × 4000 mm. Send a DXF and get a manufacturability answer.",
    keywords: [
      "custom perforated sheet",
      "perforated sheet to drawing",
      "custom perforated screen manufacturer Mumbai",
      "made to order perforated plate",
      "perforated sheet as per sample",
    ],
    lead: "Send a drawing or a sample. We will tell you whether it can be made as drawn, what we would change, and what it will cost — before you commit to anything.",
    body: [
      "Most of what leaves this plant is not a catalogue item. It is somebody's drawing: a replacement screen for a machine whose maker no longer exists, a pattern an architect has set out by hand, a cylinder rolled to a radius nobody stocks. That is the work the Mumbai unit is set up for — project quantities and one-offs rather than tonnage, which is what the Pune plant does.",
      "There are only a few hard limits, and it is worth knowing them before you draw. Perforation stops at 14 mm, on the press and on the laser alike. The sheet cannot exceed 2200 × 4000 mm. For punched work the hole diameter should be at least the sheet thickness, and the web between holes should be at least the thickness too — in soft metals like brass and copper, a little more. Expanded metal stops at 6 mm. Everything else is negotiable.",
      "What we will not do is take an order for something we know will fail and let you discover it on delivery. If a drawing asks for 1 mm holes in 3 mm plate, or 60% open area in 10 mm plate, or a 1 mm aluminium facade panel two metres square, we will say so at quotation and propose the nearest thing that works. Our pattern designer runs the same manufacturability checks we do, so you can test a specification before sending it.",
      "For replacements, a sample beats a drawing. Send the worn part and we will measure hole size, pitch, pattern orientation, thickness, burr direction, radius, bolt positions and edge detail — all the things a drawing from a machine manual tends to describe as they were specified rather than as they were made.",
    ],
    items: [
      { name: "Made to drawing", note: "DXF, DWG or dimensioned PDF — any pattern we can tool or cut" },
      { name: "Made to sample", note: "Send the worn part; we measure and reproduce it" },
      { name: "Rolled cylinders & cones", note: "Perforated flat, then formed to radius" },
      { name: "Fabricated assemblies", note: "Perforated panels cut, formed, welded and coated" },
      { name: "Laser cut work to 14 mm", note: "Any closed curve; no hole-to-thickness limit" },
      { name: "Coils, rolls & ladder sheets", note: "Continuous and strip-form perforation" },
    ],
    specs: [
      { label: "Max perforation", value: "14 mm, punched or laser cut" },
      { label: "Max sheet", value: "2200 × 4000 mm" },
      { label: "Max expanded thickness", value: "6 mm" },
      { label: "Minimum hole", value: "0.5 mm, and ≥ sheet thickness when punched" },
      { label: "Minimum web", value: "≥ sheet thickness; more in brass and copper" },
      { label: "Materials", value: "SS, MS, GI, aluminium, copper, brass, Monel, titanium" },
      { label: "Drawing formats", value: "DXF, DWG, PDF, or a physical sample" },
    ],
    materials: ["SS 304", "SS 316", "MS", "GI", "Aluminium", "Copper", "Brass", "Monel", "Titanium"],
    applications: [
      "Replacement screens for legacy machines",
      "Architect-specified patterns",
      "OEM components & sub-assemblies",
      "Rolled cylinders, cones & drums",
      "Prototype and trial runs",
      "Export orders to specification",
    ],
    faqs: [
      {
        q: "What do you need from me to quote?",
        a: "Material and thickness, hole size and pitch or the pattern as a DXF, sheet or panel size, quantity, finish and where it is going. If any of those is still open, say so — a quotation against an incomplete specification with the assumptions written down is more useful than waiting a fortnight for certainty.",
      },
      {
        q: "Can you work from a physical sample instead of a drawing?",
        a: "Yes, and for replacement parts it is better. We measure hole size, pitch, orientation, thickness, burr direction, radius, bolt positions and edge detail from the part itself. A manual's drawing describes what was specified; the worn part shows what was actually made and how it was loaded.",
      },
      {
        q: "Will you tell me if my drawing cannot be made?",
        a: "Yes, at quotation rather than after. The common ones are holes smaller than the sheet thickness, webs too thin to survive punching, open area too high for the gauge, and thin facade panels too large to stay flat. In each case we will propose the nearest specification that works and explain what changed.",
      },
      {
        q: "Is there a minimum order quantity?",
        a: "No fixed minimum. A single sheet or a single replacement screen is normal work here — the Mumbai unit exists for project quantities and one-offs. Tooling for a new punch profile is the only thing that makes small quantities expensive, and we will tell you if your pattern needs one.",
      },
      {
        q: "How long does a custom order take?",
        a: "Typically one to three weeks depending on material availability, pattern tooling and finish. Stainless and mild steel in standard gauges are quickest; Monel, titanium and anodised work take longer because the material or the finish is procured against the order.",
      },
    ],
    patterns: ["round60", "straightRound", "squareStag", "hexStag", "sideSlot", "ornamental"],
    related: ["ss-perforated-sheet", "punching-plate", "huller-screen", "perforated-aluminium-facade-panel"],
    priority: 0.9,
  },
};

export const productSlugs = Object.keys(productDetails);

export const productsByFamily = productFamilies.map((family) => ({
  family,
  products: productSlugs
    .map((slug) => productDetails[slug])
    .filter((p) => p.family === family.slug),
}));

/** The six highest-intent pages, for the footer's Products column. */
export const footerProducts = [
  "ss-perforated-sheet",
  "ms-perforated-sheet",
  "aluminium-perforated-sheet",
  "perforated-aluminium-facade-panel",
  "expanded-metal-jali",
  "demister-pad",
].map((slug) => productDetails[slug]);

export function getProduct(slug: string) {
  return productDetails[slug];
}

/** Hand-picked siblings where given, otherwise the rest of the family. */
export function relatedProducts(slug: string, limit = 4) {
  const p = productDetails[slug];
  if (!p) return [];
  const picked = (p.related ?? [])
    .map((s) => productDetails[s])
    .filter(Boolean);
  const rest = productSlugs
    .map((s) => productDetails[s])
    .filter(
      (x) =>
        x.slug !== slug &&
        x.family === p.family &&
        !picked.some((y) => y.slug === x.slug),
    );
  return [...picked, ...rest].slice(0, limit);
}
