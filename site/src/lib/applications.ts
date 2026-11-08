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
    slug: "petrochemical",
    name: "Petrochemical & refining",
    metaTitle: "Demister Pads for Refineries — Mumbai",
    metaDescription:
      "Knitted mesh demister pads, separator internals and filter screens in SS 316L and Monel for refineries and petrochemical plants across the Mumbai belt.",
    lead: "Demister pads, separator internals and filter screens for the refineries and petrochemical plants around Mumbai and the Tarapur belt.",
    body: [
      "Vapour–liquid separation is the core duty here. A knitted mesh demister pad is a simple object with an unforgiving specification: get the density, wire diameter or thickness wrong and the pad either floods and carries liquid over, or blinds and chokes the vessel.",
      "Sizing follows the Souders–Brown relation, which sets maximum gas velocity from the liquid and gas densities. The K factor that goes into it is not universal — vertical pads in horizontal flow lose roughly a quarter of their capacity, vacuum service considerably more, and fouling duty more again. Our selector applies these as published multipliers rather than quoting a single number.",
      "Material selection is where cost is genuinely won or lost. Amine and glycol streams carry chlorides and need 316L. Seawater service usually needs Monel. Specifying 304 to save money on a chloride stream buys a pad that fails in service and a shutdown to replace it.",
    ],
    typical: [
      { item: "Demister pads", detail: "Knitted mesh, 100–300 mm, segmented for manhole access" },
      { item: "Separator internals", detail: "Perforated plates, distributors, baffles" },
      { item: "Filter and strainer screens", detail: "Perforated and mesh elements to drawing" },
      { item: "Perforated cylinders", detail: "Rolled and welded filter elements" },
      { item: "Support grids", detail: "Expanded metal and heavy perforated plate" },
    ],
    watchFor: [
      "Give us gas and liquid densities at operating conditions, not standard conditions",
      "State the manhole diameter — pads above about 1200 mm must ship in segments",
      "Chlorides or amines mean 316L; seawater usually means Monel",
      "Fouling service wants a lower pad density that will not blind",
      "Material test certificates should be requested with the enquiry, not after despatch",
    ],
    materials: ["SS 316", "Monel", "SS 304", "Titanium"],
    relatedProducts: ["demister-pad", "ss-perforated-sheet", "strainer-basket", "monel-perforated-sheet"],
    faqs: [
      {
        q: "How do I size a demister pad?",
        a: "V_max = K × √((ρ_liquid − ρ_gas) / ρ_gas), with K around 0.107 m/s for a horizontal pad in vertical flow. Operate below that and the pad separates. Our demister selector runs the calculation and flags flooding, or send us the process data sheet and we will size it.",
      },
      {
        q: "Why does the pad need to be in segments?",
        a: "Because it has to pass through the manhole. A 1800 mm pad through a 500 mm manhole needs four overlapping segments. Tell us the manhole diameter with the enquiry and the segmentation is designed in rather than improvised on site.",
      },
      {
        q: "Do you supply material test certificates?",
        a: "Yes, for alloy work where specification requires it — 316L, Monel and titanium. We have held an import-export code since well before it was common and handle export documentation in-house.",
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
    relatedProducts: ["ss-perforated-sheet", "wire-mesh-filter-screen", "perforated-test-sieve", "demister-pad"],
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
    slug: "marine-export",
    name: "Marine & export",
    metaTitle: "Monel & SS 316 for Marine Duty — Mumbai",
    metaDescription:
      "Monel and SS 316L perforated sheet and mesh for marine and offshore duty, with export documentation handled in-house. IEC 0304084174. Bhayandar, Mumbai.",
    lead: "Monel and 316L for seawater duty, with the export paperwork handled in-house rather than through an agent.",
    body: [
      "Marine work divides into two problems: the metal and the documentation. On the metal side, seawater defeats 304 and eventually pits even 316L, which is why Monel — a nickel-copper alloy — is the standard specification for demister pads and screens in genuine seawater service.",
      "On the documentation side, Mumbai's position as India's largest port is the reason this unit holds its own import-export code rather than routing through an agent. For an overseas buyer that usually means fewer intermediaries, a shorter paper trail, and test certificates that arrive with the goods rather than a fortnight later.",
      "Vessel motion also matters in sizing. A demister pad on a floating installation sees accelerations a fixed column never does, which reduces its effective capacity — our selector derates the K factor accordingly rather than quoting the onshore figure.",
    ],
    typical: [
      { item: "Monel demister pads", detail: "Seawater and offshore separation duty" },
      { item: "316L screens and baskets", detail: "Deck and process equipment" },
      { item: "Perforated sheet for export", detail: "Containerised, with test certificates" },
      { item: "Expanded metal walkway", detail: "Anti-slip grating and treads" },
      { item: "Specialty alloy components", detail: "Titanium and copper-nickel to drawing" },
    ],
    watchFor: [
      "Genuine seawater duty usually means Monel, not 316L",
      "State the certification your buyer requires at enquiry stage",
      "Vessel motion reduces demister capacity — say if the installation is floating",
      "Confirm packing and marking requirements before despatch",
      "Give the destination port early; it affects packing more than people expect",
    ],
    materials: ["Monel", "SS 316", "Titanium", "Copper"],
    relatedProducts: ["monel-perforated-sheet", "demister-pad", "ss-perforated-sheet", "strainer-basket"],
    faqs: [
      {
        q: "Why Monel instead of 316L for seawater?",
        a: "Chlorides in seawater pit 316L over time, particularly in crevices and under deposits. Monel 400, a nickel-copper alloy, resists that attack and is the long-standing specification for seawater demister pads and screens. It costs considerably more, so it is specified where the service genuinely demands it.",
      },
      {
        q: "Do you export directly?",
        a: "Yes. We hold import-export code 0304084174 and handle the documentation in-house rather than through an agent — commercial invoice, packing list, certificates of origin and material test certificates as required.",
      },
      {
        q: "Can you supply to a buyer's third-party inspection?",
        a: "Yes, provided it is agreed at order stage so the inspection is scheduled into the production plan. Tell us the inspection agency and the hold points with the enquiry.",
      },
    ],
  },
];

export const applicationSlugs = applications.map((a) => a.slug);
