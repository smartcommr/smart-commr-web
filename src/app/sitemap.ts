import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { source } from "@/lib/source";

const pages = ["", "/about", "/framework", "/get-started", "/academy", "/academy/manual", "/download", "/support", "/contribute", "/releases", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...source.getPages().map((page) => ({ url: `${site.url}${page.url}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
