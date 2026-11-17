"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ToolSkeleton, useIsClient } from "./useIsClient";
import {
  computeDemister,
  demisterFromQuery,
  demisterToQuery,
  FOULING_LABELS,
  ORIENTATION_LABELS,
  SERVICE_LABELS,
  type DemisterInput,
  type Fouling,
  type Orientation,
  type Service,
} from "@/lib/demister";
import { credentials, site, whatsappUrl } from "@/lib/site";
import { track } from "@/lib/track";
import { ButtonLink, WhatsAppIcon } from "@/components/ui";
import {
  ChoiceGroup,
  NumberField,
  SelectField,
  VerdictPanel,
} from "./controls";
import { PrintSheet, type PrintGroup } from "./PrintSheet";

function fmt(n: number, dp = 2) {
  return n.toLocaleString("en-IN", {
    minimumFractionDigits: dp,
    maximumFractionDigits: dp,
  });
}

/** Horizontal gauge showing how close the design sits to flooding. */
function LoadingGauge({ loading }: { loading: number }) {
  const pct = Math.min(loading, 1.3) / 1.3;
  const colour =
    loading > 1 ? "var(--fail)" : loading > 0.85 ? "var(--warn)" : "var(--ok)";

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-xs uppercase tracking-wider text-muted">
          Velocity vs maximum
        </span>
        <span className="tnum text-sm" style={{ color: colour }}>
          {(loading * 100).toFixed(0)}%
        </span>
      </div>
      <div
        className="relative mt-2.5 h-2 overflow-hidden rounded-full bg-surface-3"
        role="meter"
        aria-valuenow={Math.round(loading * 100)}
        aria-valuemin={0}
        aria-valuemax={130}
        aria-label="Gas velocity as a percentage of maximum"
      >
        <div
          className="h-full rounded-full transition-[width] duration-200"
          style={{ width: `${pct * 100}%`, background: colour }}
        />
        {/* 85% design limit and 100% flooding markers */}
        <span
          className="absolute top-0 h-full w-px bg-[var(--warn)]/60"
          style={{ left: `${(0.85 / 1.3) * 100}%` }}
        />
        <span
          className="absolute top-0 h-full w-px bg-[var(--fail)]/70"
          style={{ left: `${(1 / 1.3) * 100}%` }}
        />
      </div>
      <div className="tnum mt-1.5 flex justify-between text-[11px] text-muted">
        <span>0%</span>
        <span>85% design limit</span>
        <span>100% flood</span>
      </div>
    </div>
  );
}

