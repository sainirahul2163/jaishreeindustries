/**
 * Reference articles. Each is written to be genuinely useful on its own —
 * the kind of page an engineer would bookmark rather than bounce from.
 *
 * Content is structured rather than markdown so it renders with the same
 * spec-table and callout treatment as the rest of the site.
 */

import type { Faq } from "./products";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "formula"; label: string; expr: string; note?: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "callout"; tone: "note" | "warn"; text: string }
  | { type: "example"; title: string; lines: [string, string][] };

export type Resource = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  readingMinutes: number;
  updated: string;
  blocks: Block[];
  faqs?: Faq[];
  related?: string[];
  tool?: { href: string; label: string };
};

export const resources: Resource[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "open-area-formulas",
    title: "Open area formulas for perforated sheet",
    metaTitle: "Perforated Sheet Open Area Formulas & Worked Examples",
    metaDescription:
      "Every open area formula for perforated metal — round, square, hexagonal, slot and rectangular holes, staggered and straight pitch — with worked examples and the single model behind them.",
    lead: "Every pattern reduces to one idea: hole area divided by the area of the cell that contains it. Here is that model, the formulas it produces, and how to check your own numbers.",
    readingMinutes: 6,
    updated: "2026-10-30",
    tool: { href: "/tools/pattern-designer", label: "Calculate it instead" },
    blocks: [
      {
        type: "p",
        text: "Open area is the percentage of a perforated sheet that is hole rather than metal. It governs airflow, light transmission, acoustic behaviour, weight and — more than most people expect — whether the sheet can be made flat.",
      },
      {
        type: "p",
        text: "Published tables give a separate formula for each hole shape and arrangement, which makes the subject look harder than it is. All of them are the same calculation.",
      },
      {
        type: "formula",
        label: "The whole subject",
        expr: "Open area % = (area of one hole ÷ area of the repeating cell containing one hole) × 100",
        note: "Everything below is this expression with the geometry filled in.",
      },
      { type: "h2", text: "Hole areas" },
      {
        type: "table",
        head: ["Shape", "Dimension", "Area"],
        rows: [
          ["Round", "diameter d", "π·d² / 4"],
          ["Square", "side c", "c²"],
          ["Hexagon", "across flats d", "(√3/2)·d² ≈ 0.866·d²"],
          ["Slot / capsule", "width w, overall length L", "w·L − 0.2146·w²"],
          ["Rectangle", "width w, length L", "w·L"],
        ],
        caption:
          "A capsule is a rectangle with two semicircular ends; the correction term removes the corners the radii cut away.",
      },
      { type: "h2", text: "Cell areas" },
      {
        type: "p",
        text: "The cell is the smallest repeating tile that contains exactly one hole. This is where arrangement enters the calculation.",
      },
      {
        type: "table",
        head: ["Arrangement", "Pitch notation", "Cell area"],
        rows: [
          ["60° staggered (triangular)", "pitch T", "(√3/2)·T² ≈ 0.866·T²"],
          ["Straight / rectangular", "pitches U₁ × U₂", "U₁ · U₂"],
          ["Staggered, general", "pitches Z₁, Z₂", "0.5 · Z₁ · Z₂"],
        ],
      },
      { type: "h2", text: "The resulting formulas" },
      {
        type: "p",
        text: "Combine the two tables and the familiar published constants appear on their own.",
      },
      {
        type: "table",
        head: ["Pattern", "Formula", "Where the constant comes from"],
        rows: [
          [
            "Round, 60° staggered",
            "d² × 90.69 / T²",
            "(π/4) ÷ (√3/2) × 100 = 90.69",
          ],
          [
            "Round, straight pitch",
            "d² × 78.54 / (U₁·U₂)",
            "(π/4) × 100 = 78.54",
          ],
          ["Square, straight pitch", "c² × 100 / (U₁·U₂)", "c² ÷ U₁U₂"],
          ["Hexagon, 60° staggered", "d² × 100 / T²", "0.866 ÷ 0.866 cancels"],
          [
            "Capsule, staggered",
            "(w·L − 0.215·w²) × 100 / (0.5·Z₁·Z₂)",
            "capsule area ÷ staggered cell",
          ],
        ],
      },
      {
        type: "callout",
        tone: "note",
        text: "The hexagonal result is a useful sanity check on any open-area calculator. Hexagons tile a plane perfectly, so when across-flats equals pitch the answer must be exactly 100%. If it is not, the cell geometry is wrong.",
      },
      { type: "h2", text: "A worked example" },
      {
        type: "example",
        title: "Ø5 mm round, 8 mm pitch, 60° staggered, 2 mm SS 304, 1250 × 2500 mm sheet with 20 mm margins",
        lines: [
          ["Hole area", "π × 5² / 4 = 19.63 mm²"],
          ["Cell area", "0.866 × 8² = 55.43 mm²"],
          ["Open area", "19.63 / 55.43 = 35.4%"],
          ["Ligament", "8 − 5 = 3.0 mm"],
          ["Perforated zone", "1210 × 2460 mm"],
          ["Hole count", "(1210 × 2460) / 55.43 ≈ 53,704"],
          ["Gross weight", "1.25 × 2.5 × 0.002 × 7930 = 49.56 kg"],
          ["Metal removed", "zone area × thickness × density × 35.4% = 16.72 kg"],
          ["Net weight", "49.56 − 16.72 = 32.84 kg"],
        ],
      },
      {
        type: "callout",
        tone: "warn",
        text: "Note that net weight is not simply gross × (1 − open area). The margins are not perforated, so metal is only removed from inside the perforated zone. On a sheet with generous borders the difference is several percent — enough to matter on a freight calculation.",
      },
      { type: "h2", text: "Ligament: the number that decides feasibility" },
      {
        type: "p",
        text: "The ligament is the web of metal left between two adjacent holes. For a staggered pattern it is simply pitch minus hole size. It is the figure that most often makes a pattern unmakeable, because a web thinner than roughly 0.7 times the sheet thickness will break the tooling.",
      },
      {
        type: "formula",
        label: "Minimum pitch for a given thickness",
        expr: "pitch ≥ hole size + 0.7 × sheet thickness",
        note: "Combined with the rule that hole size must be at least the sheet thickness, this fixes the densest pattern a given plate can take.",
      },
    ],
    faqs: [
      {
        q: "Does open area affect sheet strength?",
        a: "Substantially. Removing metal reduces both stiffness and load capacity, and it does so unevenly depending on the pattern direction. For structural applications treat perforated sheet as an engineered component rather than scaling solid-sheet figures.",
      },
      {
        q: "Why do published tables disagree slightly?",
        a: "Rounding of the constants, mostly. Some tables print 78.5 where the exact value is 78.54, and some use 0.215 for the capsule correction where the exact figure is 0.2146. The differences are well inside manufacturing tolerance.",
      },
      {
        q: "What open area is achievable in practice?",
        a: "Up to about 60% is routine. Between 60% and 75% is possible but the sheet will bow during perforation and needs levelling. Above 75%, expanded metal is usually cheaper and generates no scrap.",
      },
    ],
    related: ["perforation-spec-guide", "facade-perforation-daylight"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "perforation-spec-guide",
    title: "How to write a perforation spec that can be quoted",
    metaTitle: "How to Specify Perforated Sheet — A Buyer's Guide",
    metaDescription:
      "What a perforated sheet enquiry needs to contain to get a firm price: hole shape, pitch, material, thickness, sheet size, finish and tolerance — and the three rules that make a design unmakeable.",
    lead: "Most enquiries arrive missing the same four things. Here is what to include, and the three rules that quietly decide whether a drawing can be made at all.",
    readingMinutes: 5,
    updated: "2026-10-30",
    tool: { href: "/tools/pattern-designer", label: "Check your pattern" },
    blocks: [
      {
        type: "p",
        text: "A perforation enquiry that contains eight pieces of information gets a price the same day. One that contains three gets a phone call, and then a price two days later. The list below is in the order we need it.",
      },
      { type: "h2", text: "What a complete enquiry contains" },
      {
        type: "table",
        head: ["Item", "Example", "Why it matters"],
        rows: [
          ["Hole shape", "Round", "Determines tooling"],
          ["Hole size", "Ø5 mm", "With thickness, decides feasibility"],
          ["Pitch and arrangement", "8 mm, 60° staggered", "Fixes open area and ligament"],
          ["Material and grade", "SS 316L", "Drives both price and corrosion life"],
          ["Thickness", "2 mm", "Governs the minimum hole size"],
          ["Sheet size", "1250 × 2500 mm", "Must sit within 2200 × 4000 mm"],
          ["Margins", "20 mm unperforated border", "Affects hole count and net weight"],
          ["Quantity", "40 sheets", "Changes the rate, sometimes substantially"],
        ],
      },
      {
        type: "callout",
        tone: "note",
        text: "If you know the open area you want but not the pitch, say so. Open area, hole size and pitch are three expressions of the same geometry — give us any two and we will derive the third.",
      },
      { type: "h2", text: "The three rules that decide feasibility" },
      { type: "h3", text: "1. Hole diameter must be at least the sheet thickness" },
      {
        type: "p",
        text: "A punch narrower than the material it is driven through takes a bending load it was not designed for, and snaps. So a 6 mm plate takes a 6 mm hole, not a 3 mm one. This is the single most common reason a drawing has to be revised. Below this ratio the answer is laser cutting, not punching.",
      },
      { type: "h3", text: "2. The web between holes must survive" },
      {
        type: "p",
        text: "Ligament — pitch minus hole size — should be at least about 0.7 times the sheet thickness. Thinner than that and the tooling breaks. Between 0.7× and 1× it is workable with slower feed and a lead-time premium.",
      },
      { type: "h3", text: "3. The sheet has to fit the machine" },
      {
        type: "p",
        text: "Maximum 2200 mm wide by 4000 mm long, punching to 12 mm and laser to 14 mm. Beyond that the part has to be split and joined, which is a different conversation and should happen before detailing rather than after.",
      },
      { type: "h2", text: "Things worth stating explicitly" },
      {
        type: "list",
        items: [
          "Finish — mill, powder coat, anodised, galvanised or polished. Coating is applied after perforation, so cut edges are covered.",
          "Deburring, if the part is in product contact or handled by people.",
          "Tolerance, if the process genuinely depends on it. Put it on the drawing rather than in the covering email.",
          "Grain or pattern direction, if the panel is visible.",
          "Whether you need the part formed — sheared, bent, rolled or framed — or flat.",
          "Material test certificates, if your own customer will ask for them.",
          "Delivery location, which affects packing more than most people expect.",
        ],
      },
      { type: "h2", text: "Sending a drawing" },
      {
        type: "p",
        text: "DXF and PDF are both fine. For a one-off or a replacement part, a clear photograph of the worn original with a few key dimensions is often a better brief than a redrawn sketch — it carries detail that gets lost in translation.",
      },
      {
        type: "callout",
        tone: "warn",
        text: "If a supplier quotes a pattern without mentioning any of the three rules above, check the numbers yourself before placing the order. A price for something that cannot be made is worse than no price at all.",
      },
    ],
    faqs: [
      {
        q: "What if I only know the open area I need?",
        a: "That is enough to start. Open area, hole size and pitch are linked by one equation — tell us the open area and either the hole size or the pitch, and the third follows. If you know none of them, describe the application and we will propose a pattern.",
      },
      {
        q: "How long does a quote take?",
        a: "Same working day for a complete enquiry. Longer if the job needs new tooling, because we would rather establish the tooling cost before quoting than revise the price afterwards.",
      },
      {
        q: "Can you quote from a sample rather than a drawing?",
        a: "Yes, and for replacement parts it is often more reliable. Send photographs with a scale reference and the key dimensions, or the part itself.",
      },
    ],
    related: ["open-area-formulas", "ss304-vs-ss316"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "demister-pad-sizing-guide",
    title: "Sizing a demister pad with Souders–Brown",
    metaTitle: "Demister Pad Sizing Guide — Souders–Brown Explained",
    metaDescription:
      "How to size a knitted mesh demister pad: the Souders–Brown equation, K factors by service and orientation, pad density and wire selection, pressure drop and segmentation.",
    lead: "A mist eliminator is a simple object with an unforgiving specification. Size it above its capacity and it floods; below, and it is money spent on pressure drop.",
    readingMinutes: 7,
    updated: "2026-10-30",
    tool: { href: "/tools/demister-selector", label: "Run the sizing" },
    blocks: [
      {
        type: "p",
        text: "A knitted wire mesh demister pad removes entrained liquid droplets from a gas stream. Droplets impinge on the wire, coalesce, and drain back against the flow. It works until the gas is moving fast enough to tear the coalesced liquid off the wire again — at which point the pad re-entrains and carries over.",
      },
      { type: "h2", text: "The equation" },
      {
        type: "formula",
        label: "Souders–Brown",
        expr: "V_max = K × √((ρ_liquid − ρ_gas) / ρ_gas)",
        note: "V_max in m/s; densities in kg/m³ at operating conditions, not standard conditions.",
      },
      {
        type: "p",
        text: "K is an empirical capacity factor. It is not a universal constant — it varies with orientation, pressure, and how dirty the service is. Published values cluster around 0.107 m/s for the standard case.",
      },
      { type: "h2", text: "K factors" },
      {
        type: "table",
        head: ["Condition", "K (m/s)", "Why"],
        rows: [
          ["Horizontal pad, vertical flow", "0.107", "The standard reference case"],
          ["Vertical pad, horizontal flow", "0.082", "Less effective capture area; drainage works against flow"],
          ["Vacuum, below ~0.3 bara", "0.061", "Low gas density makes re-entrainment easier"],
          ["High pressure, above ~20 bar", "0.082", "Denser gas carries more momentum"],
          ["Fouling service", "0.076", "Allows for partial blinding in operation"],
          ["Marine / floating installation", "0.090", "Vessel motion disturbs drainage"],
        ],
        caption:
          "These are design values. Where two conditions apply, the reductions compound.",
      },
      {
        type: "callout",
        tone: "warn",
        text: "V_max is the flooding point, not a target. Process conditions swing, and a design sitting at 98% of maximum will carry over the first time throughput rises. Standard practice is to stay below 85%.",
      },
      { type: "h2", text: "Choosing the pad itself" },
      {
        type: "p",
        text: "Once velocity is settled, three parameters remain: thickness, density and wire diameter. They trade efficiency against pressure drop and fouling resistance.",
      },
      {
        type: "table",
        head: ["Target droplet", "Wire Ø", "Density", "Thickness"],
        rows: [
          ["≥ 3 µm", "0.15 mm", "192 kg/m³", "200 mm"],
          ["≥ 5 µm", "0.23 mm", "144 kg/m³", "150 mm"],
          ["≥ 10 µm", "0.28 mm", "112 kg/m³", "150 mm"],
          ["Coarse / fouling", "0.28 mm", "80 kg/m³", "100–150 mm"],
        ],
        caption:
          "Finer wire and higher density catch smaller droplets, at the cost of pressure drop and a greater tendency to blind.",
      },
      { type: "h2", text: "Material" },
      {
        type: "list",
        items: [
          "SS 304 — clean hydrocarbon and steam service at moderate temperature.",
          "SS 316L — anywhere chlorides or amines are present, which covers most refinery and coastal duty.",
          "Monel 400 — seawater and hydrofluoric acid, where 316L pits.",
          "Copper — specific chemical duties and some cryogenic service.",
          "Polypropylene — low temperature, aggressive aqueous streams.",
        ],
      },
      { type: "h2", text: "A worked example" },
      {
        type: "example",
        title: "Hydrocarbon separator, Ø1800 mm vessel, clean service",
        lines: [
          ["Liquid density", "700 kg/m³"],
          ["Gas density", "20 kg/m³ at operating pressure"],
          ["K factor", "0.107 (horizontal pad, vertical flow, clean)"],
          ["V_max", "0.107 × √(680/20) = 0.62 m/s"],
          ["Design velocity at 80%", "0.50 m/s"],
          ["Pad area", "π × 1.8² / 4 = 2.54 m²"],
          ["Selection", "150 mm, 144 kg/m³, 0.23 mm SS 304"],
          ["Segments through a 500 mm manhole", "4"],
        ],
      },
      { type: "h2", text: "Segmentation" },
      {
        type: "p",
        text: "A pad has to pass through the manhole. Above roughly 1200 mm diameter it ships in overlapping segments, and the count follows from the manhole size rather than the vessel. Give us the manhole diameter with the enquiry and the segmentation is designed in rather than improvised on site.",
      },
      { type: "h2", text: "When a pad is the wrong answer" },
      {
        type: "list",
        items: [
          "Heavily fouling or waxing service, where any mesh will blind — use a vane pack.",
          "Very high velocity duty that cannot be resolved by vessel diameter — use a cyclonic or vane separator.",
          "Sub-micron aerosols, which mesh will not capture — use a coalescing filter element.",
        ],
      },
      {
        type: "callout",
        tone: "note",
        text: "If the calculation says the pad floods, increasing vessel diameter is usually the fix. Velocity falls with the square of diameter, so a modest increase has a large effect.",
      },
    ],
    faqs: [
      {
        q: "Should I use densities at standard or operating conditions?",
        a: "Operating conditions, always. Gas density changes dramatically with pressure, and it sits in the denominator of the equation — using a standard-condition figure can be wrong by an order of magnitude.",
      },
      {
        q: "What pressure drop should I expect?",
        a: "A clean 150 mm pad at design velocity typically runs around 2 mbar, rising as it fouls. Treat any calculated figure, including ours, as indicative — pressure drop depends on construction detail that only a vendor curve captures properly.",
      },
      {
        q: "How do I know if an existing pad is undersized?",
        a: "Carryover is the symptom. Calculate the actual velocity from current throughput and vessel area, compare it with V_max for your conditions, and if you are above about 85% the pad is the likely cause.",
      },
    ],
    related: ["ss304-vs-ss316"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ss304-vs-ss316",
    title: "SS 304 or SS 316: choosing without overspending",
    metaTitle: "SS 304 vs SS 316 for Perforated Metal — Which to Specify",
    metaDescription:
      "When 304 is sufficient and when 316 is essential for perforated sheet and mesh: chlorides, coastal exposure, welding, cost difference and the L grades explained.",
    lead: "316 costs meaningfully more than 304 and is specified far more often than it is needed — and occasionally not specified when it is essential.",
    readingMinutes: 4,
    updated: "2026-10-30",
    blocks: [
      {
        type: "p",
        text: "Both are austenitic stainless steels, both are non-magnetic, and both look identical. The difference is molybdenum: 316 contains roughly 2–3%, and 304 contains none.",
      },
      { type: "h2", text: "What molybdenum does" },
      {
        type: "p",
        text: "Stainless resists corrosion through a passive chromium oxide film. Chloride ions attack that film locally, producing pitting — small, deep perforations that spread under deposits and in crevices. Molybdenum substantially improves resistance to exactly that mechanism. It does little for general corrosion, which is why 316 is not simply a better 304.",
      },
      {
        type: "table",
        head: ["", "SS 304", "SS 316"],
        rows: [
          ["Density", "7,930 kg/m³", "8,000 kg/m³"],
          ["Molybdenum", "None", "2–3%"],
          ["Chloride pitting resistance", "Moderate", "Good"],
          ["Relative cost", "Baseline", "Noticeably higher"],
          ["Magnetic", "No (annealed)", "No (annealed)"],
        ],
      },
      { type: "h2", text: "When 304 is sufficient" },
      {
        type: "list",
        items: [
          "Interior architectural work — screens, ceilings, partitions.",
          "Clean hydrocarbon service at moderate temperature.",
          "Food processing with normal washdown, away from salt.",
          "General filtration where the stream is not chloride-bearing.",
          "Dry or sheltered exterior applications inland.",
        ],
      },
      { type: "h2", text: "When 316 is worth the money" },
      {
        type: "list",
        items: [
          "Any permanently wet coastal exposure — which in Mumbai means most exterior stainless.",
          "Chloride-bearing process streams, including amine and glycol service.",
          "Pharmaceutical equipment, where it is effectively the default.",
          "Marine and offshore, though genuine seawater usually needs Monel rather than 316.",
          "Anywhere deposits can form and sit against the surface.",
        ],
      },
      {
        type: "callout",
        tone: "note",
        text: "For coastal Mumbai, the practical rule is simple: interior work can be 304, permanently wet or exterior work should be 316. The cost difference is far smaller than replacing a pitted facade.",
      },
      { type: "h2", text: "The L grades" },
      {
        type: "p",
        text: "304L and 316L have lower carbon content. During welding, carbon migrates to grain boundaries and combines with chromium, leaving those boundaries depleted and vulnerable — sensitisation. The L grades substantially reduce it.",
      },
      {
        type: "p",
        text: "The practical rule: if the part will be welded or fabricated — a basket, a rolled cylinder, a framed screen — specify the L grade. For flat sheet that will simply be cut and fixed, standard grade is fine.",
      },
      { type: "h2", text: "A note on perforated sheet specifically" },
      {
        type: "p",
        text: "Perforation multiplies exposed surface area and creates a very large number of cut edges, each a potential initiation site. That makes grade selection matter more for perforated sheet than for the same alloy in solid plate — a point worth remembering when a specification is being value-engineered.",
      },
      {
        type: "callout",
        tone: "warn",
        text: "When neither grade is enough — seawater, hydrofluoric acid, strong reducing environments — the answer is Monel or titanium, not more stainless. Pushing 316 beyond its range produces failures that look like material defects but are specification errors.",
      },
    ],
    faqs: [
      {
        q: "Can I tell 304 and 316 apart visually?",
        a: "No. They are visually identical, and both are non-magnetic when annealed. A molybdenum spot test or a portable XRF analyser will distinguish them — which is why material test certificates are worth asking for on anything critical.",
      },
      {
        q: "How much more does 316 cost?",
        a: "Noticeably more, and the premium moves with nickel and molybdenum prices rather than staying fixed. Ask for current rates on both when you enquire; on a large order the difference is worth a deliberate decision rather than a default.",
      },
      {
        q: "Is 316 stronger than 304?",
        a: "Not meaningfully. Their mechanical properties are close, and 316 is chosen for corrosion resistance rather than strength. If strength is the governing requirement, duplex grades are the better conversation.",
      },
    ],
    related: ["perforation-spec-guide", "demister-pad-sizing-guide"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "facade-perforation-daylight",
    title: "Open area, daylight and privacy in perforated facades",
    metaTitle: "Perforated Facade Open Area — Daylight & Privacy Guide",
    metaDescription:
      "How open area governs daylight, transparency, solar shading and privacy in perforated metal facades, and how to choose a pattern that behaves the way the drawing intends.",
    lead: "A perforated facade does four things at once — shades, screens, ventilates and is seen. Open area is the single number that trades them against each other.",
    readingMinutes: 5,
    updated: "2026-10-30",
    tool: { href: "/tools/pattern-designer", label: "Try a pattern" },
    blocks: [
      {
        type: "p",
        text: "Specify a perforated facade by hole size alone and the result is a surprise. Specify it by open area and the behaviour is predictable, because open area is what governs how much light passes, how much solar gain is blocked, and how transparent the skin appears.",
      },
      { type: "h2", text: "What open area does" },
      {
        type: "table",
        head: ["Open area", "Reads as", "Typical use"],
        rows: [
          ["10–20%", "Solid surface with texture", "Signage backing, feature cladding"],
          ["20–30%", "Dense screen, strong shading", "West facades, privacy screens"],
          ["30–40%", "Balanced — the common choice", "General rainscreen and facade"],
          ["40–50%", "Visibly open, light shading", "Car park screening, balustrades"],
          ["50–70%", "Mesh-like, minimal shading", "Ventilation screens, plant enclosures"],
          ["Above 70%", "Essentially open", "Consider expanded metal instead"],
        ],
      },
      { type: "h2", text: "Why the view works in one direction" },
      {
        type: "p",
        text: "A perforated screen is far more transparent from the darker side. Standing inside during the day, you see out easily; from outside in daylight the panel reads as nearly solid. After dark, with interior lights on, that reverses entirely.",
      },
      {
        type: "callout",
        tone: "warn",
        text: "This catches projects out regularly. A screen specified for daytime privacy becomes transparent at night once the lights go on. If night-time privacy matters, either reduce open area substantially or plan for blinds behind the screen.",
      },
      { type: "h2", text: "Hole size, separately from open area" },
      {
        type: "p",
        text: "Two panels can share an open area and look nothing alike. Open area sets the quantity of light; hole size sets the grain. Small holes at close pitch read as a smooth tone from a distance and resolve into texture up close. Large holes at wide pitch stay legible as a pattern from the street.",
      },
      {
        type: "list",
        items: [
          "Viewing distance should drive hole size — the further away, the larger the hole needed to remain legible.",
          "Fine patterns on tall facades tend to read as flat grey and lose the designed effect.",
          "Hole size cannot go below sheet thickness, which sets a floor on how fine the pattern can be.",
        ],
      },
      { type: "h2", text: "Practical constraints worth knowing early" },
      {
        type: "list",
        items: [
          "Maximum panel size is 2200 × 4000 mm — worth checking before the facade is set out.",
          "Above 60% open area, sheets bow during perforation and need levelling; allow for it in the programme.",
          "Coating is applied after perforation, so cut edges are covered rather than bare.",
          "Aluminium is about a third the weight of steel, which lightens the support structure.",
          "In coastal Mumbai, exterior stainless should be 316 rather than 304.",
        ],
      },
      { type: "h2", text: "Graduated and image patterns" },
      {
        type: "p",
        text: "Open area can be varied across a facade — denser where shading or privacy is needed, more open where daylight matters, or modulated to render an image at building scale. It is genuinely achievable with CNC perforation, but it needs the variation defined numerically in the drawing rather than as a rendered image, and every zone still has to obey the same minimum-ligament rule.",
      },
      {
        type: "callout",
        tone: "note",
        text: "Order a sample panel before committing a facade package. Perforated metal is notoriously hard to judge from a render — the moiré effects, the directional transparency and the way it reads in raking light only become obvious at full size.",
      },
    ],
    faqs: [
      {
        q: "What open area should I start from?",
        a: "30–40% for a general facade. It shades effectively, reads as a surface rather than a mesh, and passes enough daylight to be comfortable behind. Move down for west-facing elevations needing more shading, and up where ventilation dominates.",
      },
      {
        q: "Will a perforated screen stop solar gain?",
        a: "It reduces it roughly in proportion to the solid area, so a 30% open panel blocks around 70% of direct radiation — plus the benefit of shading the wall behind it. It is not a substitute for glazing specification, but it is a substantial contributor.",
      },
      {
        q: "Can you match a pattern on an existing building?",
        a: "Usually. Send photographs with a scale reference — a known dimension in frame — and we can work back to the hole size and pitch, then confirm whether it sits within our tooling.",
      },
    ],
    related: ["open-area-formulas", "perforation-spec-guide"],
  },
];

export const resourceSlugs = resources.map((r) => r.slug);

export function getResource(slug: string) {
  return resources.find((r) => r.slug === slug);
}
