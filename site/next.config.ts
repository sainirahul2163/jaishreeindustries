import type { NextConfig } from "next";

/**
 * Security headers.
 *
 * The site is fully static — no API routes, no server actions, no user input
 * persisted anywhere — so a strict policy costs nothing and breaks nothing.
 *
 * 'unsafe-inline' is required in script-src because Next inlines its own
 * bootstrap and the JSON-LD blocks; both are author-controlled. It stays until
 * a nonce-based policy is worth the middleware it would need.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Belt and braces alongside frame-ancestors, for older browsers
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Without this the full URL — including a customer's spec in the tool's
  // query string — leaks to wa.me and Google Maps on every outbound click.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  /**
   * Permanent redirects for the pre-Nov-2026 URL structure.
   *
   * The old slugs were our internal product-line names; the new ones are the
   * terms buyers actually search. Each old URL maps to the page that best
   * answers the same intent so no accumulated signal is thrown away.
   */
  async redirects() {
    const moved: [string, string][] = [
      ["/products/facade-architectural", "/products/perforated-aluminium-facade-panel"],
      ["/products/filtration-media", "/products/wire-mesh-filter-screen"],
      ["/products/specialty-alloys", "/products/ss-perforated-sheet"],
      ["/products/custom-to-drawing", "/products/custom-perforated-sheet"],

      /* Retired December 2026 with the filtration line. These pages were
         indexed and linked, so they 308 to the nearest thing the plant still
         makes rather than 404ing — a dead page loses the visitor, a redirect
         keeps them on a product we can actually quote. */
      ["/products/demister-pad", "/products/wire-mesh-filter-screen"],
      ["/resources/demister-pad-sizing-guide", "/resources"],
      ["/tools/demister-selector", "/tools/pattern-designer"],
      ["/tools", "/tools/pattern-designer"],
      ["/applications/petrochemical", "/applications/industrial-engineering"],
      ["/applications/marine-export", "/applications/interiors-ceilings"],

      // Common hand-typed and inbound-link variants
      ["/perforated-sheet", "/products/ss-perforated-sheet"],
      ["/demister-pads", "/products/wire-mesh-filter-screen"],
      ["/products/demister-pads", "/products/wire-mesh-filter-screen"],
      ["/jali", "/products/expanded-metal-jali"],
      ["/facade", "/products/perforated-aluminium-facade-panel"],
      ["/industries", "/applications"],
      ["/enquiry", "/quote"],
      ["/contact-us", "/contact"],
    ];
    return moved.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Hashed build assets never change under the same URL
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
