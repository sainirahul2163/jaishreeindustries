/**
 * Perforation maths.
 *
 * Open area is computed as hole_area / cell_area. That unified model
 * reproduces every printed formula in JaiShree Brochure-2022.pdf p.5:
 *
 *   round, 60° staggered   (πd²/4) / (√3/2·T²)  → 90.69·d²/T²
 *   round, straight pitch  (πd²/4) / (U₁·U₂)    → 78.54·d²/(U₁U₂)
 *   square, straight       c² / (U₁·U₂)         → 100·c²/(U₁U₂)
 *   capsule, staggered     (wL − 0.2146w²) / (0.5·Z₁Z₂)
 *   rectangle, staggered   wL / (0.5·Z₁Z₂)
 *
 * Full specification: ../../docs/03-TOOLS-SPEC.md
 */

export const DENSITIES = {
  "SS 304": 7930,
  "SS 316": 8000,
  "Mild Steel": 7850,
  GI: 7850,
  Aluminium: 2700,
  Copper: 8960,
  Brass: 8500,
  "Monel 400": 8800,
  Titanium: 4510,
} as const;

export type Material = keyof typeof DENSITIES;
export const MATERIALS = Object.keys(DENSITIES) as Material[];

export type Shape = "round" | "square" | "hex" | "slot";
export type Arrangement = "stagger60" | "stagger45" | "straight";

export const SHAPE_LABELS: Record<Shape, string> = {
  round: "Round",
  square: "Square",
  hex: "Hexagonal",
  slot: "Slot / oblong",
};

export const ARRANGEMENT_LABELS: Record<Arrangement, string> = {
  stagger60: "60° staggered",
  stagger45: "45° staggered",
  straight: "Straight (rectangular)",
};

/** Arrangements that make sense for each shape. */
export const ALLOWED_ARRANGEMENTS: Record<Shape, Arrangement[]> = {
  round: ["stagger60", "stagger45", "straight"],
  square: ["stagger45", "straight"],
  hex: ["stagger60"],
  slot: ["stagger60", "straight"],
};

export type PatternInput = {
  shape: Shape;
  arrangement: Arrangement;
  /** Hole size: diameter (round), side (square), across-flats (hex), width (slot) */
  size: number;
  /** Slot overall length. Ignored for other shapes. */
  slotLength: number;
  /** Centre-to-centre pitch. For straight arrangement this is the X pitch. */
  pitch: number;
  /** Y pitch, straight arrangement only. */
  pitchY: number;
  thickness: number;
  material: Material;
  sheetWidth: number;
  sheetLength: number;
  margin: number;
};

export const DEFAULT_PATTERN: PatternInput = {
  shape: "round",
  arrangement: "stagger60",
  size: 5,
  slotLength: 20,
  pitch: 8,
  pitchY: 8,
  thickness: 2,
  material: "SS 304",
  sheetWidth: 1250,
  sheetLength: 2500,
  margin: 20,
};

/** Area of one hole, mm². */
export function holeArea(input: PatternInput): number {
  const { shape, size: s, slotLength: L } = input;
  switch (shape) {
    case "round":
      return (Math.PI * s * s) / 4;
    case "square":
      return s * s;
    case "hex":
      // Regular hexagon, s measured across flats.
      return (Math.sqrt(3) / 2) * s * s;
    case "slot":
      // Capsule: rectangle plus two semicircular ends.
      return s * L - (1 - Math.PI / 4) * s * s;
  }
}

/** Area of the repeating cell containing exactly one hole, mm². */
export function cellArea(input: PatternInput): number {
  const { arrangement, pitch, pitchY, shape, slotLength } = input;
  switch (arrangement) {
    case "stagger60":
      // Triangular pitch. For slots the cell stretches along the slot.
      return shape === "slot"
        ? pitch * (slotLength + pitch) * 0.5
        : (Math.sqrt(3) / 2) * pitch * pitch;
    case "stagger45":
      // Square pitch rotated 45° — half the rectangular cell.
      return 0.5 * pitch * pitch * 2;
    case "straight":
      return pitch * pitchY;
  }
}

export function openArea(input: PatternInput): number {
  const cell = cellArea(input);
  if (cell <= 0) return 0;
  return (holeArea(input) / cell) * 100;
}

