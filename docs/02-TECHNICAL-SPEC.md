# Jai Shree Industries — Technical Specification

_v1 · 30 Oct 2026 · Target domain: **jaishreeindustries.co**_

---

## 1. Stack

Matches the group site so both are maintainable by the same person.

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Next.js 15, App Router** | Same as jaishreegroup.com. Static export where possible. |
| Language | TypeScript, strict | The tools do real maths — types prevent unit errors. |
| Styling | Tailwind v4, CSS variables | Token parity with the group site. |
| Fonts | Geist + Geist Mono (`next/font`, self-hosted) | Family consistency. Mono carries all numeric output. |
| Hosting | Vercel | Same account, preview deploys per branch. |
| Forms | Vercel serverless → Resend (email) + WhatsApp deep link | No backend to maintain. |
| Images | `next/image`, AVIF/WebP, Supabase storage | Reuse the group's existing bucket. |
| Analytics | Vercel Analytics + GA4 | Tool-usage events matter more than pageviews. |
| Maps | Static map image + "Directions" deep link | Avoids an embedded-map LCP hit. |

**No CMS at launch.** Content lives in typed TS data files — faster, safer, no monthly cost. Revisit only if the client wants to edit copy themselves.

---

## 2. Design tokens

Inherits the group palette, with one deliberate addition.

```css
:root {
  /* Inherited — family consistency */
  --background:   #0a0a0a;
  --surface:      #111111;
  --surface-2:    #1a1a1a;
  --border:       #2a2a2a;
  --brand:        #e8521a;   /* Jai Shree orange */
  --brand-hover:  #ff6b35;
  --foreground:   #ffffff;
  --text-secondary: #a0a0a0;
  --text-muted:   #8a8a8a;   /* lightened from group's #666 for WCAG AA */

  /* Mumbai-only — the engineering accent.
     Used exclusively for computed/technical output:
     tool readouts, dimension lines, spec tables, pass states. */
  --spec:         #4ab8a8;
  --spec-dim:     #2d7a70;

  /* Validation states for the manufacturability check */
  --ok:           #4ab8a8;
  --warn:         #e8a51a;
  --fail:         #e8521a;
}
```

**Rule:** orange is for *brand and action*; teal is for *computed truth*. A number the user typed is white; a number the site calculated is teal. This single rule makes the tools feel instrumented rather than decorative, and visually separates the Mumbai site from Pune without breaking the family.

Dark is the default and only theme — it matches the group site and suits the metal photography.

### Type scale
Display 72/64/48 · H1 40 · H2 32 · H3 24 · Body 16/18 · Caption 14 · Mono 13–15 for all numeric and spec output.

### Motion
Restrained: 150–250 ms ease-out. Pattern previews redraw instantly (no transition on SVG geometry — it reads as lag). Respect `prefers-reduced-motion`.

---

## 3. Sitemap

```
/                                   Home
/about                              1985, the family, the three bays
/products/
  ├ facade-architectural            Facade, jali, ceiling mesh, panels
  ├ filtration-media                Demister pads, screens, baskets
  ├ specialty-alloys                Monel, SS316, copper, brass, fine perforation
  └ custom-to-drawing               Embossed, de-stoners, huller, herringbone
/tools/
  ├ pattern-designer                ★ Flagship 1
  └ demister-selector               ★ Flagship 2
/applications/
  ├ architecture-facades
  ├ petrochemical
  ├ pharmaceutical
  ├ food-processing
  ├ water-treatment
  └ marine-export
/materials                          Alloy reference: grades, densities, corrosion, finishes
/capabilities                       Machines, limits, tolerances, QC, lead times
/projects                           Completed work with photos
/certifications                     ISO, GST, IEC, material test certs
/about/group                        Relationship to Jai Shree Group + other units
/contact                            Bhayander, Masjid Bunder, Palghar
/quote                              RFQ with drawing upload
/resources/
  ├ open-area-formulas
  ├ perforation-spec-guide
  ├ demister-pad-sizing-guide
  ├ choosing-ss304-vs-ss316
  └ facade-perforation-daylight
/mumbai/<locality>-<product>        Programmatic local SEO (see §6)
/privacy  /terms
```

~26 editorial pages + programmatic local pages.

---

## 4. Page anatomy — Home

