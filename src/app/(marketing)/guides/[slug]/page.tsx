import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import { GUIDES, getGuide } from "@/content/guides";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/server";
import { localeAlternates } from "@/lib/seo";
import { localePath } from "@/lib/i18n/config";

// Only the slugs in the registry exist; anything else is a 404 instead of a
// crawlable page generated on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

type GuidePageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  const locale = await getLocale();
  const copy = guide[locale];
  const path = `/guides/${guide.slug}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: copy.title },
    description: copy.description,
    alternates: await localeAlternates(path),
    openGraph: {
      type: "article",
      title: copy.title,
      description: copy.description,
      url: localePath(locale, path),
      siteName: SITE_NAME,
      publishedTime: copy.updated,
      modifiedTime: copy.updated,
    },
    twitter: { card: "summary_large_image", title: copy.title, description: copy.description },
  };
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8963e] focus-visible:ring-offset-2";

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const locale = await getLocale();
  const copy = guide[locale];
  const t = getDictionary(locale).public.guides;
  const lp = (path: string) => localePath(locale, path);

  const path = `/guides/${guide.slug}`;
  const url = `${SITE_URL}${lp(path)}`;
  const updated = new Intl.DateTimeFormat(locale === "ur" ? "ur-PK" : "en-GB", {
    dateStyle: "long",
  }).format(new Date(copy.updated));

  const relatedGuides = guide.related.flatMap((relatedSlug) => {
    const found = getGuide(relatedSlug);
    return found ? [found] : [];
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: copy.h1,
        description: copy.description,
        inLanguage: locale,
        datePublished: copy.updated,
        dateModified: copy.updated,
        mainEntityOfPage: url,
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "FAQPage",
        inLanguage: locale,
        mainEntity: copy.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t.breadcrumbHome,
            item: `${SITE_URL}${lp("/")}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t.breadcrumbGuides,
            item: `${SITE_URL}${lp("/guides")}`,
          },
          { "@type": "ListItem", position: 3, name: copy.h1, item: url },
        ],
      },
    ],
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <nav aria-label={t.breadcrumbGuides} className="mb-4 text-sm text-[#4a5a55]">
        <Link href={lp("/")} className={`rounded-md hover:text-[#0b5d4b] ${focusRing}`}>
          {t.breadcrumbHome}
        </Link>
        <span aria-hidden="true" className="px-1.5">
          /
        </span>
        <Link href={lp("/guides")} className={`rounded-md hover:text-[#0b5d4b] ${focusRing}`}>
          {t.breadcrumbGuides}
        </Link>
      </nav>

      <article>
        <h1 className="text-3xl leading-tight font-bold text-[#084538] sm:text-4xl">{copy.h1}</h1>
        <p className="mt-2 text-sm text-[#7a5f17]">{t.updated(updated)}</p>
        <p className="mt-4 text-base leading-7 text-[#3a4a45]">{copy.intro}</p>

        {copy.sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="mb-2 text-xl font-bold text-[#084538]">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-2 text-base leading-7 text-[#3a4a45]">
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-2 list-disc space-y-2 ps-6 text-base leading-7 text-[#3a4a45]">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="mt-10">
          <h2 className="mb-3 text-xl font-bold text-[#084538]">{t.faqHeading}</h2>
          <div className="divide-y divide-[#e3dcc8] rounded-xl border border-[#e3dcc8] bg-white">
            {copy.faqs.map((faq) => (
              <div key={faq.question} className="p-5">
                <h3 className="text-base font-bold text-[#0b5d4b]">{faq.question}</h3>
                <p className="mt-1.5 text-base leading-7 text-[#4a5a55]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-xl border border-[#e3dcc8] border-t-4 border-t-[#b8963e] bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold text-[#0b5d4b]">{copy.cta.heading}</h2>
          <p className="mt-2 text-base leading-7 text-[#4a5a55]">{copy.cta.text}</p>
          <Link
            href={lp(guide.toolPath)}
            className={`mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#0b5d4b] px-5 text-sm font-semibold text-white hover:bg-[#084538] ${focusRing}`}
          >
            {copy.cta.button}
          </Link>
        </section>

        {relatedGuides.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-3 text-xl font-bold text-[#084538]">{t.relatedHeading}</h2>
            <ul className="space-y-2">
              {relatedGuides.map((related) => (
                <li key={related.slug}>
                  <Link
                    href={lp(`/guides/${related.slug}`)}
                    className={`text-base text-[#0b5d4b] underline hover:text-[#084538] ${focusRing}`}
                  >
                    {related[locale].h1}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-8 border-t border-[#e3dcc8] pt-4 text-sm leading-6 text-[#5c6b66]">
          {copy.disclaimer}
        </p>
      </article>
    </SiteShell>
  );
}