/** Narrowest web of metal between adjacent holes, mm. */
export function ligament(input: PatternInput): number {
  const { arrangement, pitch, pitchY, size } = input;
  switch (arrangement) {
    case "stagger60":
    case "stagger45":
      return pitch - size;
    case "straight":
      return Math.min(pitch, pitchY) - size;
  }
}

export function grossWeightKg(input: PatternInput): number {
  const { sheetWidth: w, sheetLength: l, thickness: t, material } = input;
  return (w / 1000) * (l / 1000) * (t / 1000) * DENSITIES[material];
}

/** Perforated zone dimensions after margins, mm. */
export function perforatedZone(input: PatternInput) {
  return {
    width: Math.max(0, input.sheetWidth - 2 * input.margin),
    length: Math.max(0, input.sheetLength - 2 * input.margin),
  };
}

export function holeCount(input: PatternInput): number {
  const zone = perforatedZone(input);
  const cell = cellArea(input);
  if (cell <= 0) return 0;
  return Math.floor((zone.width * zone.length) / cell);
}

/** Metal removed, kg — open area applies only inside the perforated zone. */
export function removedWeightKg(input: PatternInput): number {
  const zone = perforatedZone(input);
  const { thickness: t, material } = input;
  const zoneAreaM2 = (zone.width / 1000) * (zone.length / 1000);
  return zoneAreaM2 * (t / 1000) * DENSITIES[material] * (openArea(input) / 100);
}

export function netWeightKg(input: PatternInput): number {
  return grossWeightKg(input) - removedWeightKg(input);
}

/** Mass per m² of perforated sheet, kg/m². */
export function kgPerSqM(input: PatternInput): number {
  const { thickness: t, material } = input;
  return (t / 1000) * DENSITIES[material] * (1 - openArea(input) / 100);
}

/* ------------------------------------------------------------------ */
/* Manufacturability                                                   */
/* ------------------------------------------------------------------ */

export const LIMITS = {
  /** Mirrors `capabilities` in lib/site.ts — change both together. */
  maxPunchThickness: 14,
  maxLaserThickness: 14,
  maxSheetWidth: 2200,
  maxSheetLength: 4000,
  minHoleSize: 0.5,
  /** Industry default — pending confirmation against this plant's tooling. */
  minLigamentFactor: 0.7,
} as const;

export type Verdict = "ok" | "warn" | "fail";

export type Check = {
  level: Verdict;
  rule: string;
  message: string;
};

export function checkManufacturability(input: PatternInput): {
  verdict: Verdict;
  checks: Check[];
} {
  const checks: Check[] = [];
  const { size, thickness: t, material, pitch, pitchY, arrangement } = input;
  const lig = ligament(input);
  const area = openArea(input);
  const minLig = LIMITS.minLigamentFactor * t;

  const pitchTooTight =
    arrangement === "straight"
      ? pitch <= size || pitchY <= size
      : pitch <= size;

  if (pitchTooTight) {
    checks.push({
      level: "fail",
      rule: "pitch",
      message: `Pitch must exceed the hole size — at ${pitch} mm the holes would overlap.`,
    });
  }

  /* Punching and laser cutting reach the same 14 mm, so there is no
     middle band where the job merely changes machine — past the limit it
     cannot be made from one sheet at all. */
  if (t > LIMITS.maxLaserThickness) {
    checks.push({
      level: "fail",
      rule: "thickness",
      message: `${t} mm is beyond our ${LIMITS.maxLaserThickness} mm limit — thicker than this the part has to be split or made another way.`,
    });
  }

  if (size < t) {
    checks.push({
      level: "fail",
      rule: "holeVsThickness",
      message: `Hole must be at least the sheet thickness. For ${t} mm plate the minimum hole is ${t} mm.`,
    });
  }

  if (size < LIMITS.minHoleSize) {
    checks.push({
      level: "fail",
      rule: "minHole",
      message: `${size} mm is below our ${LIMITS.minHoleSize} mm minimum hole size.`,
    });
  } else if (size < 1) {
    checks.push({
      level: "warn",
      rule: "fine",
      message: `Fine perforation below 1 mm — specialist tooling and a longer lead time.`,
    });
  }

  if (!pitchTooTight && lig < minLig) {
    checks.push({
      level: "fail",
      rule: "ligament",
      message: `Web of ${lig.toFixed(1)} mm is too thin for ${t} mm — the tooling will break. Minimum ${minLig.toFixed(1)} mm.`,
    });
  } else if (!pitchTooTight && lig < t) {
    checks.push({
      level: "warn",
      rule: "ligamentThin",
      message: `Web is thin at ${lig.toFixed(1)} mm. Possible, with slower feed and a lead-time premium.`,
    });
  }

  if (material === "Aluminium" && !pitchTooTight && lig < t) {
    checks.push({
      level: "warn",
      rule: "aluminium",
      message: `Aluminium tears at thin webs. We would suggest a web of at least ${t} mm.`,
    });
  }

  if (input.sheetWidth > LIMITS.maxSheetWidth) {
    checks.push({
      level: "fail",
      rule: "width",
      message: `Maximum sheet width is ${LIMITS.maxSheetWidth} mm.`,
    });
  }
  if (input.sheetLength > LIMITS.maxSheetLength) {
    checks.push({
      level: "fail",
      rule: "length",
      message: `Maximum sheet length is ${LIMITS.maxSheetLength} mm.`,
    });
  }

  if (area > 75) {
    checks.push({
      level: "warn",
      rule: "veryOpen",
      message: `Above 75% open area, expanded metal is usually cheaper and generates no scrap.`,
    });
  } else if (area > 60) {
    checks.push({
      level: "warn",
      rule: "open",
      message: `Above 60% open area, expect bow. We level in-house — mention it on the enquiry.`,
    });
  }

  const verdict: Verdict = checks.some((c) => c.level === "fail")
    ? "fail"
    : checks.some((c) => c.level === "warn")
      ? "warn"
      : "ok";

  return { verdict, checks };
}

