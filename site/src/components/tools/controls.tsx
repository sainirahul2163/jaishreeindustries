"use client";

import { useId } from "react";

export const fieldCls =
  "w-full rounded-md border border-border-strong bg-background px-3 py-2 text-sm text-white focus:border-brand focus:outline-none";
export const labelCls = "block text-xs uppercase tracking-wider text-muted";

export function NumberField({
  label,
  value,
  onChange,
  unit,
  min = 0,
  max,
  step = 0.1,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  hint?: string;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
        {unit && <span className="ml-1 normal-case text-muted">({unit})</span>}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        className={`${fieldCls} tnum mt-2`}
        value={Number.isFinite(value) ? value : ""}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const v = Number(e.target.value);
          if (Number.isFinite(v)) onChange(v);
        }}
      />
      {hint && <p className="mt-1.5 text-[11px] text-muted">{hint}</p>}
    </div>
  );
}

export function SliderField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  unit,
  decimals = 1,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  unit: string;
  decimals?: number;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className={labelCls}>
          {label}
        </label>
        <span className="tnum text-sm text-white">
          {value.toFixed(decimals)}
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

export function ChoiceGroup<T extends string>({
  label,
  value,
  options,
  onChange,
  columns,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  columns?: number;
}) {
  return (
    <div>
      <span className={labelCls}>{label}</span>
      <div
        className={
          columns
            ? `mt-2.5 grid gap-2`
            : "mt-2.5 flex flex-wrap gap-2"
        }
        style={columns ? { gridTemplateColumns: `repeat(${columns}, minmax(0,1fr))` } : undefined}
        role="group"
        aria-label={label}
      >
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            aria-pressed={value === o.value}
            className={`rounded-md border px-3 py-1.5 text-xs transition-colors ${
              value === o.value
                ? "border-brand bg-brand/10 text-white"
                : "border-border-strong text-secondary hover:border-muted hover:text-white"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <select
        id={id}
        className={`${fieldCls} mt-2`}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Verdict badge shared by both tools. */
export function VerdictPanel({
  verdict,
  checks,
  labels,
  children,
}: {
  verdict: "ok" | "warn" | "fail";
  checks: { level: "ok" | "warn" | "fail"; message: string }[];
  labels: Record<"ok" | "warn" | "fail", string>;
  children?: React.ReactNode;
}) {
  const style = {
    ok: { dot: "bg-ok", text: "text-ok", ring: "border-ok/30" },
    warn: { dot: "bg-warn", text: "text-warn", ring: "border-warn/30" },
    fail: { dot: "bg-fail", text: "text-fail", ring: "border-fail/30" },
  }[verdict];

  return (
    <div
      className={`rounded-lg border ${style.ring} bg-surface-2 p-5`}
      aria-live="polite"
    >
      <div className="flex items-center gap-2.5">
        <span className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`} />
        <span className={`text-sm font-medium ${style.text}`}>
          {labels[verdict]}
        </span>
      </div>
      {checks.length > 0 && (
        <ul className="mt-3.5 space-y-2">
          {checks.map((c, i) => (
            <li key={i} className="flex gap-2.5 text-xs leading-relaxed">
              <span
                className={
                  c.level === "fail"
                    ? "text-fail"
                    : c.level === "warn"
                      ? "text-warn"
                      : "text-ok"
                }
                aria-hidden="true"
              >
                {c.level === "fail" ? "✕" : c.level === "warn" ? "!" : "✓"}
              </span>
              <span className="text-secondary">{c.message}</span>
            </li>
          ))}
        </ul>
      )}
      {children}
    </div>
  );
}
