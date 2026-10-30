/**
 * Demister pad (mist eliminator) sizing.
 *
 * Basis: the Souders–Brown relation, the standard method for sizing
 * knitted-mesh mist eliminators.
 *
 *     V_max = K · √((ρ_liquid − ρ_gas) / ρ_gas)      [m/s]
 *
 * K is an empirical capacity factor that depends on orientation, pressure
 * and service. Operating above V_max re-entrains liquid and the pad floods.
 *
 * Output is INDICATIVE — preliminary engineering only. Final selection must
 * be confirmed against process data sheets. See ../../docs/03-TOOLS-SPEC.md
 */

export type Service =
  | "hydrocarbon"
  | "steamWater"
  | "amine"
  | "chemical"
  | "vacuum"
  | "marine";

export type Orientation = "horizontal" | "vertical";
export type Fouling = "clean" | "moderate" | "fouling";

export const SERVICE_LABELS: Record<Service, string> = {
  hydrocarbon: "Hydrocarbon / general",
  steamWater: "Steam & water",
  amine: "Amine / glycol",
  chemical: "Chemical process",
  vacuum: "Vacuum service",
  marine: "Seawater / marine",
};

export const ORIENTATION_LABELS: Record<Orientation, string> = {
  horizontal: "Horizontal pad, vertical flow",
  vertical: "Vertical pad, horizontal flow",
};

export const FOULING_LABELS: Record<Fouling, string> = {
  clean: "Clean",
  moderate: "Moderate",
  fouling: "Fouling",
};

/** Base K for a horizontal pad in vertical flow, m/s. */
const K_BASE = 0.107;

/** Multipliers applied to the base K. */
const K_ORIENTATION: Record<Orientation, number> = {
  horizontal: 1,
  vertical: 0.77, // ≈ 0.082 m/s
};

const K_SERVICE: Record<Service, number> = {
  hydrocarbon: 1,
  steamWater: 1,
  amine: 0.9,
  chemical: 0.9,
  vacuum: 0.57, // ≈ 0.061 m/s
  marine: 0.84, // ≈ 0.090 m/s, allows for vessel motion
};

const K_FOULING: Record<Fouling, number> = {
  clean: 1,
  moderate: 0.85,
  fouling: 0.71, // ≈ 0.076 m/s
};

export type DemisterInput = {
  /** Vessel internal diameter, mm */
  vesselDia: number;
  /** Actual gas velocity through the pad, m/s */
  gasVelocity: number;
  /** Gas density, kg/m³ */
  gasDensity: number;
  /** Liquid density, kg/m³ */
  liquidDensity: number;
  service: Service;
  orientation: Orientation;
  fouling: Fouling;
  /** Target droplet removal, µm */
  targetDroplet: number;
  /** Manhole diameter for pad segmentation, mm */
  manholeDia: number;
};

export const DEFAULT_DEMISTER: DemisterInput = {
  vesselDia: 1800,
  gasVelocity: 0.5,
  gasDensity: 20,
  liquidDensity: 700,
  service: "hydrocarbon",
  orientation: "horizontal",
  fouling: "clean",
  targetDroplet: 5,
  manholeDia: 500,
};

export type PadDensity = 80 | 112 | 144 | 192;
export type PadThickness = 100 | 150 | 200 | 250 | 300;
export type WireDia = 0.15 | 0.23 | 0.28;

export type PadMaterial =
  | "SS 304"
  | "SS 316L"
  | "Monel 400"
  | "Copper"
  | "Polypropylene";

/** Material follows the corrosion duty, not the price. */
export function recommendMaterial(service: Service): {
  material: PadMaterial;
  reason: string;
} {
  switch (service) {
    case "marine":
      return {
        material: "Monel 400",
        reason:
          "Seawater pits 316L over time. Monel is the standard answer for marine and offshore duty.",
      };
    case "amine":
      return {
        material: "SS 316L",
        reason:
          "Amine and glycol streams carry chlorides. The molybdenum in 316L resists the pitting that destroys 304.",
      };
    case "chemical":
      return {
        material: "SS 316L",
        reason:
          "Default for chemical service. Confirm compatibility against the specific stream.",
      };
    case "vacuum":
      return {
        material: "SS 304",
        reason:
          "Vacuum service is usually clean and non-corrosive; 304 is sufficient and cheaper.",
      };
    case "steamWater":
      return {
        material: "SS 304",
        reason: "Steam and clean water do not require the molybdenum grade.",
      };
    case "hydrocarbon":
    default:
      return {
        material: "SS 304",
        reason:
          "Sufficient for clean hydrocarbon service. Move to 316L if chlorides are present or the vessel is coastal.",
      };
  }
}

