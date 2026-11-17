# Flagship Tools — Engineering Specification

_v1 · 30 Oct 2026_

Two tools. Both must be correct before they are pretty — a wrong open-area figure in front of an engineer costs more trust than a plain page ever would.

---

# Tool 1 — Perforation Pattern Designer

## 1.1 What it does

The user picks a hole shape, enters dimensions, and sees **the actual perforation drawn at true scale**, with computed open area, ligament width and weight — plus an instant verdict on whether Jai Shree can manufacture it.

The group site's calculator returns a percentage. This draws the sheet, checks the constraint, and hands over a quote-ready spec. That gap is the point.

## 1.2 Inputs

| Input | Type | Range | Notes |
|---|---|---|---|
| Hole shape | enum | round · square · hex · slot/oblong | |
| Arrangement | enum | 60° staggered · straight (rectangular) · 45° staggered | Options vary by shape |
| Hole size `d` / `c` | mm | 0.5 – 100 | Diameter, or side for square |
| Slot length `L` | mm | — | Slot only |
| Pitch `T` / `U₁`,`U₂` | mm | > hole size | Centre-to-centre |
| Material | enum | SS304 · SS316 · MS · GI · Aluminium · Copper · Brass · Monel | Drives density + limits |
| Thickness `t` | mm | 0.3 – 14 | |
| Sheet size | mm × mm | ≤ 2200 × 4000 | Max from brochure |
| Margins | mm | optional | Unperforated border |

## 1.3 Formulas

Taken from the client's own brochure (p.5) — using *their* published formulas matters, because an engineer may check against the printed catalogue.

**Open area**

```
Round, 60° triangular pitch:      A = (d² × 90.69) / T²
Round, straight/rectangular:      A = (d² × 78.54) / (U₁ × U₂)
Round, staggered pitch:           A = (d² × 100) / (0.5 × Z₁ × Z₂)
Square, rectangular pitch:        A = (c² × 100) / (U₁ × U₂)
Capsule/slot, staggered:          A = ((L×R − 0.215 R²) × 100) / (0.5 × Z₁ × Z₂)
Rectangular hole, staggered:      A = (100 × L × C) / (0.5 × Z₁ × Z₂)
Hexagonal, 60° staggered:         A = (d² × 90.69) / T²      [across-flats d]
```

> Constants: 90.69 = (π/√12)×100 — the brochure's printed value is already exact to 4 s.f. The brochure prints the rectangular constant as **78.5**; the exact value is **78.54** = (π/4)×100. Use 78.54 internally. Worked example below is verified against these formulas.

**Ligament (web between holes)** — the number that decides manufacturability.
```
Round, 60° staggered:   ligament = T − d
Straight pitch:         ligament = min(U₁, U₂) − d
```

**Weight**
```
gross_kg = (W/1000) × (Lg/1000) × (t/1000) × ρ
removed_kg = zone_area_m² × (t/1000) × ρ × A/100   [margins are not perforated]
net_kg     = gross_kg − removed_kg
kg_per_m² = t/1000 × ρ × (1 − A/100)
```

**Densities (kg/m³)**
| Material | ρ |
|---|---|
| SS 304 | 7930 |
| SS 316 / 316L | 8000 |
| Mild steel | 7850 |
| GI | 7850 |
| Aluminium | 2700 |
| Copper | 8960 |
| Brass | 8500 |
| Monel 400 | 8800 |

**Hole count** = perforated area ÷ unit-cell area, by arrangement.

## 1.4 Manufacturability rules

The differentiator. Each rule returns `pass` / `warn` / `fail` with a plain-English reason and a suggested fix.

