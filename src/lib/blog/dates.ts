import { toBcp47 } from "@/lib/i18n/locale-tags";
import type { Locale } from "@/lib/i18n/translations";

/** "2 January"; the year is added only when it is not the current one. */
export function articleDate(date: Date, locale: Locale, now = new Date()): string {
  const sameYear = date.getUTCFullYear() === now.getUTCFullYear();
  return date
    .toLocaleDateString(toBcp47(locale), { day: "numeric", month: "long", year: sameYear ? undefined : "numeric", timeZone: "UTC" })
    .replace(/\s?г\.$/, "");
}
