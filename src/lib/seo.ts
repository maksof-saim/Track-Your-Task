import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { getLocale } from "@/lib/i18n/server";
import { LOCALES, localePath, type Locale } from "@/lib/i18n/config";

/**
 * Absolute URLs for a public page in every language, plus a self-referencing
 * canonical. Search engines need these to pair /en and /ur versions instead of
 * treating them as duplicates.
 */
function languageUrls(path: string): Record<Locale, string> {
  return LOCALES.reduce(
    (urls, locale) => ({ ...urls, [locale]: `${SITE_URL}${localePath(locale, path)}` }),
    {} as Record<Locale, string>,
  );
}

export async function localeAlternates(path: string): Promise<Metadata["alternates"]> {
  const locale = await getLocale();
  const urls = languageUrls(path);

  return {
    canonical: urls[locale],
    languages: {
      ...urls,
      "x-default": urls.en,
    },
  };
}

/** hreflang map for sitemap entries. */
export function sitemapLanguages(path: string) {
  const urls = languageUrls(path);
  return { ...urls, "x-default": urls.en };
}
