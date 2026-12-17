import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer, WhatsAppFloat } from "@/components/Footer";
import { productDetails, productSlugs } from "@/lib/products";
import { contact, credentials, site, units } from "@/lib/site";
import { jsonLdScript } from "@/lib/jsonld";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    // The money term, in the words buyers type, inside Google's ~65 chars.
    default: "Perforated Sheet Manufacturer in Mumbai | Jai Shree Industries",
    // 12 chars rather than 23 — titles have ~53 to work with before
    // Google truncates at roughly 65.
    template: "%s | Jai Shree",
  },
  description:
    "Perforated sheet manufacturer in Mumbai — SS 304/316, MS, GI, aluminium and Monel. Facade panels, expanded metal jali and custom perforated sheet. ISO 9001:2015, since 1985.",
  keywords: [
    "perforated sheet manufacturer in Mumbai",
    "ss perforated sheet",
    "ms perforated sheet",
    "gi perforated sheet",
    "aluminium perforated sheet",
    "expanded metal jali",
    "perforated aluminium facade panel",
    "expanded metal jali",
    "custom perforated sheet Mumbai",
    "perforated sheet manufacturer Bhayandar",
  ],
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "Manufacturing",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: "Perforated Sheet Manufacturer in Mumbai — Jai Shree Industries",
    description:
      "SS, MS, GI, aluminium and Monel perforated sheet, facade panels and expanded metal jali from Bhayandar, Mumbai. ISO 9001:2015, since 1985.",
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  /* Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel to verify the
     property with a meta tag; omitted entirely when unset. */
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  alternates: { canonical: "/" },
};

function OrganizationSchema() {
  const plant = units.find((u) => u.primary)!;

  const hours = {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "09:30",
    closes: "19:00",
  };

  const organization = {
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    description: site.tagline,
    foundingDate: String(site.established),
    parentOrganization: { "@type": "Organization", name: site.parent },
    address: {
      "@type": "PostalAddress",
      streetAddress: plant.address.join(", "),
      addressLocality: plant.city,
      addressRegion: plant.region,
      postalCode: plant.pincode,
      addressCountry: "IN",
    },
    telephone: contact.phonePrimary,
    email: contact.email,
    vatID: credentials.gst,
    taxID: credentials.gst,
    hasCredential: credentials.iso,
    isicV4: "2599",
    /* The searched terms this business genuinely answers — helps entity
       matching without stuffing user-visible copy. */
    knowsAbout: [
      "Perforated sheet manufacturing",
      "Perforated aluminium facade panels",
      "Expanded metal jali",
      "Expanded metal jali and ceiling mesh",
      "Wire mesh filtration",
      "Huller and mill screens",
    ],
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "City", name: "Thane" },
      { "@type": "City", name: "Navi Mumbai" },
      { "@type": "City", name: "Vasai-Virar" },
      { "@type": "City", name: "Palghar" },
      { "@type": "Country", name: "India" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: contact.phonePrimary,
        email: contact.email,
        areaServed: "IN",
        availableLanguage: ["en", "hi", "mr", "gu"],
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: contact.phoneSecondary,
        areaServed: "IN",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Perforated metal & filtration media",
      itemListElement: productSlugs.map((slug) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: productDetails[slug].name,
          url: `${site.url}/products/${slug}`,
        },
      })),
    },
    sameAs: [
      site.groupSite,
      "https://www.indiamart.com/jaishree-industries-india/",
    ],
    openingHoursSpecification: hours,
  };

  /* One LocalBusiness per unit, each tied back to the organisation — Google
     treats these as separate places, which is what they are.

     With a single unit there is nothing to disambiguate: the organisation
     node above is already typed LocalBusiness and already carries that
     address, so emitting a second node with the same name and address would
     describe one place twice and invite Google to treat it as a duplicate.
     Add a second unit to lib/site.ts and the per-place nodes come back. */
  const places = units.length < 2 ? [] : units.map((u) => ({
    "@type": "LocalBusiness",
    "@id": `${site.url}/contact#${u.name.toLowerCase().replace(/\s+/g, "-")}`,
    name: u.name,
    description: u.role,
    parentOrganization: { "@id": `${site.url}/#organization` },
    url: `${site.url}/contact`,
    telephone: contact.phonePrimary,
    address: {
      "@type": "PostalAddress",
      streetAddress: u.address.join(", "),
      addressLocality: u.city,
      addressRegion: u.region,
      postalCode: u.pincode,
      addressCountry: "IN",
    },
    ...(u.gst ? { vatID: u.gst } : {}),
    openingHoursSpecification: hours,
  }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      ...places,
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-IN",
        publisher: { "@id": `${site.url}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={jsonLdScript(schema)}
    />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <OrganizationSchema />
        {/* Cookieless, no cross-site identifiers. Both are same-origin on
            Vercel (/_vercel/insights, /_vercel/speed-insights), so the CSP's
            script-src 'self' already covers them. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