/**
 * Nearest manufacturable pattern, keeping the user's intent where possible.
 * Returns null when the input already passes.
 */
export function suggestFix(input: PatternInput): PatternInput | null {
  const { verdict } = checkManufacturability(input);
  if (verdict !== "fail") return null;

  const next: PatternInput = { ...input };

  // Clamp sheet size first — independent of the pattern.
  next.sheetWidth = Math.min(next.sheetWidth, LIMITS.maxSheetWidth);
  next.sheetLength = Math.min(next.sheetLength, LIMITS.maxSheetLength);

  // Thickness must come within laser range.
  if (next.thickness > LIMITS.maxLaserThickness) {
    next.thickness = LIMITS.maxLaserThickness;
  }

  // Hole must be at least the thickness, and at least the floor.
  next.size = Math.max(next.size, next.thickness, LIMITS.minHoleSize);
  next.size = Math.round(next.size * 10) / 10;

  // Pitch must leave a workable web.
  const minLig = LIMITS.minLigamentFactor * next.thickness;
  const requiredPitch = next.size + minLig;
  if (next.pitch < requiredPitch) {
    next.pitch = Math.ceil(requiredPitch * 10) / 10;
  }
  if (next.arrangement === "straight" && next.pitchY < requiredPitch) {
    next.pitchY = Math.ceil(requiredPitch * 10) / 10;
  }

  const after = checkManufacturability(next);
  return after.verdict === "fail" ? null : next;
}

/* ------------------------------------------------------------------ */
/* Presets                                                             */
/* ------------------------------------------------------------------ */

export type Preset = {
  id: string;
  name: string;
  note: string;
  pattern: PatternInput;
};

