import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import LegalBody from "@/components/LegalBody";
import { LEGAL_UPDATED, SITE_URL } from "@/lib/site";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/server";
import { localeAlternates } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = getDictionary(await getLocale()).public.seo.terms;

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: seo.title },
    description: seo.description,
    alternates: await localeAlternates("/terms"),
  };
}

export default async function TermsPage() {
  const copy = getDictionary(await getLocale()).terms;

  return (
    <LegalPage title={copy.title} updated={LEGAL_UPDATED}>
      <LegalBody copy={copy} />
    </LegalPage>
  );
}