/** Renders only in the browser, so it can read the URL directly. */
function Selector() {
  const [input, setInput] = useState<DemisterInput>(() =>
    demisterFromQuery(new URLSearchParams(window.location.search)),
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.history.replaceState(null, "", `?${demisterToQuery(input)}`);
  }, [input]);

  const set = useCallback(
    <K extends keyof DemisterInput>(key: K, value: DemisterInput[K]) =>
      setInput((d) => ({ ...d, [key]: value })),
    [],
  );

  const r = useMemo(() => computeDemister(input), [input]);

  const verdict = r.flooding ? "fail" : r.marginal ? "warn" : "ok";

  const datasheet = [
    `*Demister pad sizing*`,
    `${site.name}, Bhayandar`,
    ``,
    `Vessel        Ø ${input.vesselDia} mm`,
    `Service       ${SERVICE_LABELS[input.service]}, ${FOULING_LABELS[input.fouling].toLowerCase()}`,
    `Orientation   ${ORIENTATION_LABELS[input.orientation]}`,
    `Gas velocity  ${input.gasVelocity} m/s`,
    `Densities     liquid ${input.liquidDensity} / gas ${input.gasDensity} kg/m³`,
    `------------------------------`,
    `K factor          ${fmt(r.k, 3)} m/s`,
    `V_max (S–B)       ${fmt(r.vMax)} m/s`,
    `Loading           ${(r.loading * 100).toFixed(0)}% of maximum`,
    `Pad               ${r.pad.thickness} mm, ${r.pad.density} kg/m³`,
    `Wire              ${r.pad.wire} mm ${r.material.material}`,
    `Efficiency        ${r.efficiency}`,
    `Pressure drop     ~${fmt(r.pressureDrop)} mbar`,
    `Pad area          ${fmt(r.padArea)} m², ${r.segments} segment${r.segments > 1 ? "s" : ""}`,
    `------------------------------`,
    ...r.notes.map((n) => `- ${n.message}`),
    ``,
    `Indicative sizing for preliminary engineering only.`,
  ].join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        `${datasheet}\n\n${window.location.href}`,
      );
      track("spec_copied", { tool: "demister-selector", verdict });
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const printDatasheet = () => {
    track("spec_printed", { tool: "demister-selector", verdict });
    window.print();
  };

  /* Built from the input rather than read off window.location, so the printed
     link carries the canonical domain instead of the visitor's host. */
  const shareUrl = `${site.url}/tools/demister-selector?${demisterToQuery(input)}`;

  const printGroups: PrintGroup[] = [
    {
      heading: "Duty",
      rows: [
        { label: "Service", value: SERVICE_LABELS[input.service] },
        { label: "Pad orientation", value: ORIENTATION_LABELS[input.orientation] },
        { label: "Fouling tendency", value: FOULING_LABELS[input.fouling] },
        { label: "Target droplet", value: `${input.targetDroplet} µm` },
      ],
    },
    {
      heading: "Vessel & flow",
      rows: [
        { label: "Vessel diameter", value: `Ø ${input.vesselDia} mm` },
        { label: "Manhole diameter", value: `Ø ${input.manholeDia} mm` },
        { label: "Gas velocity", value: `${input.gasVelocity} m/s` },
        { label: "Liquid density", value: `${input.liquidDensity} kg/m³` },
        { label: "Gas density", value: `${input.gasDensity} kg/m³` },
      ],
    },
    {
      heading: "Souders–Brown",
      rows: [
        { label: "K factor", value: `${fmt(r.k, 3)} m/s` },
        { label: "V max", value: `${fmt(r.vMax)} m/s` },
        {
          label: "Loading",
          value: `${(r.loading * 100).toFixed(0)} % of maximum`,
        },
        { label: "Pressure drop", value: `~${fmt(r.pressureDrop)} mbar` },
      ],
    },
    {
      heading: "Pad selection",
      rows: [
        { label: "Thickness", value: `${r.pad.thickness} mm` },
        { label: "Density", value: `${r.pad.density} kg/m³` },
        { label: "Wire diameter", value: `${r.pad.wire} mm` },
        { label: "Material", value: r.material.material },
        { label: "Efficiency", value: r.efficiency },
        {
          label: "Pad area",
          value: `${fmt(r.padArea)} m², ${r.segments} segment${r.segments > 1 ? "s" : ""}`,
        },
      ],
    },
  ];

  return (
    <div className="tool-scope grid gap-6 lg:grid-cols-12 print:block">
      {/* Inputs */}
      <div className="lg:col-span-5 xl:col-span-4 print:hidden">
        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="space-y-5">
            <SelectField<Service>
              label="Service"
              value={input.service}
              onChange={(v) => set("service", v)}
              options={(Object.keys(SERVICE_LABELS) as Service[]).map((s) => ({
                value: s,
                label: SERVICE_LABELS[s],
              }))}
            />

            <ChoiceGroup<Orientation>
              label="Pad orientation"
              value={input.orientation}
              onChange={(v) => set("orientation", v)}
              options={(
                Object.keys(ORIENTATION_LABELS) as Orientation[]
              ).map((o) => ({ value: o, label: ORIENTATION_LABELS[o] }))}
            />

            <ChoiceGroup<Fouling>
              label="Fouling tendency"
              value={input.fouling}
              onChange={(v) => set("fouling", v)}
              options={(Object.keys(FOULING_LABELS) as Fouling[]).map((f) => ({
                value: f,
                label: FOULING_LABELS[f],
              }))}
            />
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 border-t border-border pt-6">
            <NumberField
              label="Vessel Ø"
              unit="mm"
              value={input.vesselDia}
              onChange={(v) => set("vesselDia", v)}
              step={50}
            />
            <NumberField
              label="Gas velocity"
              unit="m/s"
              value={input.gasVelocity}
              onChange={(v) => set("gasVelocity", v)}
              step={0.05}
            />
            <NumberField
              label="Liquid density"
              unit="kg/m³"
              value={input.liquidDensity}
              onChange={(v) => set("liquidDensity", v)}
              step={10}
            />
            <NumberField
              label="Gas density"
              unit="kg/m³"
              value={input.gasDensity}
              onChange={(v) => set("gasDensity", v)}
              step={0.1}
            />
            <NumberField
              label="Target droplet"
              unit="µm"
              value={input.targetDroplet}
              onChange={(v) => set("targetDroplet", v)}
              step={1}
            />
            <NumberField
              label="Manhole Ø"
              unit="mm"
              value={input.manholeDia}
              onChange={(v) => set("manholeDia", v)}
              step={50}
              hint="Sets pad segmentation"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-7 xl:col-span-8 print:hidden">
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          {/* Souders–Brown */}
          <div className="border-b border-border p-6">
            <p className="text-xs uppercase tracking-wider text-muted">
              Souders–Brown
            </p>
            <p className="tnum mt-3 text-sm text-secondary">
              V<sub>max</sub> = {fmt(r.k, 3)} × √(({input.liquidDensity} −{" "}
              {input.gasDensity}) / {input.gasDensity}) ={" "}
              <span className="text-spec">{fmt(r.vMax)} m/s</span>
            </p>
            <div className="mt-6">
              <LoadingGauge loading={r.loading} />
            </div>
          </div>

          {/* Recommendation */}
          <div className="grid grid-cols-2 gap-5 border-b border-border p-6 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { v: `${r.pad.thickness}`, u: "mm", l: "Pad thickness" },
              { v: `${r.pad.density}`, u: "kg/m³", l: "Density" },
              { v: `${r.pad.wire}`, u: "mm", l: "Wire Ø" },
              { v: fmt(r.padArea), u: "m²", l: "Pad area" },
              { v: `${r.segments}`, u: "", l: "Segments" },
            ].map((s) => (
              <div key={s.l}>
                <div className="tnum text-lg font-medium text-spec md:text-xl">
                  {s.v}
                  {s.u && (
                    <span className="ml-0.5 text-xs text-spec-dim">{s.u}</span>
                  )}
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-wider text-muted">
                  {s.l}
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-5 border-b border-border p-6 sm:grid-cols-3">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted">
                Material
              </p>
              <p className="tnum mt-1.5 text-base text-spec">
                {r.material.material}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted">
                Efficiency
              </p>
              <p className="tnum mt-1.5 text-base text-spec">{r.efficiency}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted">
                Pressure drop
              </p>
              <p className="tnum mt-1.5 text-base text-spec">
                ~{fmt(r.pressureDrop)} mbar
              </p>
            </div>
          </div>

          <div className="p-6">
            <p className="mb-5 text-xs leading-relaxed text-secondary">
              <span className="text-white">Why this material.</span>{" "}
              {r.material.reason}
            </p>

            <VerdictPanel
              verdict={verdict}
              checks={r.notes}
              labels={{
                ok: "Within design limits",
                warn: "Workable, but little margin",
                fail: "Pad will flood as specified",
              }}
            >
              {r.suggestedDia && (
                <div className="mt-4 border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => set("vesselDia", r.suggestedDia!)}
                    className="rounded-md border border-brand bg-brand/10 px-3 py-1.5 text-xs text-white transition-colors hover:bg-brand/20"
                  >
                    Resize vessel to Ø{r.suggestedDia} mm
                  </button>
                </div>
              )}
            </VerdictPanel>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:flex-nowrap">
              <ButtonLink
                href={whatsappUrl(datasheet)}
                external
                className="flex-1 !py-2.5 sm:basis-[calc(50%-0.3125rem)] lg:basis-0"
                onClick={() =>
                  track("sizing_sent", {
                    service: input.service,
                    material: r.material.material,
                    flooding: r.flooding,
                  })
                }
              >
                <WhatsAppIcon className="h-4 w-4" />
                Send this sizing
              </ButtonLink>
              <button
                type="button"
                onClick={printDatasheet}
                className="flex-1 rounded-md border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-brand sm:basis-[calc(50%-0.3125rem)] lg:basis-0"
              >
                Print / save PDF
              </button>
              <button
                type="button"
                onClick={copy}
                className="flex-1 rounded-md border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-brand sm:basis-[calc(50%-0.3125rem)] lg:basis-0"
              >
                {copied ? "Copied ✓" : "Copy datasheet"}
              </button>
              {/* Carries the computed spec to the enquiry form, so a
                  visitor who has just designed a pattern does not retype it.
                  The hash keeps /quote static — it never reaches the server. */}
              <ButtonLink
                href={`/quote#spec=${encodeURIComponent(
                  datasheet,
                )}&from=${encodeURIComponent("Demister selector")}`}
                variant="secondary"
                className="flex-1 !py-2.5 sm:basis-[calc(50%-0.3125rem)] lg:basis-0"
              >
                Request a quote
              </ButtonLink>
            </div>

            <p className="mt-6 rounded-lg border border-border bg-background px-5 py-4 text-xs leading-relaxed text-muted">
              <span className="text-secondary">Indicative sizing</span> for
              preliminary engineering. K factors are empirical and pressure drop
              is an estimate, not a vendor curve. Final selection should be
              confirmed against process data sheets — send us your conditions
              and we will review them.
              <br />
              <span className="tnum mt-2 block">
                {credentials.iso} · GST {credentials.gst}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* ---------------- Printable datasheet ---------------- */}
      <PrintSheet
        title="Demister pad sizing"
        groups={printGroups}
        verdictTone={verdict}
        verdictLabel={
          verdict === "ok"
            ? "Within design limits"
            : verdict === "warn"
              ? "Workable — little margin"
              : "Pad will flood as specified"
        }
        checks={[
          ...r.notes.map((n) => n.message),
          `Material: ${r.material.reason}`,
          ...(r.suggestedDia
            ? [
                `A vessel of Ø${r.suggestedDia} mm would bring loading back under the design limit.`,
              ]
            : []),
        ]}
        shareUrl={shareUrl}
        note="Indicative sizing for preliminary engineering. The K factors are empirical and the pressure drop is an estimate rather than a vendor curve, so final selection should be confirmed against process data sheets. Send this sheet with your conditions and we will review the selection."
      />
    </div>
  );
}

export function DemisterSelector() {
  return useIsClient() ? <Selector /> : <ToolSkeleton />;
}
