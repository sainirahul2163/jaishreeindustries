import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        /* The client dashboard is already noindex; keeping it out of the
           crawl budget as well costs nothing. */
        disallow: ["/analytics", "/analytics/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.domain,
  };
}