| # | Rule | Threshold | Level | Message |
|---|---|---|---|---|
| 1 | Perforation thickness | `t > 14 mm` | **fail** | "{t} mm is beyond our 14 mm limit — thicker than this the part has to be split or made another way." |
| 2 | Laser thickness | `t > 14 mm` | **fail** | "Beyond our 14 mm laser capacity." |
| 3 | Hole vs thickness | `d < t` | **fail** | "Hole must be at least the sheet thickness. For {t} mm, minimum hole is {t} mm." |
| 4 | Ligament minimum | `ligament < 0.7 × t` | **fail** | "Web of {lig} mm is too thin for {t} mm — tooling will break. Minimum {0.7t} mm." |
| 5 | Ligament caution | `0.7t ≤ ligament < 1.0 × t` | **warn** | "Web is thin. Possible, with slower feed and a lead time premium." |
| 6 | Sheet width | `W > 2200 mm` | **fail** | "Max width 2200 mm." |
| 7 | Sheet length | `Lg > 4000 mm` | **fail** | "Max length 4000 mm." |
| 8 | Open area / flatness | `A > 60 %` | **warn** | "Above 60% open area, expect bow. We level in-house — mention it on the RFQ." |
| 9 | Very high open area | `A > 75 %` | **warn** | "Consider expanded metal instead — cheaper, no scrap." → cross-links |
| 10 | Aluminium thin-web | `Al && ligament < 1.0 × t` | **warn** | "Aluminium tears at thin webs. Suggest ≥ {t} mm web." |
| 11 | Pitch sanity | `T ≤ d` | **fail** | "Pitch must exceed hole size — holes would overlap." |
| 12 | Fine perforation | `d < 1.0 mm` | **warn** | "Fine perforation — specialist tooling, longer lead time. Worth a call." |

Rule 3 comes straight from the brochure's "Can punch with Hole size up to the thickness". Rule 4's 0.7×t is a standard industry minimum — **confirm with the client before launch**, as their actual tooling may allow tighter.

**Verdict panel**
- ✅ *Manufacturable* — green, with the full spec and a WhatsApp CTA.
- ⚠️ *Manufacturable with caution* — amber, warnings listed, CTA to discuss.
- ❌ *Not as specified* — red, each failure with its fix, plus an auto-corrected alternative ("nearest we can make: 6 mm hole, 9 mm pitch, 40.3% open").

The auto-correction is what turns a dead end into an enquiry.

## 1.5 Rendering

Live SVG, redrawn on every input change (debounced 60 ms), pattern tiled via `<pattern>` for performance at high hole counts.

- True-scale toggle (1:1 at 96 dpi) vs fit-to-view
- Dimension annotations: pitch, hole size, ligament — drawn as engineering dimension lines in `--spec` teal
- Zoom 0.25× – 8×
- Material-tinted fill so SS, aluminium and brass read differently
- Cap drawn holes at ~5,000; beyond that render a representative tile and state the real count

## 1.6 Output

**Spec sheet** (print-ready, A4):
```
JAI SHREE INDUSTRIES          Perforation Specification
Bhayander, Mumbai             Ref JSI-PD-{yyyymmdd}-{n}

Pattern    Ø5.0 mm round, 60° staggered, 8.0 mm pitch
Material   SS 304, 2.0 mm
Sheet      1250 × 2500 mm, 20 mm margins
─────────────────────────────────────────────────
Open area       35.4 %
Ligament         3.0 mm
Holes           53,704
Gross weight    49.6 kg
Net weight      32.8 kg
Per m²          10.2 kg/m²
─────────────────────────────────────────────────
✅ Manufacturable as specified
ISO 9001:2015 · GST 27ACLPJ5081F1ZI · IEC 0304084174
```

Actions: **Send on WhatsApp** (pre-filled with the spec) · Download PDF · Copy spec · Attach to RFQ · Shareable URL (state encoded in query params, so an architect can send it to a colleague).

## 1.7 Presets

Load-and-go, each a real catalogue pattern: *Standard facade 40%* · *Ceiling acoustic 22%* · *Fine filter 1 mm* · *Speaker grille* · *Walkway anti-slip* · *Decorative jali*. Presets are the fastest route to the "aha" and should be visible without scrolling.

---

# Tool 2 — Demister Pad / Filtration Selector

## 2.1 What it does

Sizes a knitted-mesh demister pad for vapour–liquid separation: the user describes the vessel and service, the tool returns pad density, thickness, wire diameter, material and expected efficiency.

This is the deepest trust signal on the site. An engineer who gets a correct K-value sizing from a supplier's website will call that supplier.

## 2.2 Inputs

