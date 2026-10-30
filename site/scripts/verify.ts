/* Numerical checks against the brochure's printed formulas. Run: pnpm verify */
import {
  computePattern,
  DEFAULT_PATTERN,
  openArea,
  type PatternInput,
} from "../src/lib/perforation";
import { computeDemister, DEFAULT_DEMISTER } from "../src/lib/demister";

let failures = 0;
function check(label: string, actual: number, expected: number, tol = 0.01) {
  const ok = Math.abs(actual - expected) <= tol;
  if (!ok) failures++;
  console.log(
    `${ok ? "PASS" : "FAIL"}  ${label.padEnd(46)} ${actual.toFixed(3).padStart(10)}  expected ${expected.toFixed(3)}`,
  );
}

console.log("\n── Open area vs brochure formulas ──");

// Round, 60° staggered: brochure gives A = d²·90.69 / T²
const r60: PatternInput = { ...DEFAULT_PATTERN, size: 5, pitch: 8 };
check("round 60° d5 T8", openArea(r60), (25 * 90.69) / 64);

// Round, straight pitch: A = d²·78.54 / (U1·U2)
const rStraight: PatternInput = {
  ...DEFAULT_PATTERN,
  arrangement: "straight",
  size: 5,
  pitch: 8,
  pitchY: 10,
};
check("round straight d5 U8×10", openArea(rStraight), (25 * 78.54) / 80);

// Square, straight pitch: A = c²·100 / (U1·U2)
const sq: PatternInput = {
  ...DEFAULT_PATTERN,
  shape: "square",
  arrangement: "straight",
  size: 6,
  pitch: 9,
  pitchY: 9,
};
check("square straight c6 U9×9", openArea(sq), (36 * 100) / 81);

// Hexagon across flats = pitch → 100% open (hexagons tile perfectly)
const hexFull: PatternInput = {
  ...DEFAULT_PATTERN,
  shape: "hex",
  arrangement: "stagger60",
  size: 10,
  pitch: 10,
};
check("hex d=T tiles fully", openArea(hexFull), 100);

// Capsule area: w·L − 0.2146·w²  (brochure prints 0.215)
const slot: PatternInput = {
  ...DEFAULT_PATTERN,
  shape: "slot",
  arrangement: "straight",
  size: 6,
  slotLength: 30,
  pitch: 10,
  pitchY: 40,
};
check(
  "capsule 6×30 straight 10×40",
  openArea(slot),
  ((6 * 30 - (1 - Math.PI / 4) * 36) * 100) / 400,
);

console.log("\n── Weight & count (worked example from docs) ──");
const ex = computePattern({
  ...DEFAULT_PATTERN,
  size: 5,
  pitch: 8,
  thickness: 2,
  material: "SS 304",
  sheetWidth: 1250,
  sheetLength: 2500,
  margin: 20,
});
check("open area %", ex.openArea, 35.43, 0.01);
check("ligament mm", ex.ligament, 3);
check("gross kg", ex.gross, 1.25 * 2.5 * 0.002 * 7930, 0.01);
check("per m² kg", ex.perM2, 0.002 * 7930 * (1 - 0.3543), 0.02);
check(
  "hole count",
  ex.holes,
  Math.floor((1210 * 2460) / (64 * (Math.sqrt(3) / 2))),
  1,
);
// Net = gross minus metal removed from the perforated zone only
const removedExpected =
  (1.21 * 2.46) * 0.002 * 7930 * (ex.openArea / 100);
check("net kg", ex.net, ex.gross - removedExpected, 0.02);
console.log(`       verdict: ${ex.verdict} (expected ok)`);
if (ex.verdict !== "ok") failures++;

console.log("\n── Manufacturability rules ──");
const bad = computePattern({
  ...DEFAULT_PATTERN,
  size: 5,
  pitch: 8,
  thickness: 13.5,
});
console.log(`       13.5mm/Ø5: ${bad.verdict}, ${bad.checks.length} checks`);
bad.checks.forEach((c) => console.log(`         [${c.level}] ${c.message}`));
if (bad.verdict !== "fail") failures++;

console.log("\n── Souders–Brown ──");
const d1 = computeDemister(DEFAULT_DEMISTER); // 700/20, horizontal, clean
check("K hydrocarbon horiz clean", d1.k, 0.107, 0.0005);
check("V_max 700/20", d1.vMax, 0.107 * Math.sqrt(680 / 20), 0.001);
check("pad area Ø1800", d1.padArea, (Math.PI * 1.8 * 1.8) / 4, 0.001);
check("segments Ø1800/500 manhole", d1.segments, 4, 0);
console.log(`       loading ${(d1.loading * 100).toFixed(0)}%  material ${d1.material.material}`);

const vac = computeDemister({
  ...DEFAULT_DEMISTER,
  service: "vacuum",
  gasDensity: 0.35,
  liquidDensity: 800,
  gasVelocity: 2,
});
check("K vacuum", vac.k, 0.107 * 0.57, 0.0005);
console.log(`       vacuum V_max ${vac.vMax.toFixed(2)} m/s, loading ${(vac.loading * 100).toFixed(0)}%`);

const flood = computeDemister({ ...DEFAULT_DEMISTER, gasVelocity: 1.2 });
console.log(
  `       flooding case: ${flood.flooding ? "detected" : "MISSED"}, suggests Ø${flood.suggestedDia} mm`,
);
if (!flood.flooding) failures++;
if (flood.suggestedDia) {
  const fixed = computeDemister({ ...DEFAULT_DEMISTER, gasVelocity: 1.2, vesselDia: flood.suggestedDia });
  // velocity through a larger vessel falls as (D_old/D_new)²
  const vNew = 1.2 * (DEFAULT_DEMISTER.vesselDia / flood.suggestedDia) ** 2;
  const loadNew = vNew / fixed.vMax;
  console.log(`       at Ø${flood.suggestedDia}: velocity ${vNew.toFixed(2)} m/s → ${(loadNew * 100).toFixed(0)}% of max`);
  if (loadNew > 0.85) failures++;
}

const marine = computeDemister({ ...DEFAULT_DEMISTER, service: "marine" });
console.log(`       marine material: ${marine.material.material}`);
if (marine.material.material !== "Monel 400") failures++;

console.log(`\n${failures === 0 ? "✅ all checks passed" : `❌ ${failures} failure(s)`}\n`);
process.exit(failures === 0 ? 0 : 1);
