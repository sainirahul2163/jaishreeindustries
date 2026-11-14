"use client";

import { useEffect, useRef, useState } from "react";
import {
  openArea,
  type Arrangement,
  type PatternInput,
  type Shape,
} from "@/lib/perforation";

/**
 * The hero background: a perforated plate with light behind it.
 *
 * The previous field drew dots ON a dark background, which reads as a generic
 * particle grid. This draws the plate and punches holes THROUGH it — the light
 * layer is painted first, the plate is laid over it, and each hole is cut with
 * `destination-out`. So a hole is genuinely a hole, and what you see through it
 * is the light behind. That is what perforated metal actually is, and it is why
 * this reads as the product rather than as decoration.
 *
 * Every few seconds a punch sweep crosses the plate on a diagonal: ahead of the
 * line the old pattern, behind it the new one, with a hot edge at the boundary.
 * The five patterns are real catalogue patterns and their open areas come from
 * lib/perforation — the same model the pattern designer uses — so the figure in
 * the caption is computed, never typed.
 *
 * Performance. The light layer is three gradients a frame. The plate is
 * expensive (a few thousand holes) so it is cached to an offscreen canvas and
 * only re-cut on resize or while a sweep is crossing. Steady state is therefore
 * two fills and one drawImage. It stops when scrolled out of view or the tab is
 * hidden, and under prefers-reduced-motion it cuts one static frame and stops.
 */

type HeroPattern = {
  label: string;
  shape: Shape;
  arrangement: Arrangement;
  /** Hole size in mm — diameter, side, or across-flats. */
  size: number;
  /** Slot length in mm, slots only. */
  slotLength: number;
  pitch: number;
  pitchY: number;
};

/* Real patterns from the catalogue. The first is the brochure's worked
   example — Ø5 on 8 mm 60°, the one `pnpm verify` checks to 35.426%. */
const PATTERNS: HeroPattern[] = [
  { label: "Round Ø5 · 8 mm · 60°", shape: "round", arrangement: "stagger60", size: 5, slotLength: 20, pitch: 8, pitchY: 8 },
  { label: "Round Ø3 · 5 mm · 60°", shape: "round", arrangement: "stagger60", size: 3, slotLength: 20, pitch: 5, pitchY: 5 },
  { label: "Hex 6 mm · 8 mm · 60°", shape: "hex", arrangement: "stagger60", size: 6, slotLength: 20, pitch: 8, pitchY: 8 },
  { label: "Square 6 mm · 9 mm", shape: "square", arrangement: "straight", size: 6, slotLength: 20, pitch: 9, pitchY: 9 },
  { label: "Slot 4×20 · 7×28 mm", shape: "slot", arrangement: "straight", size: 4, slotLength: 20, pitch: 7, pitchY: 28 },
];

/** Open area via the shared model, so the caption cannot drift from the maths. */
function openAreaOf(p: HeroPattern): number {
  return openArea({
    shape: p.shape,
    arrangement: p.arrangement,
    size: p.size,
    slotLength: p.slotLength,
    pitch: p.pitch,
    pitchY: p.pitchY,
  } as PatternInput);
}

const HOLD_MS = 5200; // how long a pattern sits before the next sweep
const SWEEP_MS = 1400; // how long the sweep takes to cross

