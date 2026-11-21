"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { footerProducts } from "@/lib/products";
import {
  contact,
  credentials,
  mapsUrl,
  site,
  units,
  whatsappUrl,
} from "@/lib/site";
import { track } from "@/lib/track";
import { WhatsAppIcon } from "./ui";

/* Evaluated once at build time — Cache Components disallows
   unstable values such as new Date() during render. */
const BUILD_YEAR = new Date().getFullYear();

const toolLinks = [
  { href: "/tools/pattern-designer", label: "Pattern designer" },
  { href: "/tools/demister-selector", label: "Demister selector" },
];

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/materials", label: "Materials" },
  { href: "/applications", label: "Industries" },
  { href: "/resources", label: "Reference" },
  { href: "/mumbai", label: "Across Mumbai" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const pathname = usePathname();
  const plant = units.find((u) => u.primary)!;

  if (pathname === "/landing") return <LandingFooter />;

  return (
    <footer className="mt-auto border-t border-border bg-surface print:hidden">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 md:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Identity */}
          <div className="lg:col-span-4">
            <p className="text-[15px] font-semibold tracking-tight text-white">
              JAI SHREE <span className="text-brand">INDUSTRIES</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-secondary">
              {site.tagline}
            </p>
            <a
              href={site.groupSite}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block py-1.5 text-xs uppercase tracking-[0.14em] text-muted transition-colors hover:text-brand"
            >
              A Jai Shree Group Company ↗
            </a>
          </div>

          {/* Products */}
          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.14em] text-muted">
              Products
            </h3>
            <ul className="mt-4 space-y-0.5">
              {footerProducts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="inline-block py-1.5 text-sm text-secondary transition-colors hover:text-white"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools + company */}
          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.14em] text-muted">
              Tools
            </h3>
            <ul className="mt-4 space-y-0.5">
              {toolLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-block py-1.5 text-sm text-secondary transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-xs uppercase tracking-[0.14em] text-muted">
              Company
            </h3>
            <ul className="mt-4 space-y-0.5">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-block py-1.5 text-sm text-secondary transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Plant + contact */}
          <div className="lg:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.14em] text-muted">
              Plant
            </h3>
            <address className="mt-5 text-sm not-italic leading-relaxed text-secondary">
              {plant.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block">
                {plant.city}, {plant.region} — {plant.pincode}
              </span>
            </address>

            {/* WhatsApp sits above the phone because that is how most
                enquiries actually arrive. The two are different numbers —
                WhatsApp lands on the secondary line by design (see
                lib/site.ts) — so each row is labelled rather than leaving a
                reader to guess which number takes a message. The 24px indent
                on the call row (icon 16 + gap 8) keeps both numbers on the
                same vertical line. */}
            <div className="mt-5 flex flex-col gap-2 text-sm">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("quote_whatsapp", { from: "footer" })}
                className="inline-flex items-center gap-2 py-1.5 text-secondary transition-colors hover:text-brand"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span className="tnum">{contact.phoneSecondaryDisplay}</span>
                <span className="text-[11px] uppercase tracking-wider text-muted">
                  WhatsApp
                </span>
              </a>
              <a
                href={`tel:${contact.phonePrimary}`}
                className="inline-flex items-center gap-2 py-1.5 pl-6 text-secondary transition-colors hover:text-white"
              >
                <span className="tnum">{contact.phonePrimaryDisplay}</span>
                <span className="text-[11px] uppercase tracking-wider text-muted">
                  Call
                </span>
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="inline-block py-1.5 text-secondary transition-colors hover:text-white"
              >
                {contact.email}
              </a>
              <a
                href={mapsUrl(plant.mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-1.5 text-secondary transition-colors hover:text-brand"
              >
                Get directions ↗
              </a>
            </div>
          </div>
        </div>

        <div className="rule-fade my-12" />

        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="tnum text-[11px] leading-relaxed tracking-wide text-muted">
            {credentials.iso}
            <span className="mx-2 text-border-strong">·</span>
            GST {credentials.gst}
            <span className="mx-2 text-border-strong">·</span>
            IEC {credentials.iec}
          </p>
          <p className="text-[11px] text-muted">
            © {BUILD_YEAR} {site.name}. All rights reserved.
            <span className="mx-2 text-border-strong">·</span>
            <Link href="/privacy" className="inline-block py-1.5 transition-colors hover:text-secondary">
              Privacy
            </Link>
            <span className="mx-2 text-border-strong">·</span>
            <Link href="/terms" className="inline-block py-1.5 transition-colors hover:text-secondary">
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Stripped-back footer for the landing page. */
function LandingFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-5 px-5 py-10 text-center md:flex-row md:justify-between md:px-8 md:text-left lg:px-12">
        <p className="text-[13px] font-semibold tracking-wide text-white">
          JAI SHREE <span className="text-brand">INDUSTRIES</span>
        </p>
        <p className="tnum text-[11px] text-muted">
          {credentials.iso} · GST {credentials.gst} · IEC {credentials.iec}
        </p>
        <div className="flex items-center gap-5 text-[13px]">
          <Link href="/" className="text-secondary transition-colors hover:text-brand">
            Full site →
          </Link>
          <a
            href={`https://wa.me/${contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary transition-colors hover:text-brand"
          >
            WhatsApp →
          </a>
        </div>
      </div>
    </footer>
  );
}

/** Floating WhatsApp button — the primary conversion path in Indian B2B. */
export function WhatsAppFloat() {
  const pathname = usePathname();
  if (pathname === "/landing") return null;
  return (
    <a
      href={`https://wa.me/${contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      /* White rather than WhatsApp's #25D366. That green is the one colour on
         the site that belongs to nobody's palette but WhatsApp's, and against
         the dark ground and the orange it read as a sticker someone had
         dropped on the page. The glyph alone is recognisable, so the button
         keeps its meaning and stops fighting the design. */
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0a0a0a] shadow-lg shadow-black/50 ring-1 ring-black/10 transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-brand hover:text-white print:hidden"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
