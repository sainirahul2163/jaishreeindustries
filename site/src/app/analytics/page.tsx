import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { GateForm } from "./GateForm";
import { isUnlocked, lock } from "./gate";
import {
  breakdown,
  pageviews,
  RANGES,
  readConfig,
  type Range,
  type Row,
} from "@/lib/analytics-api";
import { Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Analytics",
  // Business figures — keep it out of search results entirely.
  robots: { index: false, follow: false, nocache: true },
};

/* Live figures, so this route must not be prerendered. Under Cache
   Components the segment-level `dynamic` export is rejected; awaiting
   connection() opts out of prerendering, and `instant = false` allows the
   route to block on it rather than requiring a Suspense shell. */
export const instant = false;

const CONVERSIONS: Record<string, string> = {
  quote_whatsapp: "Quote opened on WhatsApp",
  quote_form_sent: "Enquiry form sent",
  spec_sent: "Pattern spec sent",
  sizing_sent: "Demister sizing sent (retired)",
  spec_copied: "Spec copied",
  spec_printed: "Spec sheet printed",
  fix_applied: "Correction accepted",
};

function Stat({
  value,
  label,
  note,
}: {
  value: string | number;
  label: string;
  note?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <p className="tnum text-3xl font-medium text-spec md:text-4xl">{value}</p>
      <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-muted">
        {label}
      </p>
      {note && <p className="mt-2 text-xs text-secondary">{note}</p>}
    </div>
  );
}

