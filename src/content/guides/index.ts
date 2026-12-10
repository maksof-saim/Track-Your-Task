import { qazaNamazGuide } from "./qaza-namaz-ka-tareeqa";
import { namazPabandiGuide } from "./namaz-ki-pabandi";
import { subahShamAzkarGuide } from "./subah-sham-ke-azkar";
import { dailyMuhasabaGuide } from "./daily-muhasaba";
import { qazaNamazKabTakGuide } from "./qaza-namaz-kab-tak";
import { namazKiNiyatGuide } from "./namaz-ki-niyat";
import { wazuKaTareeqaGuide } from "./wazu-ka-tareeqa";
import { jumaKiNamazGuide } from "./juma-ki-namaz-kitni-rakat";
import type { Guide } from "./types";

/**
 * Every public guide. The sitemap, the /guides index and the [slug] route are
 * generated from this list, so adding a guide is a single import here.
 */
export const GUIDES: Guide[] = [
  qazaNamazGuide,
  namazPabandiGuide,
  subahShamAzkarGuide,
  dailyMuhasabaGuide,
  qazaNamazKabTakGuide,
  namazKiNiyatGuide,
  wazuKaTareeqaGuide,
  jumaKiNamazGuide,
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

export type { Guide, GuideCopy, GuideFaq, GuideSection } from "./types";
