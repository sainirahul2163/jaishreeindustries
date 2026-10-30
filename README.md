# Jai Shree Industries

Website for **Jai Shree Industries**, the Bhayandar (Mumbai) manufacturing unit
of Jai Shree Group — architectural perforated metal, expanded jali, filtration
media and specialty alloys.

Target domain: **jaishreeindustries.co**

## Layout

| Path | What it is |
|---|---|
| [`site/`](site/README.md) | The Next.js 16 application — 48 static pages |
| [`docs/`](docs/README.md) | Research, brand strategy, technical and tool specifications |
| `JaiShree Brochure-2022.pdf` | Group catalogue — the source for formulas, specs and unit details |

## Running the site

```bash
cd site
pnpm install
pnpm dev        # http://localhost:3000
```

```bash
cd site && pnpm verify
```

`pnpm verify` checks the perforation and demister maths against the brochure's
printed formulas and fails on any mismatch. Run it after touching
`src/lib/perforation.ts` or `src/lib/demister.ts`.

## Where things stand

Phases 1–4 are built: foundation, product lines, the two engineering tools, and
the content layer (applications, reference articles, Mumbai locality pages).

**Still blocked on client input:**

- Real factory and facade photography — the site currently uses generated SVG
  patterns as placeholders.
- The ISO 9001:2015 certificate scan.
- Confirmation of the minimum ligament rule (`minLigamentFactor`, currently the
  0.7 × thickness industry default) against the plant's actual tooling.
- A process engineer's review of the demister K factors and pressure-drop estimate.
- The founder and plant-year conflict — sources disagree between Tejaram and
  Inder Jangid, and between 1980 and 1985.
- `/projects` is deliberately not built. Case studies need real photographs and
  permission; an invented case-study page would be worse than none.

**Domain note:** `jaishreeindustries.com`, `.in` and `.co.in` are all owned by
an unrelated Delhi company, which is why the target is `.co`. The group also
still appears to own `jaishreefiltration.com` (registered 2009, renewed
September 2026, DNS currently dead) — worth pointing at this site for its age
and the backlink from the printed brochure.
