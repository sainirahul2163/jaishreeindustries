/**
 * Generates src/app/icon.svg and src/app/favicon.ico from src/lib/brand.ts.
 *
 *   pnpm icons
 *
 * One source for the mark. The header logo, the letterhead, the Apple touch
 * icon and the OG card all import the same paths from lib/brand; this script
 * renders those paths into the two files that cannot import anything — the
 * static SVG favicon and the binary .ico — so none of them can drift.
 *
 * The .ico is rasterised here rather than by a library because nothing in the
 * tree can rasterise SVG: sharp ships with Next but pnpm's layout does not
 * expose it, and adding a dependency to draw a favicon is a poor trade. The
 * artwork uses only M, C and Z, so flattening the cubics and scan-filling the
 * result is a page of code and needs nothing.
 *
 * It writes three sizes (16, 32, 48). 16 is what a browser tab actually shows
 * and it is where a detailed mark falls apart, so it is worth rendering at
 * that size with 4x4 supersampling rather than letting the browser downscale
 * a 32 and smear it.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { MARK, MARK_BG, MARK_BRAND } from "../src/lib/brand";

const OUT = join(import.meta.dirname, "..", "src", "app");
const SIZES = [16, 32, 48];
const SS = 4; // supersampling per axis
const RADIUS_FRAC = 0.22;

/**
 * Mark height as a fraction of the tile, by tile size.
 *
 * 0.66 is the proportion the group's own icon uses and it is right at 48 px
 * and above. It is wrong at 16: the flame's thin sweep lands under one pixel
 * and the mark turns into a smear. Smaller icons therefore get an optically
 * larger mark, which is ordinary practice for icon sets — the alternative is
 * drawing a simplified 16 px mark, and inventing a second logo is not this
 * script's job.
 */
const fillFor = (size: number) => (size <= 16 ? 0.9 : size <= 32 ? 0.78 : 0.7);
const SVG_FILL = 0.66;

type Pt = [number, number];
type Edge = { x0: number; y0: number; x1: number; y1: number; ymin: number; ymax: number };

/* ---------- path → polygons ---------- */

function flatten(d: string, steps = 48): Pt[][] {
  const toks = d.match(/[MCZz]|-?\d*\.?\d+(?:e-?\d+)?/g);
  if (!toks) throw new Error("unparseable path");
  const subs: Pt[][] = [];
  let cur: Pt[] = [];
  let i = 0;
  let x = 0, y = 0, sx = 0, sy = 0;
  const num = () => Number(toks[i++]);

  while (i < toks.length) {
    const t = toks[i];
    if (t === "M") {
      i++;
      x = num(); y = num();
      if (cur.length > 1) subs.push(cur);
      cur = [[x, y]];
      sx = x; sy = y;
    } else if (t === "C") {
      i++;
      const x1 = num(), y1 = num(), x2 = num(), y2 = num(), x3 = num(), y3 = num();
      for (let s = 1; s <= steps; s++) {
        const u = s / steps, v = 1 - u;
        cur.push([
          v * v * v * x + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u * x3,
          v * v * v * y + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y3,
        ]);
      }
      x = x3; y = y3;
    } else if (t === "Z" || t === "z") {
      i++;
      cur.push([sx, sy]);
      if (cur.length > 1) subs.push(cur);
      cur = [];
      x = sx; y = sy;
    } else {
      // A bare number here would mean an implicit repeat we do not emit.
      throw new Error(`unexpected token "${t}" in path`);
    }
  }
  if (cur.length > 1) subs.push(cur);
  return subs;
}

/** Edge list in TILE pixel space, ready for the scanline test. */
function edgesFor(d: string, scale: number, tx: number, ty: number): Edge[] {
  const out: Edge[] = [];
  for (const poly of flatten(d)) {
    for (let k = 0; k < poly.length - 1; k++) {
      const x0 = poly[k][0] * scale + tx;
      const y0 = poly[k][1] * scale + ty;
      const x1 = poly[k + 1][0] * scale + tx;
      const y1 = poly[k + 1][1] * scale + ty;
      if (y0 === y1) continue; // horizontal edges never cross a scanline
      out.push({ x0, y0, x1, y1, ymin: Math.min(y0, y1), ymax: Math.max(y0, y1) });
    }
    // close the ring if the path did not
    const a = poly[poly.length - 1];
    const b = poly[0];
    if (a[0] !== b[0] || a[1] !== b[1]) {
      const x0 = a[0] * scale + tx, y0 = a[1] * scale + ty;
      const x1 = b[0] * scale + tx, y1 = b[1] * scale + ty;
      if (y0 !== y1) out.push({ x0, y0, x1, y1, ymin: Math.min(y0, y1), ymax: Math.max(y0, y1) });
    }
  }
  return out;
}

/** Even-odd containment — the fill rule the artwork is authored with. */
function inside(edges: Edge[], px: number, py: number): boolean {
  let crossings = 0;
  for (const e of edges) {
    if (py < e.ymin || py >= e.ymax) continue;
    const t = (py - e.y0) / (e.y1 - e.y0);
    if (e.x0 + t * (e.x1 - e.x0) > px) crossings++;
  }
  return (crossings & 1) === 1;
}