export const PRESETS: Preset[] = [
  {
    id: "facade40",
    name: "Facade 40%",
    note: "Aluminium rainscreen",
    pattern: {
      ...DEFAULT_PATTERN,
      shape: "round",
      arrangement: "stagger60",
      size: 8,
      pitch: 12,
      thickness: 3,
      material: "Aluminium",
      sheetWidth: 1500,
      sheetLength: 3000,
    },
  },
  {
    id: "ceiling",
    name: "Ceiling acoustic",
    note: "Fine perforation over absorber",
    pattern: {
      ...DEFAULT_PATTERN,
      shape: "round",
      arrangement: "stagger60",
      size: 1.5,
      pitch: 4,
      thickness: 0.8,
      material: "Aluminium",
      sheetWidth: 1200,
      sheetLength: 2400,
    },
  },
  {
    id: "filter",
    name: "Filter screen",
    note: "Fine round, stainless",
    pattern: {
      ...DEFAULT_PATTERN,
      shape: "round",
      arrangement: "stagger60",
      size: 1,
      pitch: 2,
      thickness: 1,
      material: "SS 316",
      sheetWidth: 1000,
      sheetLength: 2000,
    },
  },
  {
    id: "jali",
    name: "Decorative jali",
    note: "Hexagonal screen",
    pattern: {
      ...DEFAULT_PATTERN,
      shape: "hex",
      arrangement: "stagger60",
      size: 14,
      pitch: 18,
      thickness: 2,
      material: "Mild Steel",
      sheetWidth: 1250,
      sheetLength: 2500,
    },
  },
  {
    id: "walkway",
    name: "Walkway / anti-slip",
    note: "Slotted, heavy plate",
    pattern: {
      ...DEFAULT_PATTERN,
      shape: "slot",
      arrangement: "straight",
      size: 6,
      slotLength: 30,
      pitch: 14,
      pitchY: 14,
      thickness: 5,
      material: "Mild Steel",
      sheetWidth: 1250,
      sheetLength: 2500,
    },
  },
  {
    id: "grille",
    name: "Speaker grille",
    note: "Square, straight pitch",
    pattern: {
      ...DEFAULT_PATTERN,
      shape: "square",
      arrangement: "straight",
      size: 3,
      pitch: 5,
      pitchY: 5,
      thickness: 1,
      material: "Mild Steel",
      sheetWidth: 1000,
      sheetLength: 2000,
    },
  },
];

/* ------------------------------------------------------------------ */
/* URL state                                                           */
/* ------------------------------------------------------------------ */

export function patternToQuery(p: PatternInput): string {
  const q = new URLSearchParams({
    sh: p.shape,
    ar: p.arrangement,
    sz: String(p.size),
    sl: String(p.slotLength),
    p: String(p.pitch),
    py: String(p.pitchY),
    t: String(p.thickness),
    m: p.material,
    w: String(p.sheetWidth),
    l: String(p.sheetLength),
    mg: String(p.margin),
  });
  return q.toString();
}

export function patternFromQuery(
  params: URLSearchParams | null,
): PatternInput {
  if (!params) return DEFAULT_PATTERN;
  const num = (key: string, fallback: number) => {
    const v = Number(params.get(key));
    return Number.isFinite(v) && v > 0 ? v : fallback;
  };
  const shape = params.get("sh") as Shape | null;
  const arrangement = params.get("ar") as Arrangement | null;
  const material = params.get("m") as Material | null;

  const validShape: Shape =
    shape && shape in SHAPE_LABELS ? shape : DEFAULT_PATTERN.shape;
  const allowed = ALLOWED_ARRANGEMENTS[validShape];
  const validArrangement: Arrangement =
    arrangement && allowed.includes(arrangement) ? arrangement : allowed[0];

  return {
    shape: validShape,
    arrangement: validArrangement,
    size: num("sz", DEFAULT_PATTERN.size),
    slotLength: num("sl", DEFAULT_PATTERN.slotLength),
    pitch: num("p", DEFAULT_PATTERN.pitch),
    pitchY: num("py", DEFAULT_PATTERN.pitchY),
    thickness: num("t", DEFAULT_PATTERN.thickness),
    material:
      material && material in DENSITIES ? material : DEFAULT_PATTERN.material,
    sheetWidth: num("w", DEFAULT_PATTERN.sheetWidth),
    sheetLength: num("l", DEFAULT_PATTERN.sheetLength),
    // Margin is the one field where 0 is legitimate, so it cannot use num().
    // Number(null) is 0 and 0 >= 0, so a missing param previously read as a
    // zero margin and silently inflated hole count and net weight.
    margin: marginFromQuery(params.get("mg")),
  };
}

function marginFromQuery(raw: string | null): number {
  if (raw === null || raw.trim() === "") return DEFAULT_PATTERN.margin;
  const v = Number(raw);
  return Number.isFinite(v) && v >= 0 ? v : DEFAULT_PATTERN.margin;
}

/** Everything the UI and the spec sheet need, computed once. */
export function computePattern(input: PatternInput) {
  const area = openArea(input);
  return {
    openArea: area,
    ligament: ligament(input),
    holeArea: holeArea(input),
    cellArea: cellArea(input),
    holes: holeCount(input),
    gross: grossWeightKg(input),
    net: netWeightKg(input),
    removed: removedWeightKg(input),
    perM2: kgPerSqM(input),
    zone: perforatedZone(input),
    ...checkManufacturability(input),
  };
}
