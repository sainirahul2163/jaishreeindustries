# Jai Shree Industries (Mumbai) — Research Brief & Site Strategy

_Prepared 30 Oct 2026. Sources: jaishreegroup.com audit, JaiShree Brochure-2022.pdf, IndiaMART/TradeIndia listings, WHOIS/DNS._

---

## 1. What the client already has

### jaishreegroup.com — the primary site (good, modern)
- **Stack:** Next.js (App Router) on Vercel, Tailwind, Geist + Geist Mono, Supabase storage for gallery images.
- **Theme:** dark, near-black `#0a0a0a` with a single orange brand `#e8521a` (hover `#ff6b35`), surfaces `#111` / `#1a1a1a`, borders `#2a2a2a`.
- **40 pages:** home, about, group, 6 product pages, 8 industry pages, open-area calculator, gallery, clients, certifications, blog (4 posts), legal, plus programmatic `pune/*` and `mumbai/*` service pages.
- **Already has:** hex-pattern hero, factory-tour section, timeline (1970→2015), 6-unit directory with OpenStreetMap, WhatsApp float, quote forms, FAQ blocks.

**Implication:** the bar is already set. The Mumbai site must be visibly a sibling — same family, its own personality — and must not duplicate the group site's content (Google will treat near-identical pages as competing).

### The Mumbai unit's *own* web presence — effectively nothing
| Asset | Status |
|---|---|
| `jaishreefiltration.com` | **Domain alive and renewed 28 Sep 2026** (registered 2009, Maharashtra registrant, NS = midpune.com) — but **DNS is dead, site does not resolve.** This URL is printed in the 2022 brochure for all three Mumbai units. |
| `jaishreefiltration.in` | Not a real site — an IndiaMART-hosted microsite. |
| `jaishreeindustries.com` | **Taken** — unrelated Delhi firm (injection moulding machines). |
| `jaishreeindustries.in` / `.co.in` | **Taken** — same unrelated Delhi firm. |
| IndiaMART storefront | Live, 10-year member, 4.3★ (29 ratings), 91% response rate. Riddled with typos ("Perfosated", "Penforated", "Circuler"), placeholder images, duplicate listings. |

**This is the opportunity.** Every lead for the Mumbai unit currently lands on a typo-ridden IndiaMART template or a dead link in the printed brochure.

---

## 2. Verified Mumbai unit facts (use these on the site)

**Jai Shree Industries** — Bhayander manufacturing unit
- Factory **L-8, L-9, L-11**, Swastik Industrial Estate, Goddev Road, Near Phatak, Behind Gaurav Dharam Kanta, Bhayandar East, Mumbai **401105**
- Plant established **1985** (group founded 1970, Delhi, by Mr. Tejaram Jangid)
- Set up by **Mr. Inder Jangid & Mr. Shyam Jangid**
- **GST 27ACLPJ5081F1ZI** · **IEC 0304084174** (import-export code — they are export-ready)
- Proprietorship · **26–50 employees** · ISO 9001:2015 (group)

**Sister Mumbai units**
- *Jai Shree Filtration* — Shop 80-B, Keshavji Jadhavji Bldg, 24/26 Khadak Street, Masjid Bunder Rd, Mumbai 400009 · GST 27AAHPJ7800J1ZM · the trading/counter arm
- *Jai Shree Perforator* — 2, Marudhar Estate, Vill. Aliyali, New Satpati Road, Palghar West

**Contacts:** inderjangid@gmail.com · inder@jaishreegroup.in · +91 8181815592, +91 9320204154 / 53

---

## 3. The strategic insight: Mumbai ≠ Pune

Pune (Talawade) is the **heavy-industrial volume** side — CNC perforation, fiber laser, turret punching, vibrating screens, automobile supply.

Mumbai's actual product mix (from their own IndiaMART listings) is **different**:

- **Architectural / decorative** — Perforated Aluminium **Facade**, Decorative Perforated Metal Panels, Expanded Metal **Ceiling** Mesh, Expanded Metal **Jali**, Fine Perforated Metal Sheet
- **Filtration** — demister pads, knitted wire mesh, filter screens (the Masjid Bunder arm is literally named *Filtration*)
- **Specialty alloys** — **Monel** slot hole, SS 304 / SS 316, copper, brass
- **Niche forms** — dimple hole, capsule hole, oblong, ladder sheets, perforated coils/rolls

