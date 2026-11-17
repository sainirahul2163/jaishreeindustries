"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ToolSkeleton, useIsClient } from "./useIsClient";
import {
  ALLOWED_ARRANGEMENTS,
  ARRANGEMENT_LABELS,
  computePattern,
  LIMITS,
  MATERIALS,
  patternFromQuery,
  patternToQuery,
  PRESETS,
  SHAPE_LABELS,
  suggestFix,
  type Arrangement,
  type Material,
  type PatternInput,
  type Shape,
} from "@/lib/perforation";
import { credentials, site, whatsappUrl } from "@/lib/site";
import { track } from "@/lib/track";
import { ButtonLink, WhatsAppIcon } from "@/components/ui";
import {
  ChoiceGroup,
  NumberField,
  SelectField,
  SliderField,
  VerdictPanel,
} from "./controls";
import { PatternSvg } from "./PatternSvg";
import { PrintSheet, type PrintGroup } from "./PrintSheet";

const MM_PER_INCH = 25.4;
const KG_PER_LB = 0.45359237;

type Units = "metric" | "imperial";

function fmt(n: number, dp = 1) {
  return n.toLocaleString("en-IN", {
    minimumFractionDigits: dp,
    maximumFractionDigits: dp,
  });
}

function readUnits(): Units {
  try {
    const saved = localStorage.getItem("jsi-units");
    return saved === "imperial" ? "imperial" : "metric";
  } catch {
    return "metric"; // private mode or blocked storage
  }
}

