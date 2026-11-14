/**
 * Generates src/app/favicon.ico from the same geometry as app/icon.svg.
 *
 *   pnpm favicon
 *
 * Why this exists: modern browsers take `icon.svg`, but `/favicon.ico` is
 * still requested by older browsers and by the directory scrapers that index
 * this trade (IndiaMART, TradeIndia, Justdial), and it was returning 404.
 * Rather than commit a binary nobody can regenerate, the icon is drawn here —
 * dependency-free, 4×4 supersampled, written as a 32-bit BGRA ICO.
 *
 * Re-run it if the mark or the brand colour changes in app/icon.svg.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const SIZE = 32;
const SS = 4; // supersampling factor per axis

const BG = [0x0a, 0x0a, 0x0a] as const; // #0a0a0a
const BRAND = [0xe8, 0x52, 0x1a] as const; // #e8521a

/** Signed distance to a rounded rectangle, negative inside. */
function roundedRectSdf(
  x: number,
  y: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  r: number,
) {
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  const hw = (x1 - x0) / 2 - r;
  const hh = (y1 - y0) / 2 - r;
  const dx = Math.abs(x - cx) - hw;
  const dy = Math.abs(y - cy) - hh;
  const ox = Math.max(dx, 0);
  const oy = Math.max(dy, 0);
  return Math.hypot(ox, oy) + Math.min(Math.max(dx, dy), 0) - r;
}

/** The five perforation cells of the mark, in 32-unit space. */
const HOLES: [number, number][] = [
  [11, 11],
  [21, 11],
  [16, 16],
  [11, 21],
  [21, 21],
];
const HOLE_R = 2.8;

/** Brand coverage at a sample point: the inset frame plus the five cells. */
function isBrand(x: number, y: number) {
  // Frame: 2px stroke on a rounded rect inset 2.75, radius 4 — same as the SVG.
  const d = roundedRectSdf(x, y, 2.75, 2.75, 29.25, 29.25, 4);
  if (Math.abs(d) <= 1) return true;
  return HOLES.some(([cx, cy]) => Math.hypot(x - cx, y - cy) <= HOLE_R);
}

/** Opaque: the background is the card, so every pixel is painted. */
function pixel(px: number, py: number) {
  let hits = 0;
  for (let sy = 0; sy < SS; sy++) {
    for (let sx = 0; sx < SS; sx++) {
      const x = px + (sx + 0.5) / SS;
      const y = py + (sy + 0.5) / SS;
      if (isBrand(x, y)) hits++;
    }
  }
  const t = hits / (SS * SS);
  return [
    Math.round(BG[0] + (BRAND[0] - BG[0]) * t),
    Math.round(BG[1] + (BRAND[1] - BG[1]) * t),
    Math.round(BG[2] + (BRAND[2] - BG[2]) * t),
  ] as const;
}

// ---- Pixel data: 32-bit BGRA, bottom-up, as ICO/DIB requires ----
const pixels = Buffer.alloc(SIZE * SIZE * 4);
for (let row = 0; row < SIZE; row++) {
  const y = SIZE - 1 - row; // bottom-up
  for (let x = 0; x < SIZE; x++) {
    const [r, g, b] = pixel(x, y);
    const o = (row * SIZE + x) * 4;
    pixels[o] = b;
    pixels[o + 1] = g;
    pixels[o + 2] = r;
    pixels[o + 3] = 0xff;
  }
}

/* AND mask: one bit per pixel, rows padded to 4 bytes. All zero — the alpha
   channel carries transparency — but the field is mandatory. */
const maskRowBytes = Math.ceil(SIZE / 32) * 4;
const mask = Buffer.alloc(maskRowBytes * SIZE);

// ---- BITMAPINFOHEADER. Height is doubled to cover image + mask. ----
const dib = Buffer.alloc(40);
dib.writeUInt32LE(40, 0); // header size
dib.writeInt32LE(SIZE, 4); // width
dib.writeInt32LE(SIZE * 2, 8); // height (image + mask)
dib.writeUInt16LE(1, 12); // planes
dib.writeUInt16LE(32, 14); // bits per pixel
dib.writeUInt32LE(0, 16); // BI_RGB, uncompressed
dib.writeUInt32LE(pixels.length + mask.length, 20);

const image = Buffer.concat([dib, pixels, mask]);

// ---- ICONDIR + one ICONDIRENTRY ----
const dir = Buffer.alloc(6);
dir.writeUInt16LE(0, 0); // reserved
dir.writeUInt16LE(1, 2); // type: icon
dir.writeUInt16LE(1, 4); // one image

const entry = Buffer.alloc(16);
entry.writeUInt8(SIZE, 0); // width
entry.writeUInt8(SIZE, 1); // height
entry.writeUInt8(0, 2); // palette colours (0 = none)
entry.writeUInt8(0, 3); // reserved
entry.writeUInt16LE(1, 4); // colour planes
entry.writeUInt16LE(32, 6); // bits per pixel
entry.writeUInt32LE(image.length, 8);
entry.writeUInt32LE(dir.length + entry.length, 12); // offset to image

const ico = Buffer.concat([dir, entry, image]);
const out = join(import.meta.dirname, "..", "src", "app", "favicon.ico");
writeFileSync(out, ico);

console.log(`favicon.ico  ${SIZE}×${SIZE}, 32-bit  ${ico.length} bytes  → ${out}`);
