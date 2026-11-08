import type { MetadataRoute } from "next";
import { applicationSlugs } from "@/lib/applications";
import { localitySlugs } from "@/lib/localities";
import { productDetails, productSlugs } from "@/lib/products";
import { resourceSlugs } from "@/lib/resources";
import { site } from "@/lib/site";

/* Evaluated once at build time — calling new Date() inside the function
   makes the route dynamic under Cache Components. */
const BUILT_AT = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;
  const now = BUILT_AT;

  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly",
  ) => ({ url: url(path), lastModified: now, changeFrequency, priority });

  return [
    entry("", 1),
    entry("/about", 0.7),
    entry("/capabilities", 0.8),
    entry("/materials", 0.7),
    entry("/certifications", 0.6),
    entry("/contact", 0.8),
    entry("/quote", 0.9),
    entry("/tools", 0.9),
    entry("/tools/pattern-designer", 0.9, "weekly"),
    entry("/tools/demister-selector", 0.9, "weekly"),
    entry("/applications", 0.8),
    ...applicationSlugs.map((s) => entry(`/applications/${s}`, 0.7)),
    entry("/products", 0.9),
    /* Priority follows commercial intent — the material and filtration pages
       are the ones enquiries arrive through. */
    ...productSlugs.map((s) =>
      entry(`/products/${s}`, productDetails[s].priority ?? 0.8),
    ),
    entry("/resources", 0.8),
    ...resourceSlugs.map((s) => entry(`/resources/${s}`, 0.7)),
    entry("/mumbai", 0.7),
    ...localitySlugs.map((s) => entry(`/mumbai/${s}`, 0.6)),
    entry("/privacy", 0.2, "yearly"),
    entry("/terms", 0.2, "yearly"),
  ].filter(
    (e, i, arr) => arr.findIndex((x) => x.url === e.url) === i,
  );
}
