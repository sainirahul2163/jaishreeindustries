/**
 * Alloy reference. Densities are standard published values.
 * Material lists and applications are from JaiShree Brochure-2022.pdf.
 */

export type MaterialSpec = {
  name: string;
  short: string;
  density: number; // kg/m³
  corrosion: "Excellent" | "Very good" | "Good" | "Fair" | "Needs coating";
  magnetic: boolean;
  typicalUse: string;
  note: string;
  group: "stainless" | "carbon" | "non-ferrous" | "specialty";
};

export const materials: MaterialSpec[] = [
  {
    name: "Stainless Steel 304",
    short: "SS 304",
    density: 7930,
    corrosion: "Very good",
    magnetic: false,
    typicalUse: "General filtration, architectural, food contact",
    note: "The default stainless. Good all-round corrosion resistance at sensible cost.",
    group: "stainless",
  },
  {
    name: "Stainless Steel 316 / 316L",
    short: "SS 316",
    density: 8000,
    corrosion: "Excellent",
    magnetic: false,
    typicalUse: "Chlorides, amine service, marine, pharmaceutical",
    note: "Molybdenum addition resists pitting where 304 would fail. The grade for coastal Mumbai and chloride streams.",
    group: "stainless",
  },
  {
    name: "Mild Steel",
    short: "MS",
    density: 7850,
    corrosion: "Needs coating",
    magnetic: true,
    typicalUse: "Machine guards, structural screens, powder-coated panels",
    note: "Lowest cost. Must be painted, powder-coated or galvanised for any outdoor use.",
    group: "carbon",
  },
  {
    name: "Galvanised Iron",
    short: "GI",
    density: 7850,
    corrosion: "Good",
    magnetic: true,
    typicalUse: "Fencing, cable trays, outdoor guards",
    note: "Zinc-coated mild steel. Cut edges stay exposed unless re-galvanised after perforation.",
    group: "carbon",
  },
  {
    name: "Aluminium",
    short: "Aluminium",
    density: 2700,
    corrosion: "Very good",
    magnetic: false,
    typicalUse: "Facades, ceiling mesh, sunshades, signage",
    note: "About a third the weight of steel — the reason it dominates facade work. Anodises well.",
    group: "non-ferrous",
  },
  {
    name: "Copper",
    short: "Copper",
    density: 8960,
    corrosion: "Very good",
    magnetic: false,
    typicalUse: "Decorative screens, filtration, electrical",
    note: "Weathers to a patina. Soft, so thin webs tear more readily than in steel.",
    group: "non-ferrous",
  },
  {
    name: "Brass",
    short: "Brass",
    density: 8500,
    corrosion: "Good",
    magnetic: false,
    typicalUse: "Decorative panels, instrument screens, grilles",
    note: "Chosen for appearance more often than performance. Polishes to a bright finish.",
    group: "non-ferrous",
  },
  {
    name: "Monel 400",
    short: "Monel",
    density: 8800,
    corrosion: "Excellent",
    magnetic: false,
    typicalUse: "Seawater, hydrofluoric acid, filter screens in marine service",
    note: "Nickel-copper alloy. Specified where even 316L is not enough — typically seawater and acid duty.",
    group: "specialty",
  },
  {
    name: "Titanium",
    short: "Titanium",
    density: 4510,
    corrosion: "Excellent",
    magnetic: false,
    typicalUse: "Aggressive chemical service, heat exchangers",
    note: "Outstanding corrosion resistance at low weight. Specialist tooling and longer lead time.",
    group: "specialty",
  },
];

export const finishes = [
  {
    name: "Mill finish",
    note: "As-rolled. The default, and the cheapest.",
  },
  {
    name: "Powder coating",
    note: "Any RAL shade. The usual choice for mild steel and aluminium facades.",
  },
  {
    name: "Anodising",
    note: "Aluminium only. Harder and more durable than paint; natural, bronze and black.",
  },
  {
    name: "Electro plating",
    note: "Decorative and corrosion-resistant layer on steel and brass.",
  },
  {
    name: "Hot dip galvanising",
    note: "Heavy zinc coat for outdoor steel. Applied after perforation.",
  },
  {
    name: "Polishing",
    note: "Mirror or satin on stainless and brass, for visible architectural work.",
  },
];
