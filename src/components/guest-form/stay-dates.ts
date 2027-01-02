import { toBcp47 } from "@/lib/i18n/locale-tags";
import type { Locale } from "@/lib/i18n/translations";

const day = (iso: string) => new Date(`${iso}T00:00:00Z`);
const format = (locale: Locale) => new Intl.DateTimeFormat(toBcp47(locale), { day: "numeric", month: "long", timeZone: "UTC" });

export const dayName = (iso: string, locale: Locale) => format(locale).format(day(iso));

/** "6–10 January"; spaces around the dash differ between ICU versions, so they are set here. */
export function stayDates(checkIn: string, checkOut: string, locale: Locale): string {
  const dash = checkIn.slice(0, 7) === checkOut.slice(0, 7) ? "–" : " – ";
  return format(locale).formatRange(day(checkIn), day(checkOut)).replace(/\s*[–-]\s*/, dash);
}

export function nightCount(checkIn: string, checkOut: string, locale: Locale, words: Record<string, string>): string {
  const count = Math.round((day(checkOut).getTime() - day(checkIn).getTime()) / 864e5);
  return `${count} ${words[new Intl.PluralRules(toBcp47(locale)).select(count)] ?? words.other}`;
}
