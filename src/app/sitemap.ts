import type { MetadataRoute } from "next";
import { sitemapLanguages } from "@/lib/seo";
import { LOCALES } from "@/lib/i18n/config";
import { GUIDES } from "@/content/guides";

/**
 * Bump this whenever page content changes so search engines get a stable,
 * truthful last-modified signal instead of a new timestamp on every build.
 */
const LAST_MODIFIED = new Date("2026-12-08T00:00:00.000Z");

type SitemapPage = {
  path: string;
  changeFrequency: "monthly" | "yearly";
  priority: number;
};

const PAGES: SitemapPage[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/tools", changeFrequency: "monthly", priority: 0.8 },
  { path: "/tools/tasbeeh", changeFrequency: "monthly", priority: 0.8 },
  { path: "/tools/qaza-calculator", changeFrequency: "monthly", priority: 0.8 },
  { path: "/tools/namaz-tracker", changeFrequency: "monthly", priority: 0.9 },
  { path: "/guides", changeFrequency: "monthly", priority: 0.6 },
  ...GUIDES.map((guide) => ({
    path: `/guides/${guide.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  })),
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) => {
    const languages = sitemapLanguages(page.path);
    return LOCALES.map((locale) => ({
      url: languages[locale],
      lastModified: LAST_MODIFIED,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages },
    }));
  });
}
