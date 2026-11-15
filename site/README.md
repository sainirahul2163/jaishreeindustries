# Jai Shree Industries — website

Mumbai / Bhayandar unit of Jai Shree Group.
Live at **[www.jaishreeind.com](https://www.jaishreeind.com)**.

Planning documents live in [`../docs/`](../docs/README.md); what the client
still has to do is in [`../docs/06-HANDOVER.md`](../docs/06-HANDOVER.md).

## Running

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
pnpm lint
pnpm verify   # numerical checks against the brochure formulas
pnpm icons    # regenerate app/icon.svg + favicon.ico from lib/brand.ts
```

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript strict · Tailwind v4 · Geist / Geist Mono.
All routes prerender as static.

## Structure

```
src/
  app/
    layout.tsx              Root layout, metadata, Organization/LocalBusiness schema
    page.tsx                Home
    contact/                Three Mumbai units
    quote/                  RFQ form + actions.ts (the one server action)
    products/               Index + four line pages
    applications/           Index + six sector pages
    resources/              Index + five reference articles
    mumbai/                 Index + eight locality pages
    tools/                  Tools index
      pattern-designer/     Full pattern designer
      demister-selector/    Souders–Brown pad sizing
    sitemap.ts, robots.ts   Generated at build
    about/                  1985 story, timeline, group relationship
    capabilities/           Limits, processes, full pattern library
    materials/              Alloy reference and finishes
    certifications/         ISO / GST / IEC explained, QC checks
    {privacy,terms}/        Stubs
  components/
    Header.tsx              Credential strip + sticky nav + mobile menu
    Footer.tsx              Footer + floating WhatsApp
    Logo.tsx                Wordmark + the flame
    BrandMark.tsx           The flame mark, bare or on its rounded tile
    PatternTeaser.tsx       Live pattern designer (client)
    QuoteForm.tsx           RFQ → server action, then WhatsApp (client)
    HolePatterns.tsx        The 10 brochure patterns drawn as SVG (server)
    ResourceBlocks.tsx      Renders article blocks — tables, formulas, callouts
    tools/
      PatternDesigner.tsx   Full designer (client)
      DemisterSelector.tsx  Pad sizing (client)
      PatternSvg.tsx        Tiled pattern renderer with dimension lines
      controls.tsx          Sliders, number fields, choice groups, verdict panel
      useIsClient.tsx       Browser-only render gate + skeleton
    SpecTable.tsx           Label / value / note spec rows
    Faqs.tsx                FAQ list + FAQPage schema
    ui.tsx                  Button, Section, SectionHeading, Spec, icons
  lib/
    site.ts                 Company facts — single source of truth
    products.ts             Per-line copy, specs, applications, FAQs
    materials.ts            Alloy reference — densities, corrosion, finishes
    perforation.ts          Open-area, weight and manufacturability maths
    demister.ts             Souders–Brown sizing and pad selection
    applications.ts         Six sectors — what each specifies and why
    resources.ts            Five reference articles as structured blocks
    localities.ts           Eight Mumbai localities
scripts/
  verify.ts                 Numerical checks — `pnpm verify`
  make-icons.ts             Renders app/icon.svg + favicon.ico — `pnpm icons`
public/
  llms.txt                  Product/resource index for AI search surfaces
  google…html               Google Search Console verification — DO NOT DELETE;
                            removing it un-verifies the property
```

## Two conventions worth keeping

**Orange is action; `text-spec` is a computed figure.** `--brand` (`#e8521a`)
marks brand and interaction. `text-spec` marks values the site calculated or
published specs — open area, ligament, weight, capability limits. Use the
`<Spec>` component and the `.tnum` class for these.

What `--spec` *looks* like depends on where it sits, and that is deliberate.
On ordinary pages it resolves to white: the figures there are copy, and
nothing is being distinguished from anything. Inside the two engineering tools
the `.tool-scope` class restores the teal (`#4ab8a8`), because there the
distinction is doing real work — it separates a number the site worked out
from one the engineer typed. `--ok` follows the same rule, for the same
reason: three states to read at a glance inside a tool, a lone green badge on
a page.

So the token carries the *meaning* everywhere and only its appearance changes
with context. Mark up a computed value with `text-spec` wherever it appears
and it will be right; do not hardcode either colour.

**`lib/site.ts` is the only place company facts live.** Addresses, GST, IEC,
phone numbers and product lines are all there. Nothing is hardcoded in a page.

## Verified against source

`pnpm verify` checks the maths numerically and fails the run on any mismatch:

- every open-area formula against the brochure's printed constants (90.69, 78.54, 100, 0.215)
- a sanity case — hexagons at pitch = across-flats must tile to exactly 100%
- the worked example: Ø5 mm round on 8 mm 60° pitch, SS 304, 2 mm, 1250 × 2500 mm
  → 35.4% open, 3.0 mm ligament, 53,704 holes, 49.56 kg gross, 32.84 kg net, 10.24 kg/m²
- Souders–Brown K factors, V_max, pad area, segmentation, and that the
  suggested larger vessel actually brings loading back under 85%

Open area is computed as hole area ÷ cell area rather than as a table of
special cases. That single model reproduces all five printed formulas and
extends cleanly to shapes the brochure does not tabulate.

## Why the tools render client-only

Both read initial state from the URL (and the designer from `localStorage`),
which cannot be done during a server render without a hydration mismatch.
`useIsClient()` uses `useSyncExternalStore` to gate on the browser, so state
is initialised lazily from `window` with no `setState` inside an effect. The
page's own content — heading, copy, FAQs, schema — is still server-rendered,
so nothing SEO-relevant depends on JavaScript.

## Local SEO: one page per locality, not per permutation

`/mumbai/<locality>` covers eight areas — Bhayandar, Vasai-Virar,
Palghar-Boisar, Thane, Navi Mumbai, Taloja, Masjid Bunder and Andheri. These
are **not** locality × product permutations. Forty thin pages saying the same
thing with the place name swapped is a liability; eight that say something true
about each area is an asset. Every entry carries a real industrial character,
a real distance from the plant, and the product mix that area genuinely orders
— Taloja gets 316L process internals, Andheri gets facade panels.

Add a locality only when you can write all three honestly.

## Still to do

The code side is complete — the full remaining list, with reasoning and the
order to work through it, is in
[`../docs/06-HANDOVER.md`](../docs/06-HANDOVER.md).

- **/projects — deliberately not built.** Case studies need real photographs
  and client permission. An empty or invented case-study page is worse than
  none, so this is blocked on client content rather than on code.
- **Drawing upload** on the RFQ form would need a serverless endpoint and blob
  storage. The form hands off to WhatsApp and email, both of which carry
  attachments natively, so this buys little for the backend it would add — and
  it is the only item that would end the site's "no server, no secrets"
  posture. Worth revisiting only if enquiry volume justifies it.
- **Confirm with the client**: the `minLigamentFactor` of 0.7 in
  `lib/perforation.ts` (industry default, not yet checked against their
  tooling), and the founder/plant-year conflict in the history copy.
- **Have a process engineer review** the demister K factors and the pressure
  drop estimate, which is scaled from a nominal figure rather than a vendor curve.
- **Real photography** — the site uses generated SVG patterns as placeholders
  for the facade and factory imagery.
- **Certificate scans** — the certifications page states these are available on
  request; publishing the ISO scan would be stronger.

## The printable spec sheet

Both tools render a `PrintSheet` (`components/tools/PrintSheet.tsx`) — a
letterheaded A4 document carrying the drawing, the inputs, the computed
figures, the verdict and a link that reopens the exact configuration. It is
`display: none` on screen and `display: block` in print.

There is no PDF library. Every browser prints to PDF, so a print stylesheet
does the job at zero bytes of JavaScript and the output keeps real selectable
text instead of a rasterised canvas. The sheet styles itself explicitly in
black-on-white rather than inheriting the dark tokens, because browsers drop
background colours when printing and the page would otherwise come out white
on white. Everything else is removed from the flow with `print:hidden`, so the
document starts at the top of page 1 and the page count is the sheet's own
height.

To change what the sheet shows, edit the `printGroups` array in the tool — the
component itself is generic over label/value rows.

## The enquiry form is the one piece of server code

Everything else on this site is a static file. `app/quote/actions.ts` is a
single server action that emails an enquiry to the plant through Resend's REST
API, and it exists because the form used to hand off to `mailto:` — which opens
the visitor's mail client, looks unfinished, and loses the lead outright on a
phone with no mail account set up.

It stores nothing. The message is composed, posted and forgotten; the only copy
is the one in the plant's inbox. No SDK either — the call is one `fetch`, and a
dependency sitting in a lead-capture path is one worth not having.

`/quote` itself still prerenders as a static page; only the POST reaches a
function.

**It degrades rather than breaks.** With no `RESEND_API_KEY` in the
environment the action returns `unconfigured` and the form falls back to the
old mail-client handoff, with a visible notice. A failed send keeps the form
filled, shows the reason, and leaves the WhatsApp button in place. A lead
should never be lost to a misconfiguration.

Spam is handled without a captcha: an off-screen honeypot field, and a
timestamp stamped onto the form after mount that rejects anything submitted
within two seconds. Both report success to the bot rather than an error, since
telling it that it failed only invites a retry.

Environment variables are listed in
[`../docs/06-HANDOVER.md`](../docs/06-HANDOVER.md) §5b.

## The mark

The logo is the Jai Shree Group flame. `lib/brand.ts` holds the two path
strings, copied verbatim from the group's own artwork, and everything that
draws the mark reads from there — the header, the printed letterhead, the
Apple touch icon and the OG card. `pnpm icons` renders the same paths into the
two files that cannot import anything, `app/icon.svg` and `app/favicon.ico`,
so none of them can drift.

Three things are worth knowing before touching it:

**The box is measured, not inherited.** The group's artwork centres the flame
with a wrapper transform at x = 306.35, but the paths actually centre at
305.61. `MARK.box` is the real bounding box, obtained by flattening the curves,
and it is used directly as the `viewBox` — so the mark is exactly centred and
there are no nested transforms to reason about.

**The orange is the site token, not the artwork's.** The group fills the flame
with `#E84512`; this uses `--brand` (`#e8521a`). On the header the mark sits a
few pixels from the word INDUSTRIES set in `--brand`, and two near-identical
oranges side by side read as a mistake rather than a choice.

**Small icons get an optically larger mark.** The flame is thin line-art, and
at 16 px its sweep falls under one pixel and turns to mush at the group's own
66% proportion. `make-icons.ts` scales it to 90% at 16 px, 78% at 32 and 70% at
48. The alternative is drawing a simplified 16 px mark, which would mean
inventing a second logo.

The `.ico` is rasterised in `make-icons.ts` rather than by a library, because
nothing in the tree can rasterise SVG — sharp ships with Next but pnpm's layout
does not expose it, and a dependency to draw a favicon is a poor trade. The
artwork uses only `M`, `C` and `Z`, so flattening the cubics and scan-filling
with 4×4 supersampling is a page of code and needs nothing.

## Hole patterns

`components/HolePatterns.tsx` draws all ten standard patterns from the group
brochure (p.5) as tiled SVG rather than photographs — round 60°/45°, straight
round, square staggered and straight, hexagonal, ornamental, side- and
end-staggered slots, straight rectangular. They scale cleanly, theme with the
page, and ship no JavaScript. `<HolePatternGallery only={[...]} />` filters to
the patterns relevant to a given product line.

## /analytics — client-facing dashboard

A private dashboard at `/analytics` reading Vercel Web Analytics server-side,
so the client can see traffic and conversions without a Vercel account.

It needs four environment variables (Vercel → Project → Settings →
Environment Variables). Until they exist the page shows its own setup notice
rather than erroring:

| Variable | What it is |
|---|---|
| `VERCEL_ANALYTICS_TOKEN` | Vercel API token with read access to the team |
| `VERCEL_ANALYTICS_PROJECT` | `prj_NATS224WhxMnxdCzi4eI6VgKJY2X` |
| `VERCEL_ANALYTICS_TEAM` | `team_ZWdMIqDaphvHUJzdxPpVlZy3` |
| `ANALYTICS_PASSWORD` | Shared password for the page |

**Add the token yourself in the Vercel dashboard.** It grants access to the
account, so it should not be pasted into a chat, a commit, or a file.

Web Analytics must also be enabled: Vercel → Project → Analytics → Enable.

**Security notes.** The route is `noindex, nofollow`, excluded from
`sitemap.ts`, and gated by a password held only in the environment — the
cookie stores a SHA-256 derivation, never the password, and is compared with
`timingSafeEqual`. The API token is read inside a server component and never
serialised to the client; this is verified by grepping the rendered HTML.

This is the one dynamic route on an otherwise fully static site. Under Cache
Components, `export const dynamic = "force-dynamic"` is rejected — the
supported equivalent is `await connection()` plus `export const instant = false`.