| Input | Unit | Notes |
|---|---|---|
| Vessel diameter | mm | or mass flow + densities |
| Gas velocity | m/s | or computed from flow rate |
| Gas density ρ_g | kg/m³ | |
| Liquid density ρ_l | kg/m³ | |
| Service | enum | hydrocarbon · steam/water · amine · chemical · vacuum · marine |
| Orientation | enum | horizontal (vertical flow) · vertical (horizontal flow) |
| Target droplet removal | µm | default 5 µm |
| Fouling tendency | enum | clean · moderate · fouling |

## 2.3 Engineering basis

**Souders–Brown** — the standard for mist-eliminator sizing:
```
V_max = K × √((ρ_l − ρ_g) / ρ_g)          [m/s]
```

**K-values (m/s)**
| Service | K | Note |
|---|---|---|
| Standard horizontal pad, vertical flow | 0.107 | baseline |
| Vertical pad, horizontal flow | 0.082 | ~0.77 × baseline |
| Vacuum (< 0.3 bara) | 0.061 | |
| High pressure (> 20 bar) | 0.082 | |
| Fouling service | 0.076 | |
| Marine / motion | 0.090 | |

Derate for viscosity and for pads below 100 mm thickness. If computed velocity exceeds V_max → flooding warning and a larger-diameter recommendation.

**Outputs**
- Pad thickness: 100 / 150 / 200 / 250 / 300 mm (150 mm default)
- Density: 80 / 112 / 144 / 192 kg/m³
- Wire diameter: 0.15 / 0.23 / 0.28 mm
- Material: SS304 / SS316L / Monel / copper / PP — recommended by service
- Efficiency curve vs droplet size
- Pressure drop estimate (mbar)
- Required pad area and segment count (pads above ~1200 mm ship in segments through the manhole)

**Material logic:** amine or chloride → SS316L · seawater/marine → Monel · general hydrocarbon → SS304 · vacuum/low-ΔP → finer wire, lower density.

## 2.4 Output

Datasheet mirroring the pattern spec sheet, in the same `--spec` treatment:
```
Vessel Ø 1800 mm · Hydrocarbon separator, clean
Operating 0.52 m/s · ρ_l 700 · ρ_g 20 kg/m³
─────────────────────────────────────────────────
V_max (Souders–Brown, K=0.107)   0.62 m/s  ✅ at 83%
Recommended pad            150 mm, 144 kg/m³
Wire                       0.28 mm SS 316L
Efficiency                 > 99% @ ≥ 5 µm
Pressure drop              ~2.1 mbar
Pad area                   2.54 m² · 2 segments
```
Plus a flooding-margin gauge and the same WhatsApp / PDF / RFQ handoff.

## 2.5 Disclaimer — required

> Indicative sizing for preliminary engineering. Final selection should be confirmed against process data sheets. Jai Shree Industries will review your conditions on request.

Non-negotiable. The tool builds trust by being useful *and* honest about its limits.

---

# 3. Shared requirements

- **Units:** metric primary, imperial toggle (inch, lb, ft²). Persist choice in `localStorage`.
- **Precision:** round only at display. Open area 1 dp, weight 1 dp, ligament 2 dp.
- **State in URL:** every tool state encodes to query params — shareable and linkable. This is how an architect sends a spec to a contractor.
- **Mobile:** fully usable at 375 px. Sticky results panel; inputs in an accordion.
- **Offline-capable:** pure client-side maths, no API round-trip. Works on a factory floor with poor signal.
- **Accessibility:** every visual output duplicated as text. Validation messages in an `aria-live` region. Full keyboard operation.
- **Analytics:** track tool opens, completions, verdicts and WhatsApp handoffs — these are the real conversion metrics.

# 4. Validation before launch

1. Cross-check every open-area formula against the brochure's printed values.
2. Verify weights against a known sheet (1250×2500×2 mm SS304 solid = 49.56 kg).
3. ✅ Verified in code — `pnpm verify` in `site/` checks every formula above against the brochure's printed constants, the worked example, and the Souders–Brown cases.
4. **Have the client confirm the manufacturability thresholds** — especially the 0.7×t minimum ligament — against their actual tooling.
5. Have a process engineer sanity-check the K-values and a worked demister case.
6. Test on a real mid-range Android over 4G.
