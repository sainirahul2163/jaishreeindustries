# Handover — jaishreeind.com

_14 Nov 2026 · the site is built, deployed and complete on the code side._

This is the document to read if you are the client, or if you are picking the
project up from someone else. It says what exists, what it costs, what only you
can do, and in what order to do it.

Everything in **§3 and §4 is outside the codebase.** No amount of further
development substitutes for it — a manufacturer's website wins local enquiries
through its Google Business Profile and its directory listings far more than
through anything on the page.

---

## 1. What exists

**[www.jaishreeind.com](https://www.jaishreeind.com)** — 56 pages, all
prerendered as static files, served from Vercel's CDN.

| | |
|---|---|
| **19 product pages** | One per term buyers actually search — `ss-perforated-sheet`, `demister-pad`, `expanded-metal-jali`, `huller-screen` and so on |
| **2 engineering tools** | Pattern designer with a manufacturability check; demister pad selector using Souders–Brown |
| **6 industry pages** | Architecture, petrochemical, pharma, food, marine, mining |
| **7 reference articles** | Weight charts, price guide, open-area formulas, SS 304 vs 316 |
| **8 Mumbai locality pages** | Bhayandar, Thane, Vasai-Virar, Navi Mumbai, Taloja, Palghar, Masjid Bunder, Andheri |
| **Conversion** | Quote form and contact page, both WhatsApp-first |
| **Private dashboard** | `/analytics`, password-gated — see §5 |

**The two tools are the commercial bet.** Nobody else in Indian perforated
metal publishes a pattern designer that tells a buyer *"we cannot make this,
and here is the nearest thing we can"*. It filters out junk enquiries and
turns the rest into specified ones. Every enquiry it produces arrives on
WhatsApp with a full specification attached, and now also as a printable A4
spec sheet on your letterhead.

**The numbers are tested.** `pnpm verify` checks every open-area formula
against the constants printed in the 2022 brochure (90.69, 78.54, 100, 0.215)
and fails the build on any mismatch. Almost no marketing site has a numerical
test suite; this one does because the figures go onto documents customers send
to the plant.

---

## 2. Where it lives, and what it costs

| Thing | Where | Cost |
|---|---|---|
| Domain `jaishreeind.com` | Your registrar | ~₹1,000–1,500 / year |
| Hosting | Vercel, project `jaishreeindustries` | ₹0 on the Hobby plan at this traffic |
| Source code | This Git repository | — |
| Analytics | Vercel Web Analytics, cookieless | Free tier covers this volume |

**Running cost today is the domain renewal and nothing else.** Every page is a
static file on a CDN. There is no database and nothing a customer types is
stored anywhere, which is why there is very little to attack and no data to
leak.

The one exception is the enquiry form, which posts to a small function that
emails the plant (see §5b). It still stores nothing — it composes the message,
sends it, and forgets it — but it is the only part of the site that runs code
on a server, and the only part that holds a secret.

**The one thing to never miss: the domain renewal.** Set it to auto-renew and
put a calendar reminder a month before. Everything else degrades gracefully; a
lapsed domain takes the site, the email and the search rankings with it.

---

## 3. What only you can do — off-site, in priority order

### 1. Google Business Profile — do this first

For a local manufacturer this is usually worth more than every other item on
this list combined. Someone in Thane searching "perforated sheet manufacturer
near me" sees the map pack before they see any website.

- Claim the **Bhayandar plant** at
  `Ground Floor, L/8, 9, 11, Swastik Industrial Estate, Goddev Road, Near Phatak, Bhayandar East, Thane, Maharashtra 401105`
- Category: **Perforated Sheet Supplier**, or Metal Fabricator if that is unavailable
- Phone `+91 93202 04154`, website `https://www.jaishreeind.com`
- Hours 09:30–19:00, Monday to Saturday — these match the hours published in
  the site's structured data, and the two must agree
- **Photographs of your own plant and product.** Not stock images. Google
  weights recent, geotagged, original photos heavily, and buyers in this trade
  look at them closely.

### 2. Google Search Console

**Verification is in place.** The HTML-file method is used:
`site/public/google6e4a13f9b21384c3.html`, served at
`https://www.jaishreeind.com/google6e4a13f9b21384c3.html`.

> ⚠️ **Never delete that file.** Google re-checks it periodically, and removing
> it silently un-verifies the property — you lose the data and the ability to
> submit sitemaps until it is restored.

Remaining steps in Search Console itself:

1. Press **Verify** on the URL-prefix property `https://www.jaishreeind.com` —
   use the `www` host, since that is what actually serves; the apex 308s to it.
2. Submit `https://www.jaishreeind.com/sitemap.xml`.
3. Request indexing on the 19 product pages.

**Worth also adding the Domain property later.** The file verifies one host
(`https://www.jaishreeind.com`) only. A Domain property added via DNS TXT
covers the apex, the `www` and both protocols together, so you see every
variant's data in one place. The two can coexist — the file keeps working.

*(A third route exists if ever needed: set
`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel's environment variables and
the meta-tag version appears automatically. Not required while the file is
there.)*

### 3. Redirect `jaishreefiltration.com`

You appear to still own it: registered 2009, renewed September 2026, DNS
currently dead — and it is the URL printed in your own 2022 brochure, so
anyone typing it in today gets nothing.

Point it at `https://www.jaishreeind.com` with a 301. Seventeen years of domain
age and whatever links it has accumulated are free equity that a new domain
cannot buy, and it fixes a dead link in your printed catalogue.

### 4. Fix your directory listings

IndiaMART, TradeIndia, ExportersIndia, Justdial. Each should carry **exactly**:

```
Jai Shree Industries
Ground Floor, L/8, 9, 11, Swastik Industrial Estate,
Goddev Road, Near Phatak, Bhayandar East,
Thane, Maharashtra 401105
+91 93202 04154
info@jaishreeind.com
jaishreeind.com
```

Identical everywhere, character for character. Inconsistent name/address/phone
across directories is the commonest local-SEO drag in this trade, and your
IndiaMART listing is currently the first thing many buyers see.

### 5. Google reviews

A handful from regular fabricator customers moves the local pack more than any
remaining on-page change. Ask the customers who already call you back.

### 6. Pitch the tools for links

The pattern designer and the demister calculator are the kind of pages that
architecture practices and process-engineering departments link to without
being paid. Worth sending to facade consultants you work with, and to
engineering college departments.

---

## 4. Material we need from you

These are the gaps between a good site and a finished one. Each is blocked on
something only the business has.

| # | What | Why it matters |
|---|---|---|
| 1 | **Factory and facade photography** | The single biggest credibility gap. Every image on the site today is a generated SVG pattern. Buyers judge a plant by its photographs. Wanted: the press line working, a finished facade panel in daylight, stacked sheet in the yard, the QC bench, and one wide shot of the bay. |
| 2 | **ISO 9001:2015 certificate scan** | The certifications page says documents are available on request. Publishing the scan is stronger than claiming it. |
| 3 | **Confirm the minimum ligament rule** | `minLigamentFactor` in `src/lib/perforation.ts` is set to 0.7 × thickness, the industry default. It has not been checked against your actual tooling. This figure decides whether the designer tells a customer "yes we can make this" — if it is wrong, the tool is confidently wrong on a document that reaches the shop floor. |
| 4 | **Process engineer review of the demister figures** | The K factors are empirical and the pressure drop is scaled from a nominal figure rather than a vendor curve. The page says so plainly, but a review would let it say more. |
| 5 | **Resolve the history conflict** | Sources disagree: founder recorded as **Tejaram** or **Inder Jangid**, plant year as **1980** or **1985**. The site currently says 1985, Inder and Shyam Jangid, and the About page openly notes the discrepancy rather than papering over it. Tell us which is right and we will state it plainly and remove the caveat. |

**On `/projects`.** There is no case-studies page, and that is deliberate.
Case studies need real photographs and the customer's permission to name the
job. An invented or empty one would be worse than none — it is the first thing
a serious buyer checks. Send photographs and permission for three or four jobs
and the page gets built.

---

## 5. The analytics dashboard

`https://www.jaishreeind.com/analytics` — a private page showing traffic and
enquiries, so you can see what the site is doing without a Vercel account.

It is `noindex`, excluded from the sitemap, blocked in `robots.txt`, and behind
a password. Until the four environment variables below exist it shows its own
setup notice rather than breaking.

Set these in **Vercel → Project → Settings → Environment Variables**:

| Variable | What it is |
|---|---|
| `VERCEL_ANALYTICS_TOKEN` | Vercel API token with read access to the team |
| `VERCEL_ANALYTICS_PROJECT` | `prj_NATS224WhxMnxdCzi4eI6VgKJY2X` |
| `VERCEL_ANALYTICS_TEAM` | `team_ZWdMIqDaphvHUJzdxPpVlZy3` |
| `ANALYTICS_PASSWORD` | The password for the page — choose your own |

Also enable **Vercel → Project → Analytics → Enable**.

> **Create the API token yourself, in the Vercel dashboard.** It grants access
> to the account, so it should never be pasted into a chat, an email, a commit
> or a file.

**What to look at, in three months.** The dashboard records six events —
WhatsApp handoffs, form sends, pattern specs sent, demister sizings sent, specs
copied, specs printed. The question worth answering is *which of the 19 product
pages produce enquiries*. A page with traffic and no enquiries has the wrong
call to action or the wrong spec table. A page with neither was a mis-estimated
search term and should be merged rather than left thin.

---

## 5b. Switching on enquiry emails — you need to do this

The quote form posts to the site, which emails the enquiry to the plant and
shows the sender a confirmation. **Until the three variables below exist the
form still works**, but it falls back to opening the visitor's own mail app, so
no enquiry is lost in the meantime. Setting them up is what makes it feel
finished.

1. **Create a Resend account** (free tier covers this volume comfortably) and
   add **jaishreeind.com** as a sending domain.
2. **Add the DNS records Resend gives you** at your registrar — a DKIM record
   and usually an SPF entry. Without these the mail either does not send or
   lands in spam.
3. **Create an API key** in Resend, then set these in
   **Vercel → Project → Settings → Environment Variables**:

| Variable | What it is |
|---|---|
| `RESEND_API_KEY` | The Resend API key. Create it yourself; never paste it into a chat, an email or a file. |
| `LEAD_FROM` | The from-address, e.g. `Jai Shree Industries <enquiries@jaishreeind.com>`. It must be on the domain you verified. |
| `LEAD_TO` | Where enquiries land. Defaults to `info@jaishreeind.com`. Comma-separate to send to several people. |

4. **Redeploy**, then send yourself a test enquiry from the live form.

**Why WhatsApp is not automatic.** Sending to WhatsApp without the customer
pressing anything needs Meta's WhatsApp Cloud API, and the number registered to
it is taken over by the API — it stops working as a normal chat in the app. It
would therefore cost you the use of **+91 81697 65872**, plus a verified Meta
Business account and an approved message template. Instead the confirmation
screen hands the sender a WhatsApp button already filled with their enquiry, so
one tap puts it in your chat list. That is usually more useful anyway: you get
a live thread with the buyer rather than a one-way notification from a bot.

If you later want it fully automatic, get a **second** number for the API and
say so — the integration is a small addition on top of what is already there.

## 6. Making changes

**Company facts live in exactly one file:** `site/src/lib/site.ts` — addresses,
GST, IEC, phone numbers, email, the domain. Change the phone number there and
it updates in the header, the footer, every WhatsApp link, the structured data
and the printed spec sheets at once. Nothing is hardcoded in a page, and it
should stay that way.

Other content files, all in `site/src/lib/`:

| File | Holds |
|---|---|
| `products.ts` | The 19 product pages — copy, specs, FAQs, keywords |
| `materials.ts` | Alloy reference, densities, finishes |
| `applications.ts` | The six industry pages |
| `resources.ts` | The seven reference articles |
| `localities.ts` | The eight Mumbai locality pages |

After changing anything in `perforation.ts` or `demister.ts`, run
`pnpm verify` — it checks the maths against the brochure and fails on a
mismatch.

**Adding a locality page.** Only add one if you can write three things
honestly: what that area's industry actually is, its real distance from the
plant, and the product mix it genuinely orders. Forty thin pages with the
place name swapped is a liability; eight that say something true is an asset.

---

## 7. What was deliberately left out

Stating these so nobody later mistakes them for oversights.

- **No price on the product pages.** Google wants a price inside an `Offer` to
  show a rich result. This business quotes against a specification, so
  publishing a placeholder price to win a snippet would be a lie. The pages
  forgo the snippet and keep honest structured data.
- **No drawing upload on the quote form.** The form now posts to a function,
  so the old objection — that it would be the only server-side code — no longer
  applies. What it would still add is file storage, a size and file-type policy,
  and malware exposure from accepting uploads from strangers. WhatsApp and
  email both carry attachments already and the confirmation screen points at
  them, so this is worth revisiting only if enquiry volume justifies it.
- **No cookie banner.** The site sets no tracking cookies and uses cookieless
  analytics, so there is nothing to consent to. A banner would be theatre.
- **No `/projects`.** See §4.

---

## 8. Reference

| Document | What's in it |
|---|---|
| [`00-RESEARCH-BRIEF.md`](00-RESEARCH-BRIEF.md) | Verified business facts, competitor audit, decisions taken |
| [`01-BRAND-AND-CONTENT.md`](01-BRAND-AND-CONTENT.md) | Positioning, voice, messaging |
| [`02-TECHNICAL-SPEC.md`](02-TECHNICAL-SPEC.md) | Stack, tokens, sitemap, performance budget |
| [`03-TOOLS-SPEC.md`](03-TOOLS-SPEC.md) | The engineering formulas behind both tools |
| [`04-AUDIT-2026-10-31.md`](04-AUDIT-2026-10-31.md) | Full end-to-end audit and its fixes |
| [`05-SEO-2026-11-07.md`](05-SEO-2026-11-07.md) | Keyword research, URL architecture, structured data |
| [`../site/README.md`](../site/README.md) | How the code is organised and why |

**Legal note.** The privacy and terms pages are written and DPDP-aware, but
they have not been reviewed by a lawyer. Worth putting in front of your
advisor before you rely on them.