/** Signed distance to a rounded rectangle, negative inside. */
function roundRectSdf(x: number, y: number, size: number, r: number) {
  const h = size / 2;
  const dx = Math.abs(x - h) - (h - r);
  const dy = Math.abs(y - h) - (h - r);
  const ox = Math.max(dx, 0), oy = Math.max(dy, 0);
  return Math.hypot(ox, oy) + Math.min(Math.max(dx, dy), 0) - r;
}

function hex(c: string): [number, number, number] {
  const v = c.replace("#", "");
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
}

/* ---------- render one size ---------- */

function render(size: number): Buffer {
  const markH = size * fillFor(size);
  const scale = markH / MARK.box.h;
  const markW = MARK.box.w * scale;
  const tx = (size - markW) / 2 - MARK.box.x * scale;
  const ty = (size - markH) / 2 - MARK.box.y * scale;

  const light = edgesFor(MARK.light, scale, tx, ty);
  const flame = edgesFor(MARK.flame, scale, tx, ty);

  const bg = hex(MARK_BG);
  const br = hex(MARK_BRAND);
  const wh: [number, number, number] = [255, 255, 255];
  const radius = size * RADIUS_FRAC;

  // BGRA, bottom-up, as the DIB inside an ICO requires.
  const px = Buffer.alloc(size * size * 4);
  for (let row = 0; row < size; row++) {
    const y = size - 1 - row;
    for (let x = 0; x < size; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const fx = x + (sx + 0.5) / SS;
          const fy = y + (sy + 0.5) / SS;
          if (roundRectSdf(fx, fy, size, radius) > 0) continue; // outside the tile
          // flame sits over the pale sweep, which sits over the ground
          const c = inside(flame, fx, fy) ? br : inside(light, fx, fy) ? wh : bg;
          r += c[0]; g += c[1]; b += c[2]; a += 255;
        }
      }
      const n = SS * SS;
      const o = (row * size + x) * 4;
      // Un-premultiply so edge pixels keep their colour as alpha falls away.
      const cov = a / (255 * n);
      px[o] = cov > 0 ? Math.round(b / (n * cov)) : 0;
      px[o + 1] = cov > 0 ? Math.round(g / (n * cov)) : 0;
      px[o + 2] = cov > 0 ? Math.round(r / (n * cov)) : 0;
      px[o + 3] = Math.round(a / n);
    }
  }

  const dib = Buffer.alloc(40);
  dib.writeUInt32LE(40, 0);
  dib.writeInt32LE(size, 4);
  dib.writeInt32LE(size * 2, 8); // image + mask
  dib.writeUInt16LE(1, 12);
  dib.writeUInt16LE(32, 14);
  dib.writeUInt32LE(0, 16);
  const maskRow = Math.ceil(size / 32) * 4;
  const mask = Buffer.alloc(maskRow * size); // all zero: alpha carries it
  dib.writeUInt32LE(px.length + mask.length, 20);
  return Buffer.concat([dib, px, mask]);
}

/* ---------- pack the .ico ---------- */

const images = SIZES.map(render);
const dir = Buffer.alloc(6);
dir.writeUInt16LE(0, 0);
dir.writeUInt16LE(1, 2);
dir.writeUInt16LE(images.length, 4);

let offset = 6 + 16 * images.length;
const entries = images.map((img, i) => {
  const size = SIZES[i];
  const e = Buffer.alloc(16);
  e.writeUInt8(size === 256 ? 0 : size, 0);
  e.writeUInt8(size === 256 ? 0 : size, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(img.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += img.length;
  return e;
});

const ico = Buffer.concat([dir, ...entries, ...images]);
writeFileSync(join(OUT, "favicon.ico"), ico);

/* ---------- the SVG favicon ---------- */

{
  const size = 64;
  const markH = size * SVG_FILL;
  const scale = markH / MARK.box.h;
  const markW = MARK.box.w * scale;
  const tx = +((size - markW) / 2 - MARK.box.x * scale).toFixed(3);
  const ty = +((size - markH) / 2 - MARK.box.y * scale).toFixed(3);
  const s = +scale.toFixed(5);

  // A flat transform rather than a nested <svg>: every renderer that touches a
  // favicon handles it, which is not true of nested viewports.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <title>Jai Shree</title>
  <rect width="${size}" height="${size}" rx="${+(size * RADIUS_FRAC).toFixed(2)}" fill="${MARK_BG}"/>
  <g transform="translate(${tx} ${ty}) scale(${s})">
    <path fill="#ffffff" fill-rule="evenodd" d="${MARK.light}"/>
    <path fill="${MARK_BRAND}" fill-rule="evenodd" d="${MARK.flame}"/>
  </g>
</svg>
`;
  writeFileSync(join(OUT, "icon.svg"), svg);
}

console.log(`favicon.ico  ${SIZES.join(", ")} px  ${ico.length} bytes`);
console.log(`icon.svg     64 px, from the same paths`);
