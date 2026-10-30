"use client";

import { useEffect, useRef } from "react";

/**
 * Animated perforation field.
 *
 * A canvas grid of holes standing in for a perforated sheet, lit four ways:
 *
 *   1. a slow travelling wave, so the sheet breathes even untouched
 *   2. a pool of light under the cursor — holes near it open up and glow
 *   3. a laser sweep that crosses the sheet every few seconds
 *   4. a ripple punched outward wherever the pointer is pressed
 *
 * Canvas rather than CSS because each hole animates independently; at 32px
 * spacing a 1440×900 viewport is roughly 1,300 holes, which is nothing for
 * 2D canvas but impossible with background-image tricks.
 *
 * Pauses when scrolled out of view or the tab is hidden, and renders a
 * single static frame under prefers-reduced-motion.
 */

const SPACING = 32;
const BASE_R = 1.35;
const CURSOR_RADIUS = 190;
const SWEEP_PERIOD = 7800; // ms between laser passes
const SWEEP_WIDTH = 150;

type Ripple = { x: number; y: number; start: number };

export function PerforationField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let startedAt = performance.now();

    // Pointer lives in CSS pixels; -1 means "no pointer"
    const pointer = { x: -1, y: -1, strength: 0 };
    const ripples: Ripple[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = (now - startedAt) / 1000;
      ctx.clearRect(0, 0, width, height);

      // Laser sweep travels on a diagonal across the sheet
      const sweepT = ((now - startedAt) % SWEEP_PERIOD) / SWEEP_PERIOD;
      const sweepActive = sweepT < 0.55;
      const sweepPos = (sweepT / 0.55) * (width + height * 0.6 + SWEEP_WIDTH * 2);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * SPACING;
          const y = j * SPACING;

          // 1 — breathing wave
          const wave = reduced
            ? 0
            : Math.sin(x * 0.012 + y * 0.016 - t * 0.9) * 0.5 +
              Math.sin(x * 0.005 - y * 0.009 + t * 0.55) * 0.5;
          let r = BASE_R + wave * 0.32;
          let warmth = 0; // 0 = neutral grey, 1 = full brand orange
          let glow = 0;

          // 2 — cursor pool
          if (pointer.x >= 0) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const d = Math.hypot(dx, dy);
            if (d < CURSOR_RADIUS) {
              const f = (1 - d / CURSOR_RADIUS) ** 2 * pointer.strength;
              r += f * 2.1;
              warmth = Math.max(warmth, f);
              glow = Math.max(glow, f);
            }
          }

          // 3 — laser sweep
          if (sweepActive && !reduced) {
            const along = x + y * 0.6;
            const d = Math.abs(along - sweepPos);
            if (d < SWEEP_WIDTH) {
              const f = (1 - d / SWEEP_WIDTH) ** 2;
              r += f * 1.7;
              warmth = Math.max(warmth, f * 0.95);
              glow = Math.max(glow, f * 0.9);
            }
          }

          // 4 — punch ripples
          if (!reduced) {
            for (const rip of ripples) {
              const age = (now - rip.start) / 1100;
              if (age > 1) continue;
              const ringR = age * 420;
              const d = Math.abs(Math.hypot(x - rip.x, y - rip.y) - ringR);
              if (d < 46) {
                const f = (1 - d / 46) * (1 - age);
                r += f * 2.4;
                warmth = Math.max(warmth, f);
                glow = Math.max(glow, f);
              }
            }
          }

          if (r <= 0.15) continue;

          // Neutral #262626 → brand #ff6b35
          const cr = Math.round(38 + (255 - 38) * warmth);
          const cg = Math.round(38 + (107 - 38) * warmth);
          const cb = Math.round(38 + (53 - 38) * warmth);
          const alpha = Math.min(1, 0.85 + warmth * 0.15);

          if (glow > 0.12) {
            ctx.shadowColor = `rgba(255,107,53,${glow * 0.85})`;
            ctx.shadowBlur = glow * 14;
          } else {
            ctx.shadowBlur = 0;
          }

          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha})`;
          ctx.fill();
        }
      }
      ctx.shadowBlur = 0;

      // retire finished ripples
      for (let k = ripples.length - 1; k >= 0; k--) {
        if ((now - ripples[k].start) / 1100 > 1) ripples.splice(k, 1);
      }

      if (running) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running) return;
      running = true;
      startedAt = performance.now() - 2000; // skip the dead first frame
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();

    if (reduced) {
      draw(performance.now());
    } else {
      start();
    }

    // Pointer — tracked on the parent so the canvas itself stays inert
    const host = canvas.parentElement ?? canvas;
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.strength = 1;
    };
    const onLeave = () => {
      pointer.x = -1;
      pointer.y = -1;
      pointer.strength = 0;
    };
    const onDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        start: performance.now(),
      });
      if (ripples.length > 4) ripples.shift();
    };

    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown, { passive: true });

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return;
        if (entry.isIntersecting) start();
        else stop();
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
      host.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
