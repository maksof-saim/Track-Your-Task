import type { MetadataRoute } from "next";
import { sitemapLanguages } from "@/lib/seo";
import { LOCALES } from "@/lib/i18n/config";

const PAGES = [
  { path: "/", changeFrequency: "monthly" as const, priority: 1 },
  { path: "/tools", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/tools/tasbeeh", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/tools/qaza-calculator", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/privacy", changeFrequency: "yearly" as const, priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) => {
    const languages = sitemapLanguages(page.path);
    return LOCALES.map((locale) => ({
      url: languages[locale],
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages },
    }));
  });
}