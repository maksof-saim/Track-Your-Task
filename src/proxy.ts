import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/lib/auth.config";
import {
  DEFAULT_LOCALE,
  isLocale,
  LOCALE_COOKIE,
  localePath,
  splitLocalePath,
} from "@/lib/i18n/config";

const { auth } = NextAuth(authConfig);

const AUTH_PAGES = ["/login", "/register", "/forgot-password", "/reset-password"];
// The verification link must open even for a signed-in user, so it is public
// without sending signed-in visitors away from it.
const VERIFY_PAGES = ["/verify-email"];
// Pages that exist in both languages and therefore have /en and /ur URLs.
const LOCALE_PAGES = ["/", "/privacy", "/terms"];
const LOCALE_PREFIXES = ["/tools", "/guides"];
// Public fallback the service worker serves offline; it must not redirect.
const OTHER_PUBLIC_PAGES = ["/offline"];
// Pages that render the signed-in app, so they are the only ones worth sending a
// signed-out visitor to /login for.
const APP_PAGES = [
  "/dashboard",
  "/prayer",
  "/zikr",
  "/tilawat",
  "/quran",
  "/hifazat",
  "/read",
  "/settings",
];
const APP_PREFIXES = ["/admin"];

function isAppPage(path: string): boolean {
  return (
    APP_PAGES.includes(path) ||
    APP_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))
  );
}

function isLocalizedPage(pathname: string): boolean {
  return (
    LOCALE_PAGES.includes(pathname) ||
    LOCALE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
  );
}

export default auth((req) => {
  const { pathname, search, origin } = req.nextUrl;
  const isLoggedIn = !!req.auth;

  // "/ur/tools" is the crawlable URL; the app itself renders "/tools".
  const localized = splitLocalePath(pathname);
  const path = localized ? localized.path : pathname;
  const isPublicPage = isLocalizedPage(path) || OTHER_PUBLIC_PAGES.includes(path);
  const isSignInPage = AUTH_PAGES.includes(path);
  const isAuthPage = isSignInPage || VERIFY_PAGES.includes(path);

  // A signed-in user must still be able to open the verification link; only the
  // sign-in pages themselves send them on to the dashboard.
  if (isLoggedIn && (isSignInPage || path === "/")) {
    return NextResponse.redirect(new URL("/dashboard", origin));
  }

  if (!isLoggedIn && !isAuthPage && !isPublicPage) {
    // APIs must answer like an API: a redirect to the sign-in page would reach
    // fetch() as an HTML 200 and look like success.
    if (path.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // A page the app does not have is a 404, not a detour through the sign-in
    // page: crawlers would otherwise treat every typo as a real, guarded page.
    if (!isAppPage(path)) {
      return NextResponse.next();
    }

    const loginUrl = new URL("/login", origin);
    loginUrl.searchParams.set("callbackUrl", path + search);
    return NextResponse.redirect(loginUrl);
  }

  if (localized) {
    // Rewrite to the real route and tell the server which language the URL is
    // in, so <html lang> and the copy match the link that was followed.
    const url = req.nextUrl.clone();
    url.pathname = path;
    const requestHeaders = new Headers(req.headers);
    requestHeaders.set("x-locale", localized.locale);
    const response = NextResponse.rewrite(url, { request: { headers: requestHeaders } });
    response.cookies.set(LOCALE_COOKIE, localized.locale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    if (!isPublicPage) response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  // Each public page has one URL per language, so an unprefixed visit goes to
  // the visitor's language instead of becoming a duplicate page.
  if (isLocalizedPage(path)) {
    const saved = req.cookies.get(LOCALE_COOKIE)?.value;
    const locale = isLocale(saved) ? saved : DEFAULT_LOCALE;
    return NextResponse.redirect(new URL(`${localePath(locale, path)}${search}`, origin), 308);
  }

  const response = NextResponse.next();
  if (!isPublicPage) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
});

export const config = {
  matcher: [
    "/((?!api/auth|api/register|_next/static|_next/image|favicon.ico|manifest.json|robots.txt|sitemap.xml|opengraph-image|sw.js|.*\\.(?:png|jpg|jpeg|svg|gif|webp|ico)$).*)",
  ],
};