export function PerforatedPlate({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Offscreen plate — re-cut only when it actually changes.
    const plate = document.createElement("canvas");
    const pctx = plate.getContext("2d");
    if (!pctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let pxPerMm = 4.2;
    let raf = 0;
    let running = false;
    let started = performance.now();
    let plateDirty = true;

    /** Index of the pattern currently on the plate, and the one coming in. */
    let from = 0;
    let to = 1;
    /** null when settled; 0..1 while a sweep crosses. */
    let sweep: number | null = null;

    const pointer = { x: -1, y: -1, on: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      /* Finer on a small screen, not chunkier. A phone viewport is narrow
         enough that scaling the pattern UP turns it into a few huge circles
         sitting behind the headline; scaling it down keeps it reading as
         perforated sheet, and the hole count stays trivial either way. */
      pxPerMm = width < 640 ? 3.1 : width < 1100 ? 3.8 : 4.4;
      for (const c of [canvas, plate]) {
        c.width = Math.floor(width * dpr);
        c.height = Math.floor(height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      plateDirty = true;
    };

    /** Traces one hole at (cx, cy). Sizes are already in px. */
    const holePath = (g: CanvasRenderingContext2D, p: HeroPattern, cx: number, cy: number) => {
      const s = p.size * pxPerMm;
      switch (p.shape) {
        case "round":
          g.moveTo(cx + s / 2, cy);
          g.arc(cx, cy, s / 2, 0, Math.PI * 2);
          break;
        case "square":
          g.rect(cx - s / 2, cy - s / 2, s, s);
          break;
        case "hex": {
          // across-flats = size, so circumradius = size / √3
          const r = s / Math.sqrt(3);
          for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 180) * (60 * i - 30);
            const px = cx + r * Math.cos(a);
            const py = cy + r * Math.sin(a);
            if (i === 0) g.moveTo(px, py);
            else g.lineTo(px, py);
          }
          g.closePath();
          break;
        }
        case "slot": {
          const w = p.slotLength * pxPerMm;
          g.roundRect(cx - w / 2, cy - s / 2, w, s, s / 2);
          break;
        }
      }
    };

    /** Walks the lattice, calling back with each hole centre. */
    const eachHole = (p: HeroPattern, cb: (x: number, y: number) => void) => {
      const dx = p.pitch * pxPerMm;
      const dy =
        p.arrangement === "stagger60"
          ? p.pitch * pxPerMm * (Math.sqrt(3) / 2)
          : p.arrangement === "stagger45"
            ? p.pitch * pxPerMm
            : p.pitchY * pxPerMm;
      if (dx < 2 || dy < 2) return; // guard against a degenerate lattice
      const stagger = p.arrangement !== "straight";
      const bleed = Math.max(dx, dy, p.slotLength * pxPerMm);
      let row = 0;
      for (let y = -bleed; y <= height + bleed; y += dy, row++) {
        const off = stagger && row % 2 ? dx / 2 : 0;
        for (let x = -bleed + off; x <= width + bleed; x += dx) cb(x, y);
      }
    };

    /**
     * Re-cuts the plate. `edge` is the sweep boundary in "along" units, or null
     * when the plate is a single settled pattern.
     */
    const cutPlate = (edge: number | null) => {
      pctx.clearRect(0, 0, width, height);
      pctx.globalCompositeOperation = "source-over";

      // Rolled steel: a cool-to-warm gradient with a faint sheen band.
      const g = pctx.createLinearGradient(0, 0, width, height);
      g.addColorStop(0, "#161616");
      g.addColorStop(0.45, "#0e0e0e");
      g.addColorStop(1, "#1a1a1a");
      pctx.fillStyle = g;
      pctx.fillRect(0, 0, width, height);

      const sheen = pctx.createLinearGradient(0, height, width, 0);
      sheen.addColorStop(0, "rgba(255,255,255,0)");
      sheen.addColorStop(0.5, "rgba(255,255,255,0.028)");
      sheen.addColorStop(1, "rgba(255,255,255,0)");
      pctx.fillStyle = sheen;
      pctx.fillRect(0, 0, width, height);

      // Punch. One path per pattern, then a single destination-out fill —
      // far cheaper than compositing per hole.
      const cut = (p: HeroPattern, side: -1 | 0 | 1) => {
        pctx.beginPath();
        eachHole(p, (x, y) => {
          if (side !== 0 && edge !== null) {
            const along = x + y * 0.55;
            if (side < 0 ? along >= edge : along < edge) return;
          }
          holePath(pctx, p, x, y);
        });
        /* destination-out erases by SOURCE ALPHA, so the fill has to be
           opaque — leaving the sheen gradient bound here punches nothing. */
        pctx.fillStyle = "#000";
        pctx.globalCompositeOperation = "destination-out";
        pctx.fill("evenodd");
        pctx.globalCompositeOperation = "source-over";
      };

      if (edge === null) {
        cut(PATTERNS[from], 0);
      } else {
        cut(PATTERNS[to], 1); // behind the line: the new pattern
        cut(PATTERNS[from], -1); // ahead of it: the old one
      }
    };

    const draw = (now: number) => {
      const t = (now - started) / 1000;
      ctx.clearRect(0, 0, width, height);

      /* ---------- 1. Light, painted first so holes reveal it ---------- */
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(0, 0, width, height);

      const drift = reduced ? 0 : t;
      const wx = width * (0.26 + Math.sin(drift * 0.16) * 0.06);
      const wy = height * (0.42 + Math.cos(drift * 0.12) * 0.1);
      const warm = ctx.createRadialGradient(wx, wy, 0, wx, wy, Math.max(width, height) * 0.62);
      warm.addColorStop(0, "rgba(255,116,58,0.72)");
      warm.addColorStop(0.35, "rgba(214,70,20,0.30)");
      warm.addColorStop(1, "rgba(232,82,26,0)");
      ctx.fillStyle = warm;
      ctx.fillRect(0, 0, width, height);

      // A cooler pool on the far side stops it reading as one orange blob.
      const cx2 = width * (0.84 + Math.cos(drift * 0.1) * 0.05);
      const cy2 = height * (0.22 + Math.sin(drift * 0.14) * 0.08);
      const cool = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, Math.max(width, height) * 0.45);
      cool.addColorStop(0, "rgba(74,184,168,0.17)");
      cool.addColorStop(1, "rgba(74,184,168,0)");
      ctx.fillStyle = cool;
      ctx.fillRect(0, 0, width, height);

      // Cursor acts as a lamp behind the sheet.
      if (pointer.on > 0.01 && pointer.x >= 0) {
        const r = Math.min(width, height) * 0.42;
        const lamp = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, r);
        lamp.addColorStop(0, `rgba(255,170,110,${0.72 * pointer.on})`);
        lamp.addColorStop(0.4, `rgba(255,107,53,${0.26 * pointer.on})`);
        lamp.addColorStop(1, "rgba(255,107,53,0)");
        ctx.fillStyle = lamp;
        ctx.fillRect(0, 0, width, height);
      }

      /* ---------- 2. Sweep timing ---------- */
      const span = width + height * 0.55;
      let edge: number | null = null;

      if (!reduced) {
        const cycle = HOLD_MS + SWEEP_MS;
        const phase = ((now - started) % cycle) / cycle;
        const sweepStart = HOLD_MS / cycle;
        if (phase >= sweepStart) {
          const s = (phase - sweepStart) / (SWEEP_MS / cycle);
          sweep = s;
          // ease so the head decelerates as it leaves
          const e = 1 - (1 - s) ** 2;
          edge = e * (span + 240) - 120;
        } else if (sweep !== null) {
          // Sweep just finished — commit and queue the next pattern.
          sweep = null;
          from = to;
          to = (to + 1) % PATTERNS.length;
          setActive(from);
          plateDirty = true;
        }
      }

      /* ---------- 3. Plate, cached unless it is changing ---------- */
      if (edge !== null) cutPlate(edge);
      else if (plateDirty) {
        cutPlate(null);
        plateDirty = false;
      }
      ctx.drawImage(plate, 0, 0, width, height);

      /* ---------- 4. The punch head ---------- */
      if (edge !== null) {
        // A hot line on the boundary, drawn over the plate so it reads as the
        // tool rather than as something behind the sheet.
        const x0 = edge;
        const grad = ctx.createLinearGradient(x0 - 150, 0, x0 + 40, height * 0.55);
        grad.addColorStop(0, "rgba(255,107,53,0)");
        grad.addColorStop(0.72, "rgba(255,140,80,0.30)");
        grad.addColorStop(0.92, "rgba(255,190,150,0.85)");
        grad.addColorStop(1, "rgba(255,107,53,0)");
        ctx.save();
        ctx.beginPath();
        // The boundary is along = x + y*0.55, so the line has slope -1/0.55.
        ctx.moveTo(x0, 0);
        ctx.lineTo(x0 - height * 0.55, height);
        ctx.lineTo(x0 - height * 0.55 - 170, height);
        ctx.lineTo(x0 - 170, 0);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.globalCompositeOperation = "screen";
        ctx.fill();
        ctx.restore();
      }

      /* ---------- 5. Settle the frame ---------- */
      /* The pattern is background, and it has to lose to the words.

         On a wide screen the copy sits in the left column, so the plate is
         dimmed there and left open on the right. On a narrow one the copy
         spans the full width, so a left-to-right scrim would do nothing —
         there the plate is dimmed from the top down instead, clearing the
         headline and body and opening up below them. */
      const narrow = width < 900;
      const scrim = narrow
        ? ctx.createLinearGradient(0, 0, 0, height)
        : ctx.createLinearGradient(0, 0, width * 0.78, 0);
      if (narrow) {
        scrim.addColorStop(0, "rgba(10,10,10,0.86)");
        scrim.addColorStop(0.62, "rgba(10,10,10,0.78)");
        scrim.addColorStop(1, "rgba(10,10,10,0.3)");
      } else {
        scrim.addColorStop(0, "rgba(10,10,10,0.9)");
        scrim.addColorStop(0.42, "rgba(10,10,10,0.72)");
        scrim.addColorStop(1, "rgba(10,10,10,0)");
      }
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, width, height);

      // Top and bottom fade, so the section joins the page rather than ending.
      const vig = ctx.createLinearGradient(0, 0, 0, height);
      vig.addColorStop(0, "rgba(10,10,10,0.5)");
      vig.addColorStop(0.4, "rgba(10,10,10,0)");
      vig.addColorStop(1, "rgba(10,10,10,0.88)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);

      if (!reduced) {
        pointer.on += ((pointer.x >= 0 ? 1 : 0) - pointer.on) * 0.06;
      }
      if (running) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    if (reduced) draw(performance.now());
    else start();

    const host = canvas.parentElement ?? canvas;
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -1;
      pointer.y = -1;
    };
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return;
        if (entry.isIntersecting) {
          // Resume where the cycle left off rather than snapping.
          started = performance.now() - (HOLD_MS + SWEEP_MS) * 0.15;
          start();
        } else stop();
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    const onVisibility = () => {
      if (reduced) return;
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const current = PATTERNS[active];

  return (
    <>
      <canvas
        ref={canvasRef}
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
        aria-hidden="true"
      />
      {/* Live caption — the pattern on the plate right now, with its open area
          computed by the same model the designer uses. */}
      <div className="pointer-events-none absolute bottom-5 right-5 z-10 hidden items-center gap-3 rounded-full border border-border bg-background/70 px-4 py-2 backdrop-blur-sm lg:flex">
        <span className="tnum text-[11px] text-secondary">{current.label}</span>
        <span className="h-3 w-px bg-border-strong" />
        <span className="tnum text-[11px] text-spec">
          {openAreaOf(current).toFixed(1)}% open
        </span>
      </div>
    </>
  );
}
