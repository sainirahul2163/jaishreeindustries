"use client";

import { useId, useMemo, useState } from "react";
import {
  computePattern,
  DEFAULT_PATTERN,
  type Material,
} from "@/lib/perforation";
import { whatsappUrl } from "@/lib/site";
import { ButtonLink, WhatsAppIcon } from "./ui";

const MATERIALS: Material[] = ["SS 304", "SS 316", "Mild Steel", "Aluminium"];

function Slider({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-xs uppercase tracking-wider text-muted">
          {label}
        </label>
        <span className="tnum text-sm text-white">
          {value.toFixed(step < 1 ? 1 : 0)}
          <span className="ml-0.5 text-muted">{unit}</span>
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2.5 h-1 w-full cursor-pointer appearance-none rounded-full bg-surface-3 accent-[var(--brand)]"
      />
    </div>
  );
}

export function PatternTeaser() {
  const [dia, setDia] = useState(5);
  const [pitch, setPitch] = useState(8);
  const [thickness, setThickness] = useState(2);
  const [material, setMaterial] = useState<Material>("SS 304");

  const result = useMemo(
    () =>
      computePattern({
        ...DEFAULT_PATTERN,
        shape: "round",
        arrangement: "stagger60",
        size: dia,
        pitch,
        thickness,
        material,
      }),
    [dia, pitch, thickness, material],
  );

  const spec = `Ø${dia.toFixed(1)}mm round, 60° staggered, ${pitch.toFixed(1)}mm pitch · ${material} ${thickness.toFixed(1)}mm · ${result.openArea.toFixed(1)}% open area`;

  const verdictStyles = {
    ok: { dot: "bg-ok", text: "text-ok", label: "Manufacturable as specified" },
    warn: {
      dot: "bg-warn",
      text: "text-warn",
      label: "Manufacturable — with caution",
    },
    fail: { dot: "bg-fail", text: "text-fail", label: "Not as specified" },
  }[result.verdict];

  // Scale the preview so holes stay legible across the pitch range
  // while still reading as a sheet rather than a coarse grid.
  const px = 4.5;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="grid lg:grid-cols-2">
        {/* ---------- Live pattern ---------- */}
        <div className="relative flex min-h-[320px] items-center justify-center border-b border-border bg-background p-8 lg:border-b-0 lg:border-r">
          <svg
            className="h-full w-full"
            viewBox="0 0 280 280"
            role="img"
            aria-label={`Perforation preview: ${spec}`}
          >
            <defs>
              <pattern
                id="perf-teaser"
                width={pitch * px}
                height={pitch * px * Math.sqrt(3)}
                patternUnits="userSpaceOnUse"
              >
                {/* 60° staggered cell: corners + centre */}
                {[
                  [0, 0],
                  [pitch * px, 0],
                  [0, pitch * px * Math.sqrt(3)],
                  [pitch * px, pitch * px * Math.sqrt(3)],
                  [(pitch * px) / 2, (pitch * px * Math.sqrt(3)) / 2],
                ].map(([cx, cy], i) => (
                  <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r={(dia * px) / 2}
                    fill="var(--background)"
                  />
                ))}
              </pattern>
            </defs>

            <rect
              width="280"
              height="280"
              rx="4"
              fill={
                material === "Aluminium"
                  ? "#9aa0a6"
                  : material === "Mild Steel"
                    ? "#6b6f73"
                    : "#b8bdc2"
              }
            />
            <rect width="280" height="280" rx="4" fill="url(#perf-teaser)" />
            <rect
              width="280"
              height="280"
              rx="4"
              fill="none"
              stroke="var(--border-strong)"
            />
          </svg>

          <span className="tnum absolute bottom-3 right-4 text-[10px] uppercase tracking-wider text-muted">
            60° staggered
          </span>
        </div>

        {/* ---------- Controls + readout ---------- */}
        <div className="p-7 md:p-8">
          <div className="space-y-5">
            <Slider
              label="Hole Ø"
              value={dia}
              min={1}
              max={20}
              step={0.5}
              unit="mm"
              onChange={setDia}
            />
            <Slider
              label="Pitch"
              value={pitch}
              min={2}
              max={30}
              step={0.5}
              unit="mm"
              onChange={setPitch}
            />
            <Slider
              label="Thickness"
              value={thickness}
              min={0.5}
              max={14}
              step={0.5}
              unit="mm"
              onChange={setThickness}
            />

            <div>
              <span className="text-xs uppercase tracking-wider text-muted">
                Material
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {MATERIALS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMaterial(m)}
                    aria-pressed={material === m}
                    className={`rounded-md border px-3 py-1.5 text-xs transition-colors ${
                      material === m
                        ? "border-brand bg-brand/10 text-white"
                        : "border-border-strong text-secondary hover:border-muted hover:text-white"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Computed output — teal, always */}
          <div className="mt-7 grid grid-cols-3 gap-4 border-t border-border pt-6">
            <div>
              <div className="tnum text-2xl font-medium text-spec">
                {result.openArea.toFixed(1)}
                <span className="text-sm text-spec-dim">%</span>
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-wider text-muted">
                Open area
              </div>
            </div>
            <div>
              <div className="tnum text-2xl font-medium text-spec">
                {result.ligament.toFixed(1)}
                <span className="text-sm text-spec-dim">mm</span>
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-wider text-muted">
                Ligament
              </div>
            </div>
            <div>
              <div className="tnum text-2xl font-medium text-spec">
                {result.perM2.toFixed(1)}
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-wider text-muted">
                kg/m²
              </div>
            </div>
          </div>

          {/* Verdict — the differentiator */}
          <div
            className="mt-6 rounded-lg border border-border bg-surface-2 p-4"
            aria-live="polite"
          >
            <div className="flex items-center gap-2.5">
              <span className={`h-2 w-2 shrink-0 rounded-full ${verdictStyles.dot}`} />
              <span className={`text-sm font-medium ${verdictStyles.text}`}>
                {verdictStyles.label}
              </span>
            </div>
            {result.checks.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {result.checks.map((c, i) => (
                  <li key={i} className="text-xs leading-relaxed text-secondary">
                    {c.message}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <ButtonLink
              href={whatsappUrl(`Hello Jai Shree Industries, I'd like a quote for: ${spec}`)}
              external
              className="flex-1 !py-2.5"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Send this spec
            </ButtonLink>
            <ButtonLink
              href="/quote"
              variant="secondary"
              className="flex-1 !py-2.5"
            >
              Request a quote
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
