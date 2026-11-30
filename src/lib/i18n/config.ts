export const LOCALES = ["en", "ur"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Cookie that stores the user's chosen language. Read on the server, written by the switcher. */
export const LOCALE_COOKIE = "locale";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  ur: "اردو",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

export function localeDir(locale: Locale): "ltr" | "rtl" {
  return locale === "ur" ? "rtl" : "ltr";
}

/** Public URL for a page in a language, e.g. localePath("ur", "/tools") -> "/ur/tools". */
export function localePath(locale: Locale, path: string): string {
  return `/${locale}${path === "/" ? "" : path}`;
}

/**
 * Splits "/ur/tools?x=1" into its language and the path the app renders, or
 * null when the URL has no language prefix. Public pages carry the prefix so
 * each language has its own crawlable URL; the rest of the app does not.
 */
export function splitLocalePath(pathname: string): { locale: Locale; path: string } | null {
  const match = /^\/(en|ur)(?=\/|$)/.exec(pathname);
  if (!match) return null;
  return { locale: match[1] as Locale, path: pathname.slice(match[0].length) || "/" };
}
