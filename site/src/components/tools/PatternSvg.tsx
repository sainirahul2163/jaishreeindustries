"use client";

import { useId } from "react";
import type { PatternInput } from "@/lib/perforation";

const PLATE: Record<string, string> = {
  Aluminium: "#9aa0a6",
  "Mild Steel": "#6b6f73",
  GI: "#a8adb2",
  Copper: "#b87333",
  Brass: "#c9a227",
  "Monel 400": "#9ba3a8",
  Titanium: "#8d9499",
  "SS 304": "#b8bdc2",
  "SS 316": "#b8bdc2",
};

/** One hole, drawn at the tile origin. */
function Hole({ p, cx, cy }: { p: PatternInput; cx: number; cy: number }) {
  const hole = "var(--background)";
  switch (p.shape) {
    case "round":
      return <circle cx={cx} cy={cy} r={p.size / 2} fill={hole} />;
    case "square":
      return (
        <rect
          x={cx - p.size / 2}
          y={cy - p.size / 2}
          width={p.size}
          height={p.size}
          fill={hole}
        />
      );
    case "hex": {
      // Across-flats = size, so circumradius = size / √3
      const r = p.size / Math.sqrt(3);
      const pts = Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 180) * (60 * i - 30);
        return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
      }).join(" ");
      return <polygon points={pts} fill={hole} />;
    }
    case "slot":
      return (
        <rect
          x={cx - p.slotLength / 2}
          y={cy - p.size / 2}
          width={p.slotLength}
          height={p.size}
          rx={p.size / 2}
          fill={hole}
        />
      );
  }
}

/** Tile geometry matching lib/perforation cellArea(). */
function tile(p: PatternInput) {
  switch (p.arrangement) {
    case "stagger60":
      return p.shape === "slot"
        ? { w: p.slotLength + p.pitch, h: p.pitch * 2 }
        : { w: p.pitch, h: p.pitch * Math.sqrt(3) };
    case "stagger45":
      return { w: p.pitch * 2, h: p.pitch * 2 };
    case "straight":
      return { w: p.pitch, h: p.pitchY };
  }
}

function holePositions(p: PatternInput, t: { w: number; h: number }) {
  if (p.arrangement === "straight") {
    return [
      [0, 0],
      [t.w, 0],
      [0, t.h],
      [t.w, t.h],
    ];
  }
  // Both staggered forms: corners plus centre.
  return [
    [0, 0],
    [t.w, 0],
    [0, t.h],
    [t.w, t.h],
    [t.w / 2, t.h / 2],
  ];
}

export function PatternSvg({
  pattern,
  /** mm shown across the viewport — smaller means more zoomed in */
  span,
  className = "",
  showDimensions = true,
}: {
  pattern: PatternInput;
  span: number;
  className?: string;
  showDimensions?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const patternId = `pf-${uid}`;
  const t = tile(pattern);
  const positions = holePositions(pattern, t);
  const plate = PLATE[pattern.material] ?? "#b8bdc2";
  const dimY = t.h / 2;

  return (
    <svg
      viewBox={`0 0 ${span} ${span}`}
      className={className}
      role="img"
      aria-label={`Perforation preview: ${pattern.size} mm ${pattern.shape} holes on ${pattern.pitch} mm pitch`}
    >
      <defs>
        <pattern
          id={patternId}
          width={t.w}
          height={t.h}
          patternUnits="userSpaceOnUse"
        >
          {positions.map(([cx, cy], i) => (
            <Hole key={i} p={pattern} cx={cx} cy={cy} />
          ))}
        </pattern>
      </defs>

      <rect width={span} height={span} fill={plate} />
      <rect width={span} height={span} fill={`url(#${patternId})`} />

      {showDimensions && span / pattern.pitch < 14 && (
        <g stroke="var(--spec)" strokeWidth={span / 400} fill="none">
          <line x1={0} y1={dimY} x2={t.w} y2={dimY} />
          <line x1={0} y1={dimY - span / 60} x2={0} y2={dimY + span / 60} />
          <line x1={t.w} y1={dimY - span / 60} x2={t.w} y2={dimY + span / 60} />
          <text
            x={t.w / 2}
            y={dimY - span / 45}
            fill="var(--spec)"
            stroke="none"
            fontSize={span / 28}
            textAnchor="middle"
            fontFamily="var(--font-geist-mono), monospace"
          >
            {pattern.pitch}
          </text>
        </g>
      )}
    </svg>
  );
}
