/**
 * Centralized date/time utility for consistent date handling across the application.
 * All date operations should use these utilities to ensure timezone consistency.
 */

// Application timezone - using local time for day change at midnight
const APP_TIMEZONE = 'LOCAL';

// Fixed labels instead of Intl: Node and the browser can format the same date
// differently for a locale ("Monday, 30 Nov 2026" vs "Monday 30 Nov 2026"),
// and that text then breaks hydration when a page is server-rendered.
const WEEKDAY_NAMES = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ur: ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'],
} as const;

const MONTH_NAMES = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  ur: ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون', 'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'],
} as const;

/**
 * Get the current date in ISO format (YYYY-MM-DD) based on application timezone
 */
export function getCurrentDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Get date N days ago in ISO format (YYYY-MM-DD)
 */
export function getDateDaysAgo(days: number): string {
  const now = new Date();
  now.setDate(now.getDate() - days);
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format ISO date string to display format with day name (e.g., "Monday, 31 Aug 2026")
 */
export function formatDisplayDate(iso: string, locale: 'en' | 'ur' = 'en'): string {
  const [year, month, day] = iso.split('-').map(Number);
  const weekday = WEEKDAY_NAMES[locale][new Date(year, month - 1, day).getDay()];
  const separator = locale === 'ur' ? '، ' : ', ';
  return `${weekday}${separator}${String(day).padStart(2, '0')} ${MONTH_NAMES[locale][month - 1]} ${year}`;
}

/**
 * Format ISO date string to short format (e.g., "31 Aug 2026")
 */
export function formatShortDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  return `${String(day).padStart(2, '0')} ${MONTH_NAMES.en[month - 1]} ${year}`;
}

/**
 * Convert ISO date string to Date object at start of day (00:00:00 local time)
 */
export function dateToStartOfDay(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, month - 1, day, 0, 0, 0, 0);
}

/**
 * Convert ISO date string to Date object at end of day (23:59:59.999 local time)
 */
export function dateToEndOfDay(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, month - 1, day, 23, 59, 59, 999);
}

/**
 * Check if a date is in the future
 */
export function isFutureDate(iso: string): boolean {
  const today = getCurrentDate();
  return iso > today;
}

/**
 * Check if a date is today
 */
export function isToday(iso: string): boolean {
  return iso === getCurrentDate();
}

/**
 * Get the next day's date
 */
export function getNextDay(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + 1);
  const nextYear = date.getFullYear();
  const nextMonth = String(date.getMonth() + 1).padStart(2, '0');
  const nextDay = String(date.getDate()).padStart(2, '0');
  return `${nextYear}-${nextMonth}-${nextDay}`;
}

/**
 * Get the previous day's date
 */
export function getPreviousDay(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() - 1);
  const prevYear = date.getFullYear();
  const prevMonth = String(date.getMonth() + 1).padStart(2, '0');
  const prevDay = String(date.getDate()).padStart(2, '0');
  return `${prevYear}-${prevMonth}-${prevDay}`;
}

/**
 * Validate ISO date format (YYYY-MM-DD)
 */
export function isValidISODate(iso: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(iso);
}

/**
 * Get a range of dates between start and end (inclusive)
 */
export function getDateRange(startIso: string, endIso: string): string[] {
  const dates: string[] = [];
  let current = startIso;
  while (current <= endIso) {
    dates.push(current);
    current = getNextDay(current);
  }
  return dates;
}

/**
 * Check if a date is Saturday (day 6)
 */
export function isSaturday(iso: string): boolean {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getDay() === 6;
}

/**
 * Check if a date is Sunday (day 0)
 */
export function isSunday(iso: string): boolean {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getDay() === 0;
}

/**
 * Check if a date is a class day (Saturday or Sunday)
 */
export function isClassDay(iso: string): boolean {
  return isSaturday(iso) || isSunday(iso);
}

/**
 * Get the next Saturday from the given date
 */
export function getNextSaturday(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const currentDay = date.getDay();
  const daysUntilSaturday = (6 - currentDay + 7) % 7 || 7;
  date.setDate(date.getDate() + daysUntilSaturday);
  const nextYear = date.getFullYear();
  const nextMonth = String(date.getMonth() + 1).padStart(2, '0');
  const nextDay = String(date.getDate()).padStart(2, '0');
  return `${nextYear}-${nextMonth}-${nextDay}`;
}

/**
 * Get the next Sunday from the given date
 */
