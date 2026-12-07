import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/server";
import { localeAlternates } from "@/lib/seo";
import { localePath } from "@/lib/i18n/config";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { getGuide } from "@/content/guides";

export async function generateMetadata(): Promise<Metadata> {
  const seo = getDictionary(await getLocale()).public.seo.tracker;

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: seo.title },
    description: seo.description,
    alternates: await localeAlternates("/tools/namaz-tracker"),
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: localePath(await getLocale(), "/tools/namaz-tracker"),
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  };
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8963e] focus-visible:ring-offset-2";

export default async function NamazTrackerPage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const t = dict.public;
  const copy = t.namazTracker;
  const lp = (path: string) => localePath(locale, path);
  const path = "/tools/namaz-tracker";
  const url = `${SITE_URL}${lp(path)}`;
  const relatedGuides = ["namaz-ki-pabandi", "qaza-namaz-ka-tareeqa"].flatMap((slug) => {
    const guide = getGuide(slug);
    return guide ? [guide] : [];
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: `${SITE_NAME} – Namaz Tracker`,
        url,
        description: copy.intro,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Any",
        inLanguage: locale,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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
            name: t.guides.breadcrumbHome,
            item: `${SITE_URL}${lp("/")}`,
          },
          { "@type": "ListItem", position: 2, name: t.shell.tools, item: `${SITE_URL}${lp("/tools")}` },
          { "@type": "ListItem", position: 3, name: copy.h1, item: url },
        ],
      },
    ],
  };

  return (
    <SiteShell wide>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <nav aria-label={t.shell.tools} className="mb-4 text-sm text-[#4a5a55]">
        <Link href={lp("/")} className={`rounded-md hover:text-[#0b5d4b] ${focusRing}`}>
          {t.guides.breadcrumbHome}
        </Link>
        <span aria-hidden="true" className="px-1.5">
          /
        </span>
        <Link href={lp("/tools")} className={`rounded-md hover:text-[#0b5d4b] ${focusRing}`}>
          {t.shell.tools}
        </Link>
      </nav>

      <h1 className="text-3xl leading-tight font-bold text-[#084538] sm:text-4xl">{copy.h1}</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[#3a4a45]">{copy.intro}</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/register"
          className={`inline-flex min-h-11 items-center justify-center rounded-lg bg-[#0b5d4b] px-6 text-sm font-semibold text-white hover:bg-[#084538] ${focusRing}`}
        >
          {copy.ctaPrimary}
        </Link>
        <Link
          href={lp("/tools/qaza-calculator")}
          className={`inline-flex min-h-11 items-center justify-center rounded-lg border border-[#0b5d4b] px-6 text-sm font-semibold text-[#0b5d4b] hover:bg-white ${focusRing}`}
        >
          {copy.ctaSecondary}
        </Link>
      </div>
      <p className="mt-3 text-sm text-[#5c6b66]">{copy.note}</p>

      <section className="mt-10">
        <h2 className="mb-4 text-xl font-bold text-[#084538]">{copy.featuresHeading}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {copy.features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-xl border border-[#e3dcc8] border-t-4 border-t-[#b8963e] bg-white p-5"
            >
              <h3 className="mb-2 text-base font-bold text-[#0b5d4b]">{feature.title}</h3>
              <p className="text-base leading-7 text-[#4a5a55]">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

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
        <h2 className="mb-3 text-xl font-bold text-[#084538]">{t.guides.faqHeading}</h2>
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
          href="/register"
          className={`mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#0b5d4b] px-5 text-sm font-semibold text-white hover:bg-[#084538] ${focusRing}`}
        >
          {copy.cta.button}
        </Link>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-xl font-bold text-[#084538]">{t.guides.relatedHeading}</h2>
        <ul className="space-y-2">
          {relatedGuides.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={lp(`/guides/${guide.slug}`)}
                className={`text-base text-[#0b5d4b] underline hover:text-[#084538] ${focusRing}`}
              >
                {guide[locale].h1}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={lp("/tools/tasbeeh")}
              className={`text-base text-[#0b5d4b] underline hover:text-[#084538] ${focusRing}`}
            >
              {t.tools.tasbeehTitle}
            </Link>
          </li>
        </ul>
      </section>
    </SiteShell>
  );
}
