export const PRAYERS = [
  { key: "FAJR", label: "Fajr", nafl: false },
  { key: "DHUHR", label: "Zuhr", nafl: false },
  { key: "ASR", label: "Asr", nafl: false },
  { key: "MAGHRIB", label: "Maghrib", nafl: false },
  { key: "ISHA", label: "Isha", nafl: false },
  { key: "SALAT_TAWBAH", label: "Salat ul Tawbah", nafl: true },
] as const;

export type PrayerKey = (typeof PRAYERS)[number]["key"];

export const FARD_PRAYERS = PRAYERS.filter((p) => !p.nafl);

export const STATUSES = [
  { key: "JAMAAT", label: "Jamaat", hint: "Baa-jamaat" },
  { key: "INFRADI", label: "Infradi", hint: "Akele parhi" },
  { key: "QAZA", label: "Qaza", hint: "Waqt guzar gaya" },
] as const;

export type StatusKey = (typeof STATUSES)[number]["key"];

export function getPrayerStatuses(prayerKey: PrayerKey) {
  const prayer = PRAYERS.find((p) => p.key === prayerKey);
  if (prayer?.nafl) {
    return STATUSES.filter((s) => s.key === "INFRADI");
  }
  return STATUSES;
}

export function todayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isoDateDaysAgo(days: number): string {
  const now = new Date();
  now.setDate(now.getDate() - days);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const WEEKDAY_LABELS = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  ur: ["اتوار", "پیر", "منگل", "بدھ", "جمعرات", "جمعہ", "ہفتہ"],
} as const;

const MONTH_LABELS = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  ur: ["جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون", "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"],
} as const;

// Fixed labels instead of Intl: Node and the browser format the same date
// differently for a locale (e.g. "Mon 30 Nov" vs "Mon, 30 Nov"), and whenever
// that text is rendered on the server it breaks hydration on the client.
export function formatDisplayDate(iso: string, locale: "en" | "ur" = "en"): string {
  const [y, m, d] = iso.split("-").map(Number);
  const weekday = WEEKDAY_LABELS[locale][new Date(y, m - 1, d).getDay()];
  const separator = locale === "ur" ? "، " : ", ";
  return `${weekday}${separator}${String(d).padStart(2, "0")} ${MONTH_LABELS[locale][m - 1]}`;
}

export function formatWeekday(iso: string, locale: "en" | "ur" = "en"): string {
  const [y, m, d] = iso.split("-").map(Number);
  return WEEKDAY_LABELS[locale][new Date(y, m - 1, d).getDay()];
}

export function isFriday(iso: string): boolean {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).getDay() === 5;
}

export function getPrayerLabel(prayerKey: PrayerKey, date: string): string {
  if (prayerKey === "DHUHR" && isFriday(date)) {
    return "Jummah";
  }
  const prayer = PRAYERS.find((p) => p.key === prayerKey);
  return prayer?.label || prayerKey;
}
