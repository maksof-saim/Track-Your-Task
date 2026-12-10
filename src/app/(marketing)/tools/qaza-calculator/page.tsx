import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import QazaCalculator from "@/components/QazaCalculator";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/server";
import { localeAlternates } from "@/lib/seo";
import { localePath } from "@/lib/i18n/config";
import { getGuide } from "@/content/guides";

export async function generateMetadata(): Promise<Metadata> {
  const seo = getDictionary(await getLocale()).public.seo.qaza;

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: seo.title },
    description: seo.description,
    alternates: await localeAlternates("/tools/qaza-calculator"),
  };
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8963e] focus-visible:ring-offset-2";

export default async function QazaCalculatorPage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const t = dict.public;
  const copy = t.qaza;
  const lp = (path: string) => localePath(locale, path);
  const url = `${SITE_URL}${lp("/tools/qaza-calculator")}`;
  const relatedGuides = ["qaza-namaz-ka-tareeqa", "qaza-namaz-kab-tak"].flatMap((slug) => {
    const guide = getGuide(slug);
    return guide ? [guide] : [];
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: `${SITE_NAME} – Qaza Prayer Calculator`,
        url,
        description: t.seo.qaza.description,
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
          { "@type": "ListItem", position: 3, name: copy.title, item: url },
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

      <h1 className="text-3xl leading-tight font-bold text-[#084538] sm:text-4xl">{copy.title}</h1>
      <p className="mt-3 mb-6 text-base leading-7 text-[#3a4a45]">{copy.subtitle}</p>

      <QazaCalculator />

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold text-[#084538]">{copy.howHeading}</h2>
        <ul className="list-disc space-y-2 ps-6 text-base leading-7 text-[#3a4a45]">
          {copy.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <p className="mt-4 text-base leading-7 text-[#3a4a45]">{copy.note}</p>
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
              href={lp("/tools/namaz-tracker")}
              className={`text-base text-[#0b5d4b] underline hover:text-[#084538] ${focusRing}`}
            >
              {t.tools.trackerTitle}
            </Link>
          </li>
        </ul>
      </section>
    </SiteShell>
  );
}