/** Horizontal bars — proportion is easier to read than a column of numbers. */
function BarList({
  title,
  rows,
  empty = "No data yet",
  rename,
}: {
  title: string;
  rows: Row[];
  empty?: string;
  rename?: Record<string, string>;
}) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <h2 className="text-xs uppercase tracking-[0.16em] text-muted">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-5 text-sm text-muted">{empty}</p>
      ) : (
        <ul className="mt-5 space-y-3">
          {rows.map((r) => (
            <li key={r.key}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="truncate text-sm text-white">
                  {rename?.[r.key] ?? r.key}
                </span>
                <span className="tnum shrink-0 text-sm text-spec">
                  {r.value.toLocaleString("en-IN")}
                </span>
              </div>
              <div
                className="mt-1.5 h-1 overflow-hidden rounded-full bg-surface-3"
                role="presentation"
              >
                <div
                  className="h-full rounded-full bg-brand/70"
                  style={{ width: `${(r.value / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SetupNotice() {
  const items = [
    ["VERCEL_ANALYTICS_TOKEN", "A Vercel API token with read access"],
    ["VERCEL_ANALYTICS_PROJECT", "The project id — prj_…"],
    ["VERCEL_ANALYTICS_TEAM", "The team id — team_…"],
    ["ANALYTICS_PASSWORD", "The password for this page"],
  ];
  return (
    <div className="mx-auto max-w-2xl">
      <p className="eyebrow mb-4">Setup</p>
      <h1 className="text-2xl font-semibold tracking-tight text-white">
        Analytics is not connected yet
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-secondary">
        The dashboard is built and deployed; it just needs credentials. Add
        these four variables in Vercel under{" "}
        <span className="text-white">
          Project → Settings → Environment Variables
        </span>
        , then redeploy.
      </p>
      <dl className="mt-7 divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-border bg-surface">
        {items.map(([k, v]) => (
          <div key={k} className="px-5 py-4">
            <dt className="tnum text-sm text-spec">{k}</dt>
            <dd className="mt-1 text-xs text-secondary">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-xs leading-relaxed text-muted">
        Add the token yourself rather than sending it to anyone — it grants
        access to the Vercel account. Create one at Vercel → Account Settings →
        Tokens, scoped to this team.
      </p>
      <p className="mt-6 text-sm text-secondary">
        Web Analytics must also be switched on for the project: Vercel →
        Project → Analytics → Enable.
      </p>
    </div>
  );
}

export default async function AnalyticsPage({
  searchParams,
}: PageProps<"/analytics">) {
  // Stop prerendering here: everything below depends on live data and on
  // a cookie, neither of which exists at build time.
  await connection();

  const sp = await searchParams;
  const cfg = readConfig();
  const unlocked = await isUnlocked();

  if (!cfg || !process.env.ANALYTICS_PASSWORD) {
    return (
      <Section reveal={false}>
        <SetupNotice />
      </Section>
    );
  }

  if (!unlocked) {
    return (
      <Section reveal={false}>
        <GateForm error={sp?.e === "1"} />
      </Section>
    );
  }

  const range = (
    typeof sp?.range === "string" && sp.range in RANGES ? sp.range : "30d"
  ) as Range;

  const [views, events, pages, referrers, countries, devices] =
    await Promise.all([
      pageviews(cfg, range),
      breakdown(cfg, range, "eventName", 10),
      breakdown(cfg, range, "route", 8),
      breakdown(cfg, range, "referrerHostname", 6),
      breakdown(cfg, range, "country", 6),
      breakdown(cfg, range, "deviceType", 4),
    ]);

  const eventTotal = (name: string) =>
    events.find((e) => e.key === name)?.value ?? 0;

  const enquiries = eventTotal("quote_whatsapp") + eventTotal("quote_form_sent");
  const specs = eventTotal("spec_sent") + eventTotal("sizing_sent");
  const conversion =
    views && views > 0 ? ((enquiries / views) * 100).toFixed(1) : "—";

  return (
    <Section reveal={false}>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow mb-3">Analytics</p>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            How the site is doing
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-secondary">
            Live from Vercel Web Analytics. Cookieless — no visitor is tracked
            across sites, and no personal data appears here.
          </p>
        </div>
        <nav className="flex gap-2" aria-label="Date range">
          {(Object.keys(RANGES) as Range[]).map((r) => (
            <Link
              key={r}
              href={`/analytics?range=${r}`}
              aria-current={range === r ? "page" : undefined}
              className={`rounded-full border px-4 py-2 text-xs transition-colors ${
                range === r
                  ? "border-brand bg-brand/10 text-white"
                  : "border-border-strong text-secondary hover:text-white"
              }`}
            >
              {RANGES[r].label}
            </Link>
          ))}
        </nav>
      </div>

      {views === null && (
        <p className="mt-8 rounded-xl border border-warn/30 bg-warn/5 px-5 py-4 text-sm text-secondary">
          Could not reach the Vercel Analytics API. Check that Web Analytics is
          enabled for the project and that the token is still valid.
        </p>
      )}

      {/* Headline — the four numbers worth looking at */}
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Stat value={views?.toLocaleString("en-IN") ?? "—"} label="Page views" />
        <Stat
          value={enquiries.toLocaleString("en-IN")}
          label="Enquiries started"
          note="WhatsApp + form"
        />
        <Stat
          value={specs.toLocaleString("en-IN")}
          label="Specs sent from tools"
          note="Already engineered"
        />
        <Stat
          value={conversion === "—" ? "—" : `${conversion}%`}
          label="Enquiry rate"
          note="Enquiries ÷ page views"
        />
      </div>

      {/* Conversions first — this is what the site is a bet on */}
      <div className="mt-6">
        <BarList
          title="What people did"
          rows={events.filter((e) => e.key in CONVERSIONS)}
          rename={CONVERSIONS}
          empty="No events recorded yet. They appear once visitors use the tools or send an enquiry."
        />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <BarList title="Most-read pages" rows={pages} />
        <BarList
          title="Where visitors came from"
          rows={referrers}
          empty="Mostly direct visits so far"
        />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <BarList title="Countries" rows={countries} />
        <BarList title="Devices" rows={devices} />
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-border pt-6">
        <p className="text-xs text-muted">
          Figures refresh every few minutes. For the full dashboard, including
          Speed Insights, open the project on Vercel.
        </p>
        <form action={lock} className="ml-auto">
          <button
            type="submit"
            className="text-xs text-secondary underline-offset-4 transition-colors hover:text-brand hover:underline"
          >
            Lock this page
          </button>
        </form>
      </div>
    </Section>
  );
}