1. **Hero** — full-bleed facade photograph, pattern overlay animating open-area on scroll. H1: *Architectural metal and filtration media, built to your drawing.* Dual CTA: **Design a pattern** / **WhatsApp us**.
2. **Trust strip** — Since 1985 · ISO 9001:2015 · IEC 0304084174 · Bhayander, Mumbai.
3. **Four product lines** — large cards, real photography, each with its signature spec.
4. **Pattern Designer teaser** — live miniature, functional, not an image. Drag a slider, watch open area change. Strongest conversion element on the page.
5. **Capability table** — the limits, stated plainly. Max punch 12 mm · hole ≥ thickness · 2200 × 4000 mm · laser 14 mm.
6. **Applications** — six sectors, photographed.
7. **The 1985 story** — short, with the three-bay detail.
8. **Demister selector teaser**.
9. **RFQ block** — WhatsApp-first.

---

## 5. SEO & structured data

**Schema.org per page type:**
- Global: `Organization` + `LocalBusiness` (Bhayander, with `geo`, `openingHours`, `sameAs` → IndiaMART, group site)
- Products: `Product` + `Offer` (price on application)
- Resources: `Article` + `FAQPage`
- Tools: `WebApplication` + `HowTo`
- Breadcrumbs sitewide

**Targets (primary):** perforated aluminium facade Mumbai · demister pad manufacturer Mumbai · expanded metal jali Mumbai · perforated sheet manufacturer Bhayander · SS 316 perforated sheet Mumbai · ceiling mesh manufacturer Mumbai

**Must do:**
- `rel=canonical` on every page; no near-duplicate content with jaishreegroup.com.
- The group site's `/mumbai/*` pages should 301 or canonicalise here once this launches — otherwise the two sites compete.
- Claim/repair the Google Business Profile for Bhayander; `sameAs` the IndiaMART storefront.
- Point the dormant **jaishreefiltration.com** (client still owns it; renewed Sep 2026) at this site with a 301. It's printed in the brochure and carries 17 years of age.
- `sitemap.xml` + `robots.txt` generated at build.

---

## 6. Programmatic local pages

`/mumbai/<locality>-<product>` — **only where the content is genuinely distinct.** Spun copy is a liability, not an asset.

Localities: Bhayander · Mira Road · Vasai · Virar · Palghar · Thane · Navi Mumbai · Masjid Bunder · Andheri · Taloja
Products: perforated-sheet · expanded-metal-jali · aluminium-facade · demister-pad

Each page must carry at least two of: a real nearby project, locality-specific delivery/lead time, a sector concentration that is actually true of that area. **Cap at ~20 pages that earn their place** rather than 40 that don't.

---

## 7. Performance budget

Mumbai B2B buyers are on mobile 4G.

| Metric | Budget |
|---|---|
| LCP | < 2.0 s on 4G |
| INP | < 150 ms |
| CLS | < 0.05 |
| JS (initial, home) | < 120 KB gzipped |
| Lighthouse | ≥ 95 across all four |

Tools are code-split and loaded on route. Hero images AVIF with explicit dimensions. Fonts self-hosted, `display: swap`, preloaded. No third-party embeds above the fold.

---

## 8. Accessibility

WCAG 2.1 AA. All tool controls keyboard-operable and labelled. Every SVG pattern output carries a text description of the same spec — critical, since the tools are visual by nature and must remain usable by screen reader.

**Measured contrast against `#0a0a0a`:**

| Token | Ratio | Verdict |
|---|---|---|
| `--foreground` `#ffffff` | 19.80:1 | ✓ |
| `--spec` `#4ab8a8` | 8.21:1 | ✓ |
| `--text-secondary` `#a0a0a0` | 7.57:1 | ✓ |
| `--warn` `#e8a51a` | 9.27:1 | ✓ |
| `--brand` `#e8521a` | 5.33:1 | ✓ |
| `--text-muted` `#8a8a8a` | 5.73:1 | ✓ (5.04:1 on `--surface-2`) |

The group site's `--text-muted: #666666` measures only **3.45:1** here and fails AA for the small caption text it carries, so this site lightens it to `#8a8a8a`. That is the one deliberate departure from the inherited palette.

Brand orange is always paired with a text label wherever it signals state — never colour alone.

---

## 9. Build phases

| Phase | Scope |
|---|---|
| **1 — Foundation** | Repo, tokens, layout, nav, footer, home, contact, RFQ, WhatsApp. Deployable. |
| **2 — Product lines** | Four product pages, capabilities, materials, certifications. |
| **3 — Flagship tools** | Pattern Designer + manufacturability check; demister selector. See `03-TOOLS-SPEC.md`. |
| **4 — Depth** | Applications, projects, resources, programmatic local pages. |
| **5 — Launch** | Schema, sitemap, redirects (incl. jaishreefiltration.com), GBP, analytics, Lighthouse pass. |

Phase 1 is deployable on its own — the client sees something real early.
