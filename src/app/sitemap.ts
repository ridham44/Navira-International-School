import type { MetadataRoute } from "next";

import { site } from "@/config/site";
import { stages } from "@/content/academics";
import { news } from "@/content/school";

const staticRoutes = [
  "",
  "/about",
  "/about/vision-mission",
  "/about/leadership",
  "/academics",
  "/campus",
  "/beyond-academics",
  "/beyond-academics/sports",
  "/beyond-academics/arts-culture",
  "/beyond-academics/technology-innovation",
  "/life",
  "/life/events",
  "/life/gallery",
  "/news",
  "/admissions",
  "/admissions/process",
  "/faqs",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  return [
    ...staticRoutes.map((r) => ({
      url: `${base}${r}`,
      changeFrequency: "monthly" as const,
      priority: r === "" ? 1 : r.startsWith("/admissions") ? 0.9 : 0.7,
    })),
    ...stages.map((s) => ({ url: `${base}/academics/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...news.map((n) => ({ url: `${base}/news/${n.slug}`, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