Mumbai is the port, the financial capital, the architect/builder market, and the petrochemical/pharma belt.

> **Positioning: Pune makes it by the tonne. Mumbai makes it to the drawing.**
> Jai Shree Industries = architectural metal + filtration media + specialty alloys, out of Bhayander, with export documentation in place.

---

## 4. "Extraordinary" — what no competitor in this market has

Ranked by impact per unit of effort.

1. **Live Perforation Pattern Designer.** Pick hole shape, diameter, pitch, stagger → renders the *actual pattern* as live SVG at true scale, and computes open area %, ligament width, sheet weight, and net weight after perforation. The group site's calculator returns a number; this one *draws the sheet*. Exports a dimensioned spec sheet.
2. **Manufacturability checker, built into the designer.** Their own published limits — perforation ≤ 14 mm punched or laser, hole dia ≥ thickness, max 2200 × 4000 mm — become live validation. The tool says "yes we can make this" or "hole too small for 6 mm plate — minimum 6 mm." Nobody does this. It converts browsers into qualified RFQs and filters out junk enquiries.
3. **Architectural facade visualiser.** Choose a pattern, see it tiled across a building elevation at the real open-area ratio, with a daylight/privacy read. This is exactly the Mumbai product (aluminium facade, jali, ceiling mesh) and exactly what architects need to specify. Genuinely nobody in Indian perforated metal has this.
4. **Weight & indicative cost estimator.** Metal is quoted per kg. Material (SS304/316, MS, GI, Al, Cu, Brass, Monel) × thickness × size × open area → net weight, scrap weight, indicative ₹/sq ft. Removes the single biggest friction in a steel enquiry.
5. **Demister pad / filtration selector.** Vessel diameter + gas velocity + service → recommended pad density, thickness, wire dia, material. High-trust engineering tool that owns the filtration keyword set.
6. **RFQ with drawing upload.** Buyer drops a DXF/PDF, it lands as a structured enquiry in email **and** WhatsApp. Indian B2B runs on WhatsApp — the CTA should be WhatsApp-first, form-second.
7. **Trust layer, done properly.** ISO 9001:2015, GST and IEC numbers on-page, real factory photography, schema.org `LocalBusiness` + `Product` + `FAQPage`, Google Business Profile for Bhayander, bilingual EN/हिंदी toggle for local trade buyers.
8. **Programmatic local SEO.** Micro-locality × product pages — Bhayander, Mira Road, Vasai, Virar, Palghar, Thane, Navi Mumbai, Masjid Bunder, Andheri, Taloja — each with genuinely distinct content, not spun copy.
9. **Revive `jaishreefiltration.com`.** They still own a 2009 domain that is printed in their brochure and has 17 years of age and backlinks. Pointing it at the new site (or 301-ing it) is free SEO equity that a brand-new domain cannot buy.

---

## 5. Decisions taken (30 Oct 2026)

| Decision | Outcome |
|---|---|
| **Domain** | **`jaishreeind.com`** — registered and connected Nov 2026. (`jaishreeindustries.co` was the earlier recommendation, confirmed available via RDAP but not taken.) Exact brand match, no conflict with the Delhi firm. `.com/.in/.co.in` are unavailable. Also free if wanted as defensive registrations: `jaishreemetals.co`, `jaishreeperforators.co`. |
| **Flagship tools** | **Perforation Pattern Designer + manufacturability check** and **Demister / filtration selector**. Facade visualiser and cost estimator deferred. |
| **Positioning** | *Not yet confirmed.* Proceeding on the researched recommendation — architectural + filtration specialist. See `01-BRAND-AND-CONTENT.md` §1. |

### Still open

1. **Positioning sign-off** — architectural/filtration specialist vs full-range mirror of the group site.
2. **`jaishreefiltration.com`** — the client appears to still own it (renewed 28 Sep 2026). Worth 301-ing to the new site for its 17 years of age and the brochure backlink. Needs registrar access confirmed.
3. **Manufacturability thresholds** — the 0.7 × thickness minimum ligament is an industry default; confirm against their actual tooling.
4. **History conflict** — founder (Tejaram vs Inder) and Bhayander plant year (1980 vs 1985) differ between sources.

