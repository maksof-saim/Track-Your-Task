import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { SITE_URL } from "@/lib/site";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/server";
import { localeAlternates } from "@/lib/seo";
import { localePath } from "@/lib/i18n/config";

export async function generateMetadata(): Promise<Metadata> {
  const seo = getDictionary(await getLocale()).public.seo.tools;

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: seo.title },
    description: seo.description,
    alternates: await localeAlternates("/tools"),
  };
}

export default async function ToolsPage() {
  const locale = await getLocale();
  const t = getDictionary(locale).public.tools;

  const tools = [
    {
      href: localePath(locale, "/tools/namaz-tracker"),
      title: t.trackerTitle,
      text: t.trackerText,
    },
    { href: localePath(locale, "/tools/tasbeeh"), title: t.tasbeehTitle, text: t.tasbeehText },
    {
      href: localePath(locale, "/tools/qaza-calculator"),
      title: t.qazaTitle,
      text: t.qazaText,
    },
  ];

  return (
    <SiteShell wide>
      <h1 className="text-3xl leading-tight font-bold text-[#084538] sm:text-4xl">{t.title}</h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-[#3a4a45]">{t.subtitle}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="rounded-xl border border-[#e3dcc8] border-t-4 border-t-[#b8963e] bg-white p-5 transition-colors hover:border-[#b8963e] sm:p-6"
          >
            <h2 className="mb-2 text-lg font-bold text-[#0b5d4b]">{tool.title}</h2>
            <p className="text-base leading-7 text-[#4a5a55]">{tool.text}</p>
          </Link>
        ))}
      </div>
    </SiteShell>
  );
}