export function getNextSunday(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const currentDay = date.getDay();
  const daysUntilSunday = (7 - currentDay) % 7 || 7;
  date.setDate(date.getDate() + daysUntilSunday);
  const nextYear = date.getFullYear();
  const nextMonth = String(date.getMonth() + 1).padStart(2, '0');
  const nextDay = String(date.getDate()).padStart(2, '0');
  return `${nextYear}-${nextMonth}-${nextDay}`;
}

/**
 * Get the previous Saturday from the given date
 */
export function getPreviousSaturday(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const currentDay = date.getDay();
  const daysSinceSaturday = (currentDay - 6 + 7) % 7 || 7;
  date.setDate(date.getDate() - daysSinceSaturday);
  const prevYear = date.getFullYear();
  const prevMonth = String(date.getMonth() + 1).padStart(2, '0');
  const prevDay = String(date.getDate()).padStart(2, '0');
  return `${prevYear}-${prevMonth}-${prevDay}`;
}

/**
 * Get the previous Sunday from the given date
 */
export function getPreviousSunday(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const currentDay = date.getDay();
  const daysSinceSunday = currentDay || 7;
  date.setDate(date.getDate() - daysSinceSunday);
  const prevYear = date.getFullYear();
  const prevMonth = String(date.getMonth() + 1).padStart(2, '0');
  const prevDay = String(date.getDate()).padStart(2, '0');
  return `${prevYear}-${prevMonth}-${prevDay}`;
}

/**
 * Get the next class day (Saturday or Sunday) from the given date
 */
export function getNextClassDay(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const currentDay = date.getDay();

  // If it's Saturday (6), next is Sunday (0)
  if (currentDay === 6) {
    date.setDate(date.getDate() + 1);
  }
  // If it's Sunday (0), next is next Saturday (6)
  else if (currentDay === 0) {
    date.setDate(date.getDate() + 6);
  }
  // If it's Monday-Friday (1-5), next is Saturday (6)
  else {
    date.setDate(date.getDate() + (6 - currentDay));
  }

  const nextYear = date.getFullYear();
  const nextMonth = String(date.getMonth() + 1).padStart(2, '0');
  const nextDay = String(date.getDate()).padStart(2, '0');
  return `${nextYear}-${nextMonth}-${nextDay}`;
}

/**
 * Get the previous class day (Saturday or Sunday) from the given date
 */
export function getPreviousClassDay(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const currentDay = date.getDay();

  // If it's Saturday (6), previous is Sunday (0) of previous week
  if (currentDay === 6) {
    date.setDate(date.getDate() - 6);
  }
  // If it's Sunday (0), previous is Saturday (6)
  else if (currentDay === 0) {
    date.setDate(date.getDate() - 1);
  }
  // If it's Monday-Friday (1-5), previous is Sunday (0) of current week
  else {
    date.setDate(date.getDate() - currentDay);
  }

  const prevYear = date.getFullYear();
  const prevMonth = String(date.getMonth() + 1).padStart(2, '0');
  const prevDay = String(date.getDate()).padStart(2, '0');
  return `${prevYear}-${prevMonth}-${prevDay}`;
}

/**
 * Get the nearest class day (Saturday or Sunday) from the given date
 * If the date is already a class day, return it
 */
export function getNearestClassDay(iso: string): string {
  if (isClassDay(iso)) {
    return iso;
  }
  return getNextClassDay(iso);
}
/**
 * Server-side guard for "future" dates.
 * The server runs in UTC, but users live in every time zone (UTC-12 to UTC+14),
 * so a user's local "today" can be one day ahead of the server's UTC date.
 * A date is rejected only if it is in the future in EVERY time zone,
 * i.e. later than today's date in UTC+14 (the most advanced time zone).
 */
export function isFutureInEveryTimezone(iso: string): boolean {
  const todayInUtcPlus14 = new Date(Date.now() + 14 * 60 * 60 * 1000).toISOString().slice(0, 10);
  return iso > todayInUtcPlus14;
}

/**
 * Accepts a "today" date sent by the browser, but only if it can really be
 * "today" somewhere on Earth right now (UTC-12 to UTC+14).
 * Returns undefined otherwise, so the caller can fall back to the server date.
 */
export function resolveClientToday(value: string | null | undefined): string | undefined {
  if (!value || !isValidISODate(value)) return undefined;
  if (new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) !== value) return undefined;

  const now = Date.now();
  const earliest = new Date(now - 12 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const latest = new Date(now + 14 * 60 * 60 * 1000).toISOString().slice(0, 10);
  return value >= earliest && value <= latest ? value : undefined;
}