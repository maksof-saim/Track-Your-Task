import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { GUIDES } from "@/content/guides";
import { SITE_URL } from "@/lib/site";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/server";
import { localeAlternates } from "@/lib/seo";
import { localePath } from "@/lib/i18n/config";

export async function generateMetadata(): Promise<Metadata> {
  const seo = getDictionary(await getLocale()).public.seo.guides;

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: seo.title },
    description: seo.description,
    alternates: await localeAlternates("/guides"),
  };
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8963e] focus-visible:ring-offset-2";

export default async function GuidesPage() {
  const locale = await getLocale();
  const t = getDictionary(locale).public.guides;
  const lp = (path: string) => localePath(locale, path);

  return (
    <SiteShell wide>
      <h1 className="text-3xl leading-tight font-bold text-[#084538] sm:text-4xl">{t.indexTitle}</h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-[#3a4a45]">{t.indexSubtitle}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {GUIDES.map((guide) => {
          const copy = guide[locale];

          return (
            <Link
              key={guide.slug}
              href={lp(`/guides/${guide.slug}`)}
              className={`rounded-xl border border-[#e3dcc8] border-t-4 border-t-[#b8963e] bg-white p-5 transition-colors hover:border-[#b8963e] sm:p-6 ${focusRing}`}
            >
              <h2 className="mb-2 text-lg font-bold text-[#0b5d4b]">{copy.h1}</h2>
              <p className="text-base leading-7 text-[#4a5a55]">{copy.description}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-[#7a5f17]">
                {t.readGuide}
              </span>
            </Link>
          );
        })}
      </div>
    </SiteShell>
  );
}