export function kValue(input: DemisterInput): number {
  return (
    K_BASE *
    K_ORIENTATION[input.orientation] *
    K_SERVICE[input.service] *
    K_FOULING[input.fouling]
  );
}

/** Souders–Brown maximum allowable velocity, m/s. */
export function maxVelocity(input: DemisterInput): number {
  const { liquidDensity: rl, gasDensity: rg } = input;
  if (rg <= 0 || rl <= rg) return 0;
  return kValue(input) * Math.sqrt((rl - rg) / rg);
}

/** Pad face area — the vessel cross-section, m². */
export function padArea(input: DemisterInput): number {
  const d = input.vesselDia / 1000;
  return (Math.PI * d * d) / 4;
}

/** Pads wider than the manhole ship in segments. */
export function segmentCount(input: DemisterInput): number {
  if (input.manholeDia <= 0) return 1;
  if (input.vesselDia <= input.manholeDia) return 1;
  return Math.ceil(input.vesselDia / input.manholeDia);
}

/** Finer wire and higher density catch smaller droplets. */
function selectPad(input: DemisterInput): {
  thickness: PadThickness;
  density: PadDensity;
  wire: WireDia;
} {
  const { targetDroplet, fouling } = input;

  let wire: WireDia = 0.28;
  let density: PadDensity = 144;
  let thickness: PadThickness = 150;

  if (targetDroplet <= 3) {
    wire = 0.15;
    density = 192;
    thickness = 200;
  } else if (targetDroplet <= 5) {
    wire = 0.23;
    density = 144;
    thickness = 150;
  } else if (targetDroplet <= 10) {
    wire = 0.28;
    density = 112;
    thickness = 150;
  } else {
    wire = 0.28;
    density = 80;
    thickness = 100;
  }

  // Fouling service wants an open pad that will not blind.
  if (fouling === "fouling") {
    density = density > 112 ? 112 : 80;
    wire = 0.28;
    thickness = thickness < 150 ? 150 : thickness;
  } else if (fouling === "moderate" && density === 192) {
    density = 144;
  }

  return { thickness, density, wire };
}

/**
 * Pressure drop, mbar — an order-of-magnitude estimate scaled from a
 * nominal 2.1 mbar for a clean 150 mm / 144 kg/m³ pad at design velocity.
 * Not a substitute for a vendor curve.
 */
function pressureDrop(
  input: DemisterInput,
  pad: { thickness: number; density: number },
  loading: number,
): number {
  const base = 2.1;
  return (
    base *
    (pad.thickness / 150) *
    (pad.density / 144) *
    Math.max(loading, 0.1) ** 2
  );
}

export type DemisterResult = {
  k: number;
  vMax: number;
  /** Operating velocity as a fraction of V_max */
  loading: number;
  flooding: boolean;
  marginal: boolean;
  padArea: number;
  segments: number;
  pad: { thickness: PadThickness; density: PadDensity; wire: WireDia };
  material: { material: PadMaterial; reason: string };
  pressureDrop: number;
  efficiency: string;
  /** Vessel diameter that would bring loading to 80% of V_max, mm */
  suggestedDia: number | null;
  notes: { level: "ok" | "warn" | "fail"; message: string }[];
};

