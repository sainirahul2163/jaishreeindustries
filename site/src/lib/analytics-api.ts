/**
 * Read-only client for Vercel's Web Analytics query API.
 *
 * Runs on the server only. The token must never reach the browser — it is
 * read from the environment inside a server component and the fetched values
 * are what get rendered, never the credential.
 *
 * Configuration (Vercel → Project → Settings → Environment Variables):
 *   VERCEL_ANALYTICS_TOKEN   a Vercel API token with read access
 *   VERCEL_ANALYTICS_PROJECT project id, e.g. prj_...
 *   VERCEL_ANALYTICS_TEAM    team id, e.g. team_...
 *   ANALYTICS_PASSWORD       the shared password for /analytics
 */

const BASE = "https://api.vercel.com";

export type AnalyticsConfig = {
  token: string;
  projectId: string;
  teamId: string;
};

export function readConfig(): AnalyticsConfig | null {
  const token = process.env.VERCEL_ANALYTICS_TOKEN;
  const projectId = process.env.VERCEL_ANALYTICS_PROJECT;
  const teamId = process.env.VERCEL_ANALYTICS_TEAM;
  if (!token || !projectId || !teamId) return null;
  return { token, projectId, teamId };
}

async function query<T>(
  cfg: AnalyticsConfig,
  path: string,
  params: Record<string, string | string[] | undefined>,
): Promise<T | null> {
  const url = new URL(`${BASE}${path}`);
  url.searchParams.set("projectId", cfg.projectId);
  url.searchParams.set("teamId", cfg.teamId);
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined) continue;
    if (Array.isArray(v)) v.forEach((item) => url.searchParams.append(k, item));
    else url.searchParams.set(k, v);
  }

  try {
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${cfg.token}` },
      // Analytics is a dashboard, not a page — a short cache keeps the
      // API quiet without the numbers feeling stale.
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export type Range = "7d" | "30d" | "90d";

export const RANGES: Record<Range, { label: string; days: number }> = {
  "7d": { label: "7 days", days: 7 },
  "30d": { label: "30 days", days: 30 },
  "90d": { label: "90 days", days: 90 },
};

export function rangeWindow(range: Range) {
  const until = new Date();
  const since = new Date(until.getTime() - RANGES[range].days * 86_400_000);
  return { since: since.toISOString(), until: until.toISOString() };
}

/** A single breakdown row, normalised from whatever shape the API returns. */
export type Row = { key: string; value: number };

/** The API has used several envelope shapes; accept the ones we have seen. */
function normalise(payload: unknown): Row[] {
  if (!payload) return [];
  const data =
    (payload as { data?: unknown[] }).data ??
    (payload as { rows?: unknown[] }).rows ??
    (Array.isArray(payload) ? payload : []);
  if (!Array.isArray(data)) return [];

  return data
    .map((d) => {
      const o = d as Record<string, unknown>;
      const key =
        (o.key as string) ??
        (o.name as string) ??
        (o.eventName as string) ??
        (o.requestPath as string) ??
        (o.route as string) ??
        (o.country as string) ??
        (o.deviceType as string) ??
        (o.referrerHostname as string) ??
        (o.browserName as string) ??
        "—";
      const raw =
        (o.total as number) ??
        (o.value as number) ??
        (o.count as number) ??
        (o.visits as number) ??
        0;
      return { key: String(key), value: Number(raw) || 0 };
    })
    .filter((r) => r.key !== "—" || r.value > 0)
    .sort((a, b) => b.value - a.value);
}

export async function pageviews(cfg: AnalyticsConfig, range: Range) {
  const { since, until } = rangeWindow(range);
  const res = await query<{ total?: number; count?: number }>(
    cfg,
    "/v1/query/web-analytics/visits/count",
    { since, until },
  );
  if (!res) return null;
  return res.total ?? res.count ?? 0;
}

export async function breakdown(
  cfg: AnalyticsConfig,
  range: Range,
  by: string,
  limit = 8,
) {
  const { since, until } = rangeWindow(range);
  const res = await query<unknown>(
    cfg,
    "/v1/query/web-analytics/events/aggregate",
    { since, until, by, limit: String(limit) },
  );
  return normalise(res);
}