/** Renders only in the browser, so it can read the URL and localStorage directly. */
function Designer() {
  const [pattern, setPattern] = useState<PatternInput>(() =>
    patternFromQuery(new URLSearchParams(window.location.search)),
  );
  const [units, setUnits] = useState<Units>(readUnits);
  const [zoom, setZoom] = useState(1);
  const [copied, setCopied] = useState(false);

  // Keep the URL shareable without adding history entries.
  useEffect(() => {
    const q = patternToQuery(pattern);
    window.history.replaceState(null, "", `?${q}`);
  }, [pattern]);

  const set = useCallback(
    <K extends keyof PatternInput>(key: K, value: PatternInput[K]) => {
      setPattern((p) => {
        const next = { ...p, [key]: value };
        // Keep arrangement valid when the shape changes.
        if (key === "shape") {
          const allowed = ALLOWED_ARRANGEMENTS[value as Shape];
          if (!allowed.includes(next.arrangement)) next.arrangement = allowed[0];
        }
        return next;
      });
    },
    [],
  );

  const r = useMemo(() => computePattern(pattern), [pattern]);
  const fix = useMemo(() => suggestFix(pattern), [pattern]);

  const changeUnits = (u: Units) => {
    setUnits(u);
    try {
      localStorage.setItem("jsi-units", u);
    } catch {
      /* ignore */
    }
  };

  const isSlot = pattern.shape === "slot";
  const isStraight = pattern.arrangement === "straight";

  // Viewport spans about 14 pitches at zoom 1.
  const span = (pattern.pitch * 14) / zoom;

  const sizeLabel =
    pattern.shape === "round"
      ? "Hole Ø"
      : pattern.shape === "square"
        ? "Hole side"
        : pattern.shape === "hex"
          ? "Across flats"
          : "Slot width";

  const specLine = [
    `${pattern.size} mm ${SHAPE_LABELS[pattern.shape].toLowerCase()}`,
    isSlot ? `× ${pattern.slotLength} mm long` : "",
    `, ${ARRANGEMENT_LABELS[pattern.arrangement].toLowerCase()}`,
    isStraight
      ? `, pitch ${pattern.pitch} × ${pattern.pitchY} mm`
      : `, ${pattern.pitch} mm pitch`,
  ].join("");

  const specSheet = [
    `*Perforation specification*`,
    `${site.name}, Bhayandar`,
    ``,
    `Pattern    ${specLine}`,
    `Material   ${pattern.material}, ${pattern.thickness} mm`,
    `Sheet      ${pattern.sheetWidth} × ${pattern.sheetLength} mm, ${pattern.margin} mm margins`,
    `------------------------------`,
    `Open area       ${fmt(r.openArea)} %`,
    `Ligament        ${fmt(r.ligament)} mm`,
    `Holes           ${r.holes.toLocaleString("en-IN")}`,
    `Gross weight    ${fmt(r.gross)} kg`,
    `Net weight      ${fmt(r.net)} kg`,
    `Per m²          ${fmt(r.perM2)} kg/m²`,
    `------------------------------`,
    r.verdict === "ok"
      ? `Manufacturable as specified`
      : r.verdict === "warn"
        ? `Manufacturable with caution`
        : `NOT manufacturable as specified`,
    ...r.checks.map((c) => `- ${c.message}`),
  ].join("\n");

  const copySpec = async () => {
    try {
      await navigator.clipboard.writeText(
        `${specSheet}\n\n${window.location.href}`,
      );
      track("spec_copied", { tool: "pattern-designer", verdict: r.verdict });
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const printSpec = () => {
    track("spec_printed", { tool: "pattern-designer", verdict: r.verdict });
    window.print();
  };

  const weight = (kg: number) =>
    units === "metric" ? `${fmt(kg)} kg` : `${fmt(kg / KG_PER_LB)} lb`;
  const len = (mm: number, dp = 1) =>
    units === "metric"
      ? `${fmt(mm, dp)} mm`
      : `${fmt(mm / MM_PER_INCH, 2)} in`;

  /* Built from the pattern rather than read off window.location, so the
     printed link carries the canonical domain instead of whatever host the
     visitor happens to be on. */
  const shareUrl = `${site.url}/tools/pattern-designer?${patternToQuery(pattern)}`;

  /* The printed sheet always states millimetres and kilograms regardless of
     the on-screen unit toggle — it is a manufacturing document, and the
     plant works in metric. */
  const printGroups: PrintGroup[] = [
    {
      heading: "Pattern",
      rows: [
        { label: "Hole shape", value: SHAPE_LABELS[pattern.shape] },
        { label: "Arrangement", value: ARRANGEMENT_LABELS[pattern.arrangement] },
        { label: sizeLabel, value: `${pattern.size} mm` },
        ...(isSlot
          ? [{ label: "Slot length", value: `${pattern.slotLength} mm` }]
          : []),
        {
          label: isStraight ? "Pitch X × Y" : "Pitch",
          value: isStraight
            ? `${pattern.pitch} × ${pattern.pitchY} mm`
            : `${pattern.pitch} mm`,
        },
        { label: "Material", value: pattern.material },
        { label: "Thickness", value: `${pattern.thickness} mm` },
      ],
    },
    {
      heading: "Sheet",
      rows: [
        {
          label: "Size",
          value: `${pattern.sheetWidth} × ${pattern.sheetLength} mm`,
        },
        { label: "Unperforated margin", value: `${pattern.margin} mm` },
        {
          label: "Perforated zone",
          value: `${r.zone.width} × ${r.zone.length} mm`,
        },
      ],
    },
    {
      heading: "Computed",
      rows: [
        { label: "Open area", value: `${fmt(r.openArea)} %` },
        { label: "Ligament", value: `${fmt(r.ligament)} mm` },
        { label: "Hole count", value: r.holes.toLocaleString("en-IN") },
        { label: "Weight per m²", value: `${fmt(r.perM2)} kg/m²` },
      ],
    },
    {
      heading: "Weight",
      rows: [
        { label: "Gross (solid sheet)", value: `${fmt(r.gross)} kg` },
        { label: "Metal removed", value: `${fmt(r.removed)} kg` },
        { label: "Net (perforated)", value: `${fmt(r.net)} kg` },
      ],
    },
  ];

  return (
    <div className="tool-scope grid gap-6 lg:grid-cols-12 print:block">
      {/* ---------------- Inputs ---------------- */}
      <div className="lg:col-span-5 xl:col-span-4 print:hidden">
        <div className="rounded-xl border border-border bg-surface p-6">
          {/* Presets */}
          <div>
            <span className="text-xs uppercase tracking-wider text-muted">
              Start from
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPattern(p.pattern)}
                  title={p.note}
                  className="tap rounded-md border border-border-strong px-3 text-[11px] text-secondary transition-colors hover:border-brand hover:text-white"
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 space-y-5 border-t border-border pt-6">
            <ChoiceGroup<Shape>
              label="Hole shape"
              value={pattern.shape}
              onChange={(v) => set("shape", v)}
              columns={2}
              options={(Object.keys(SHAPE_LABELS) as Shape[]).map((s) => ({
                value: s,
                label: SHAPE_LABELS[s],
              }))}
            />

            <ChoiceGroup<Arrangement>
              label="Arrangement"
              value={pattern.arrangement}
              onChange={(v) => set("arrangement", v)}
              options={ALLOWED_ARRANGEMENTS[pattern.shape].map((a) => ({
                value: a,
                label: ARRANGEMENT_LABELS[a],
              }))}
            />

            <SliderField
              label={sizeLabel}
              value={pattern.size}
              onChange={(v) => set("size", v)}
              min={0.5}
              max={40}
              step={0.5}
              unit="mm"
            />

            {isSlot && (
              <SliderField
                label="Slot length"
                value={pattern.slotLength}
                onChange={(v) => set("slotLength", v)}
                min={2}
                max={100}
                step={1}
                unit="mm"
                decimals={0}
              />
            )}

            <SliderField
              label={isStraight ? "Pitch X" : "Pitch"}
              value={pattern.pitch}
              onChange={(v) => set("pitch", v)}
              min={1}
              max={60}
              step={0.5}
              unit="mm"
            />

            {isStraight && (
              <SliderField
                label="Pitch Y"
                value={pattern.pitchY}
                onChange={(v) => set("pitchY", v)}
                min={1}
                max={60}
                step={0.5}
                unit="mm"
              />
            )}

            <SliderField
              label="Thickness"
              value={pattern.thickness}
              onChange={(v) => set("thickness", v)}
              min={0.3}
              max={16}
              step={0.1}
              unit="mm"
            />

            <SelectField<Material>
              label="Material"
              value={pattern.material}
              onChange={(v) => set("material", v)}
              options={MATERIALS.map((m) => ({ value: m, label: m }))}
            />
          </div>

          <div className="mt-7 space-y-5 border-t border-border pt-6">
            <span className="text-xs uppercase tracking-wider text-muted">
              Sheet
            </span>
            <div className="grid grid-cols-2 gap-4">
              <NumberField
                label="Width"
                unit="mm"
                value={pattern.sheetWidth}
                onChange={(v) => set("sheetWidth", v)}
                step={10}
                max={LIMITS.maxSheetWidth}
              />
              <NumberField
                label="Length"
                unit="mm"
                value={pattern.sheetLength}
                onChange={(v) => set("sheetLength", v)}
                step={10}
                max={LIMITS.maxSheetLength}
              />
            </div>
            <NumberField
              label="Unperforated margin"
              unit="mm"
              value={pattern.margin}
              onChange={(v) => set("margin", v)}
              step={5}
              hint="Border left solid around the perforated zone"
            />
          </div>
        </div>
      </div>

      {/* ---------------- Preview + results ---------------- */}
      <div className="lg:col-span-7 xl:col-span-8 print:hidden">
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          {/* Preview */}
          <div className="relative border-b border-border bg-background p-5">
            <PatternSvg
              pattern={pattern}
              span={span}
              className="block aspect-[16/10] w-full rounded"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-[11px] uppercase tracking-wider text-muted">
                  Zoom
                </span>
                {[0.5, 1, 2, 4].map((z) => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => setZoom(z)}
                    aria-pressed={zoom === z}
                    className={`tap tnum rounded border px-3 text-[11px] transition-colors ${
                      zoom === z
                        ? "border-brand bg-brand/10 text-white"
                        : "border-border-strong text-secondary hover:text-white"
                    }`}
                  >
                    {z}×
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] uppercase tracking-wider text-muted">
                  Units
                </span>
                {(["metric", "imperial"] as Units[]).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => changeUnits(u)}
                    aria-pressed={units === u}
                    className={`tap rounded border px-3 text-[11px] capitalize transition-colors ${
                      units === u
                        ? "border-brand bg-brand/10 text-white"
                        : "border-border-strong text-secondary hover:text-white"
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Computed values */}
          <div className="grid grid-cols-2 gap-5 border-b border-border p-6 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { v: `${fmt(r.openArea)}%`, l: "Open area" },
              { v: len(r.ligament), l: "Ligament" },
              { v: r.holes.toLocaleString("en-IN"), l: "Holes" },
              { v: weight(r.gross), l: "Gross" },
              { v: weight(r.net), l: "Net" },
              {
                v:
                  units === "metric"
                    ? `${fmt(r.perM2)}`
                    : `${fmt(r.perM2 / KG_PER_LB / 10.7639, 2)}`,
                l: units === "metric" ? "kg/m²" : "lb/ft²",
              },
            ].map((s) => (
              <div key={s.l}>
                <div className="tnum text-lg font-medium text-spec md:text-xl">
                  {s.v}
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-wider text-muted">
                  {s.l}
                </div>
              </div>
            ))}
          </div>

          {/* Verdict */}
          <div className="p-6">
            <VerdictPanel
              verdict={r.verdict}
              checks={r.checks}
              labels={{
                ok: "Manufacturable as specified",
                warn: "Manufacturable — with caution",
                fail: "Not manufacturable as specified",
              }}
            >
              {fix && (
                <div className="mt-4 border-t border-border pt-4">
                  <p className="text-xs text-secondary">
                    Nearest pattern we can make:{" "}
                    <span className="tnum text-spec">
                      {fix.size} mm hole, {fix.pitch} mm pitch,{" "}
                      {fix.thickness} mm
                    </span>{" "}
                    —{" "}
                    <span className="tnum text-spec">
                      {fmt(computePattern(fix).openArea)}% open
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      track("fix_applied", { from: r.verdict });
                      setPattern(fix);
                    }}
                    className="mt-3 rounded-md border border-brand bg-brand/10 px-3 py-1.5 text-xs text-white transition-colors hover:bg-brand/20"
                  >
                    Apply this correction
                  </button>
                </div>
              )}
            </VerdictPanel>

            {/* Actions — four on a desktop row, 2×2 on a tablet, stacked on a phone */}
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:flex-nowrap">
              <ButtonLink
                href={whatsappUrl(specSheet)}
                external
                className="flex-1 !py-2.5 sm:basis-[calc(50%-0.3125rem)] lg:basis-0"
                onClick={() =>
                  track("spec_sent", {
                    shape: pattern.shape,
                    material: pattern.material,
                    thickness: pattern.thickness,
                    openArea: Math.round(r.openArea),
                    verdict: r.verdict,
                  })
                }
              >
                <WhatsAppIcon className="h-4 w-4" />
                Send this spec
              </ButtonLink>
              <button
                type="button"
                onClick={printSpec}
                className="flex-1 rounded-md border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-brand sm:basis-[calc(50%-0.3125rem)] lg:basis-0"
              >
                Print / save PDF
              </button>
              <button
                type="button"
                onClick={copySpec}
                className="flex-1 rounded-md border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-brand sm:basis-[calc(50%-0.3125rem)] lg:basis-0"
              >
                {copied ? "Copied ✓" : "Copy spec & link"}
              </button>
              {/* Carries the computed spec to the enquiry form, so a
                  visitor who has just designed a pattern does not retype it.
                  The hash keeps /quote static — it never reaches the server. */}
              <ButtonLink
                href={`/quote#spec=${encodeURIComponent(
                  specSheet,
                )}&from=${encodeURIComponent("Pattern designer")}`}
                variant="secondary"
                className="flex-1 !py-2.5 sm:basis-[calc(50%-0.3125rem)] lg:basis-0"
              >
                Request a quote
              </ButtonLink>
            </div>

            {/* Spec sheet — also the accessible text form of the preview */}
            <details className="mt-6 rounded-lg border border-border bg-background">
              <summary className="cursor-pointer px-5 py-3.5 text-xs uppercase tracking-wider text-muted">
                Specification sheet
              </summary>
              <div className="border-t border-border px-5 py-4">
                <dl className="tnum grid gap-2 text-xs">
                  {[
                    ["Pattern", specLine],
                    ["Material", `${pattern.material}, ${pattern.thickness} mm`],
                    [
                      "Sheet",
                      `${pattern.sheetWidth} × ${pattern.sheetLength} mm, ${pattern.margin} mm margins`,
                    ],
                    [
                      "Perforated zone",
                      `${r.zone.width} × ${r.zone.length} mm`,
                    ],
                    ["Open area", `${fmt(r.openArea)} %`],
                    ["Ligament", `${fmt(r.ligament)} mm`],
                    ["Hole count", r.holes.toLocaleString("en-IN")],
                    ["Gross weight", weight(r.gross)],
                    ["Metal removed", weight(r.removed)],
                    ["Net weight", weight(r.net)],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="text-muted">{k}</dt>
                      <dd className="text-right text-spec">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 border-t border-border pt-3 text-[11px] leading-relaxed text-muted">
                  {credentials.iso} · GST {credentials.gst} · IEC{" "}
                  {credentials.iec}
                </p>
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* ---------------- Printable sheet ---------------- */}
      <PrintSheet
        title="Perforation specification"
        groups={printGroups}
        preview={
          <PatternSvg
            pattern={pattern}
            span={pattern.pitch * 9}
            showDimensions
            className="block aspect-square w-full"
          />
        }
        previewCaption={`Drawn at true proportion — ${specLine.replace(/^, /, "")}`}
        verdictTone={r.verdict}
        verdictLabel={
          r.verdict === "ok"
            ? "Manufacturable as specified"
            : r.verdict === "warn"
              ? "Manufacturable — with caution"
              : "Not manufacturable as specified"
        }
        checks={r.checks.map((c) => c.message)}
        shareUrl={shareUrl}
        note="Figures are computed from the geometry above: gross weight from sheet size, thickness and material density, less the metal removed inside the perforated zone. Use them for planning and freight. A firm price depends on material rate, finish and quantity — send this sheet with your enquiry and we will quote against it."
      />
    </div>
  );
}

export function PatternDesigner() {
  return useIsClient() ? <Designer /> : <ToolSkeleton />;
}
