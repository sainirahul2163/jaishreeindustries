import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer, WhatsAppFloat } from "@/components/Footer";
import { contact, credentials, site, units } from "@/lib/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Perforated Facade, Jali & Demister Pads — Mumbai | Jai Shree",
    // 12 chars rather than 23 — titles have ~53 to work with before
    // Google truncates at roughly 65.
    template: "%s | Jai Shree",
  },
  description:
    "Architectural perforated metal, expanded jali, ceiling mesh and demister pads from Bhayandar, Mumbai. ISO 9001:2015. Built to your drawing since 1985.",
  keywords: [
    "perforated aluminium facade Mumbai",
    "expanded metal jali Mumbai",
    "demister pad manufacturer Mumbai",
    "perforated sheet manufacturer Bhayandar",
    "SS 316 perforated sheet Mumbai",
    "ceiling mesh manufacturer Mumbai",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: "Architectural metal & filtration media — built to your drawing",
    description:
      "Perforated aluminium facade, jali, ceiling mesh and demister pads from Bhayandar, Mumbai. ISO 9001:2015, since 1985.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

function OrganizationSchema() {
  const plant = units.find((u) => u.primary)!;
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: site.name,
    url: site.url,
    description: site.tagline,
    foundingDate: String(site.established),
    parentOrganization: { "@type": "Organization", name: site.parent },
    address: {
      "@type": "PostalAddress",
      streetAddress: plant.address.join(", "),
      addressLocality: "Bhayandar East",
      addressRegion: "Maharashtra",
      postalCode: plant.pincode,
      addressCountry: "IN",
    },
    telephone: contact.phonePrimary,
    email: contact.email,
    vatID: credentials.gst,
    hasCredential: credentials.iso,
    sameAs: [
      site.groupSite,
      "https://www.indiamart.com/jaishree-industries-india/",
    ],
    openingHoursSpecification: {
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
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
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
