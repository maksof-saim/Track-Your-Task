"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { LOCALE_COOKIE, localeDir, localePath, splitLocalePath, type Locale } from "./config";
import { getDictionary, type Dictionary } from "./dictionaries";

type I18nValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: Dictionary;
};

const I18nContext = createContext<I18nValue | null>(null);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  // <html lang/dir> is rendered by the server; a client-side language change
  // has to update it too, otherwise the document keeps announcing the old one.
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = localeDir(locale);
  }, [locale]);

  return (
    <I18nContext.Provider value={{ locale, dir: localeDir(locale), t: getDictionary(locale) }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside LocaleProvider");
  return value;
}

/** Stores the chosen language; the caller refreshes so server components pick it up. */
export function setLocaleCookie(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/**
 * Saves the choice on the account as well, so the same user gets it on other
 * devices. The cookie switches the UI immediately; the network call is best
 * effort and never blocks the refresh.
 */
export async function saveLocale(locale: Locale) {
  setLocaleCookie(locale);
  try {
    await fetch("/api/account", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locale }),
    });
  } catch {
    // The cookie already switched this device, so a failed save is not fatal.
  }
}

/**
 * Switches the signed-in app to the other language. A `/en/...` or `/ur/...` URL
 * names its language, and the proxy resets the cookie to that prefix on every
 * request, so refreshing such a page would silently keep it in the old
 * language. Those pages move to the same page under the other prefix instead.
 */
export function useLocaleSwitch() {
  const router = useRouter();
  const { locale } = useI18n();

  return (next: Locale = locale === "ur" ? "en" : "ur") => {
    const current = splitLocalePath(window.location.pathname);
    if (current && current.locale !== next) {
      const target = `${localePath(next, current.path)}${window.location.search}`;
      // A full load, so the server renders the new language and <html> with it.
      // The save is best effort: a slow or failed request must not block the switch.
      const saved = Promise.race([
        saveLocale(next),
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ]);
      void saved.finally(() => window.location.assign(target));
      return;
    }
    void saveLocale(next);
    router.refresh();
  };
}
