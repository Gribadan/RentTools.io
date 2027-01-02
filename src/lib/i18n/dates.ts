import type { Locale } from "@/lib/i18n/translations";

const LOCALES: Record<Locale, string> = { en: "en-US", ru: "ru-RU", de: "de-DE", fr: "fr-FR", es: "es-ES" };

function format(day: string, locale: Locale, options: Intl.DateTimeFormatOptions): string {
  const text = new Intl.DateTimeFormat(LOCALES[locale], { ...options, timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));
  return text.replace(/\s?г\.$/, "");
}

/** "2 января 2027" for an ISO day. */
export const fullDay = (day: string, locale: Locale) => format(day, locale, { day: "numeric", month: "long", year: "numeric" });

/** "2 января" */
export const dayAndMonth = (day: string, locale: Locale) => format(day, locale, { day: "numeric", month: "long" });

/** "Январь" */
export function monthName(day: string, locale: Locale): string {
  const name = format(day, locale, { month: "long" });
  return name.charAt(0).toUpperCase() + name.slice(1);
}
