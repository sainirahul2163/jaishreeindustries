import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Web app manifest.
 *
 * Not an attempt at a PWA — there is no service worker and nothing here works
 * offline. It exists because a buyer who adds the site to a phone's home
 * screen (common enough in this trade, where the WhatsApp handoff is the
 * conversion path) otherwise gets a screenshot thumbnail labelled with the
 * raw URL. With this they get the perforation mark and the company name.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Jai Shree",
    description: site.tagline,
    start_url: "/",
    id: "/",
    scope: "/",
    display: "browser",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    lang: "en-IN",
    dir: "ltr",
    categories: ["business", "productivity"],
    icons: [
      {
        src: "/icon.svg",
        type: "image/svg+xml",
        sizes: "any",
        purpose: "any",
      },
      {
        src: "/apple-icon",
        type: "image/png",
        sizes: "180x180",
        purpose: "any",
      },
    ],
    /* The two tools are the reason anyone would pin this site. */
    shortcuts: [
      {
        name: "Pattern designer",
        short_name: "Pattern",
        url: "/tools/pattern-designer",
        description:
          "Design a perforation pattern and check it against tooling limits",
      },
      {
        name: "Demister selector",
        short_name: "Demister",
        url: "/tools/demister-selector",
        description: "Size a knitted-mesh mist eliminator",
      },
      {
        name: "Request a quote",
        short_name: "Quote",
        url: "/quote",
        description: "Send a specification for pricing",
      },
    ],
  };
}
