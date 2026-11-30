import QuranTracker from "@/components/QuranTracker";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/server";

export default async function QuranPage() {
  const t = getDictionary(await getLocale());

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-foreground">{t.quran.title}</h1>
        <p className="text-sm text-foreground/60">{t.quran.subtitle}</p>
      </div>
      <QuranTracker />
    </div>
  );
}
