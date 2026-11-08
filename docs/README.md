# Jai Shree Industries (Mumbai) — Project Docs

Website for the Bhayander manufacturing unit of Jai Shree Group.
Live domain: **jaishreeind.com** (registered and connected Nov 2026)

| Doc | What's in it |
|---|---|
| [00-RESEARCH-BRIEF.md](00-RESEARCH-BRIEF.md) | Audit of the group site, the brochure and the Mumbai unit's existing web presence. Verified business facts. Decisions taken and still open. |
| [01-BRAND-AND-CONTENT.md](01-BRAND-AND-CONTENT.md) | Positioning, brand relationship to the group, voice, messaging pillars, product architecture, content to commission from the client. |
| [02-TECHNICAL-SPEC.md](02-TECHNICAL-SPEC.md) | Stack, design tokens, sitemap, page anatomy, SEO and schema, performance budget, accessibility, build phases. |
| [03-TOOLS-SPEC.md](03-TOOLS-SPEC.md) | Engineering spec for the two flagship tools — formulas, manufacturability rules, outputs. Worked examples verified. |
| [04-AUDIT-2026-10-31.md](04-AUDIT-2026-10-31.md) | End-to-end audit: security headers, bugs, missing pieces, and a prioritised fix order. Measured, not assumed. |

## Source material

- `../JaiShree Brochure-2022.pdf` — 12-page group brochure. Open-area formulas on p.5, unit directory on p.12.
- `https://www.jaishreegroup.com` — the group's existing site; design-family reference.

## Headline findings

1. The Mumbai unit has **no working website**. The URL printed in its own brochure (`jaishreefiltration.com`) does not resolve. Leads land on a typo-ridden IndiaMART page.
2. `jaishreeindustries.com/.in/.co.in` all belong to an **unrelated Delhi company**. Hence the shortened `jaishreeind.com`.
3. Mumbai's actual product mix — facade, jali, ceiling mesh, demister pads, Monel/SS316 — is **genuinely different** from Pune's heavy-industrial CNC volume. The site should lead with that rather than mirror the group.

## Build phases

1. **Foundation** — tokens, layout, home, contact, RFQ. Deployable.
2. **Product lines** — four product pages, capabilities, materials, certifications.
3. **Flagship tools** — Pattern Designer, demister selector.
4. **Depth** — applications, projects, resources, local SEO pages.
5. **Launch** — schema, redirects, GBP, Lighthouse.
- `05-SEO-2026-11-07.md` — keyword research, the search-shaped URL architecture, structured-data map, and the off-site work that needs the client's accounts.