export function computeDemister(input: DemisterInput): DemisterResult {
  const k = kValue(input);
  const vMax = maxVelocity(input);
  const loading = vMax > 0 ? input.gasVelocity / vMax : Infinity;
  const pad = selectPad(input);
  const material = recommendMaterial(input.service);
  const area = padArea(input);
  const segments = segmentCount(input);
  const dp = pressureDrop(input, pad, loading);

  const flooding = loading > 1;
  const marginal = loading > 0.85 && loading <= 1;

  // Area scales with D², so velocity scales with 1/D².
  const suggestedDia =
    flooding && input.gasVelocity > 0
      ? Math.ceil(
          (input.vesselDia * Math.sqrt(input.gasVelocity / (0.8 * vMax))) / 50,
        ) * 50
      : null;

  const notes: DemisterResult["notes"] = [];

  if (input.gasDensity <= 0 || input.liquidDensity <= input.gasDensity) {
    notes.push({
      level: "fail",
      message:
        "Liquid density must exceed gas density for separation to occur. Check the figures.",
    });
  } else if (flooding) {
    notes.push({
      level: "fail",
      message: `Operating at ${(loading * 100).toFixed(0)}% of maximum velocity — the pad will flood and carry liquid over.${
        suggestedDia
          ? ` A vessel of about ${suggestedDia} mm would bring this to 80%.`
          : ""
      }`,
    });
  } else if (marginal) {
    notes.push({
      level: "warn",
      message: `At ${(loading * 100).toFixed(0)}% of maximum velocity there is little margin. Design practice is to stay below 85%.`,
    });
  } else {
    notes.push({
      level: "ok",
      message: `Operating at ${(loading * 100).toFixed(0)}% of maximum velocity — comfortable margin.`,
    });
  }

  if (segments > 1) {
    notes.push({
      level: "warn",
      message: `A ${input.vesselDia} mm pad will not pass a ${input.manholeDia} mm manhole. We supply it in ${segments} overlapping segments.`,
    });
  }

  if (input.fouling === "fouling" && pad.density > 112) {
    notes.push({
      level: "warn",
      message:
        "Fouling service blinds a dense pad. Consider a lower density or a vane pack instead.",
    });
  }

  if (input.service === "marine") {
    notes.push({
      level: "warn",
      message:
        "Marine duty: the K factor above already allows for vessel motion, which reduces capacity.",
    });
  }

  const efficiency =
    pad.wire === 0.15
      ? "> 99% at ≥ 3 µm"
      : pad.wire === 0.23
        ? "> 99% at ≥ 5 µm"
        : "> 98% at ≥ 10 µm";

  return {
    k,
    vMax,
    loading,
    flooding,
    marginal,
    padArea: area,
    segments,
    pad,
    material,
    pressureDrop: dp,
    efficiency,
    suggestedDia,
    notes,
  };
}

export function demisterToQuery(d: DemisterInput): string {
  return new URLSearchParams({
    d: String(d.vesselDia),
    v: String(d.gasVelocity),
    rg: String(d.gasDensity),
    rl: String(d.liquidDensity),
    s: d.service,
    o: d.orientation,
    f: d.fouling,
    dr: String(d.targetDroplet),
    mh: String(d.manholeDia),
  }).toString();
}

export function demisterFromQuery(
  params: URLSearchParams | null,
): DemisterInput {
  if (!params) return DEFAULT_DEMISTER;
  const num = (key: string, fallback: number) => {
    const v = Number(params.get(key));
    return Number.isFinite(v) && v > 0 ? v : fallback;
  };
  const service = params.get("s") as Service | null;
  const orientation = params.get("o") as Orientation | null;
  const fouling = params.get("f") as Fouling | null;
  return {
    vesselDia: num("d", DEFAULT_DEMISTER.vesselDia),
    gasVelocity: num("v", DEFAULT_DEMISTER.gasVelocity),
    gasDensity: num("rg", DEFAULT_DEMISTER.gasDensity),
    liquidDensity: num("rl", DEFAULT_DEMISTER.liquidDensity),
    service:
      service && service in SERVICE_LABELS ? service : DEFAULT_DEMISTER.service,
    orientation:
      orientation && orientation in ORIENTATION_LABELS
        ? orientation
        : DEFAULT_DEMISTER.orientation,
    fouling:
      fouling && fouling in FOULING_LABELS ? fouling : DEFAULT_DEMISTER.fouling,
    targetDroplet: num("dr", DEFAULT_DEMISTER.targetDroplet),
    manholeDia: num("mh", DEFAULT_DEMISTER.manholeDia),
  };
}
