import type { ChangelogEntry, ChangelogKind } from "@/lib/changelog-entries";
import { dayAndMonth, monthName } from "@/lib/i18n/dates";
import { tie } from "@/lib/i18n/typography";
import type { Locale } from "@/lib/i18n/translations";
import { CHANGELOG_COPY, moreLabel } from "./copy";

/** A day keeps its first changes in sight on a wide screen and folds the rest. */
export const SHOWN = 3;

export interface DayView {
  date: string;
  label: string;
  lead: { kind: ChangelogKind; title: string; text?: string };
  changes: { kind: ChangelogKind; text: string }[];
  /** Button labels: a phone folds the whole list, a wide screen only what follows the third change. */
  moreDesk: string;
  morePhone: string;
}

export interface MonthView {
  key: string;
  name: string;
  year: string;
  days: DayView[];
}

export function monthsFor(entries: ChangelogEntry[], locale: Locale): MonthView[] {
  const months: MonthView[] = [];
  const copy = CHANGELOG_COPY[locale];
  for (const entry of entries) {
    const key = entry.date.slice(0, 7);
    if (months.at(-1)?.key !== key) months.push({ key, name: monthName(entry.date, locale), year: key.slice(0, 4), days: [] });
    const { kind, title, text } = entry.lead;
    months.at(-1)?.days.push({
      date: entry.date,
      label: dayAndMonth(entry.date, locale),
      lead: { kind, title: tie(title[locale]), text: text && tie(text[locale]) },
      changes: entry.changes.map((change) => ({ kind: change.kind, text: tie(change.text[locale]) })),
      moreDesk: moreLabel(copy, entry.changes.length - SHOWN, locale),
      morePhone: moreLabel(copy, entry.changes.length, locale),
    });
  }
  return months;
}

/** What is left of the history when only one kind of change is asked for. */
export function onlyKind(months: MonthView[], kind: ChangelogKind): MonthView[] {
  return months
    .map((month) => ({
      ...month,
      days: month.days
        .map((day) => ({ ...day, changes: day.changes.filter((change) => change.kind === kind) }))
        .filter((day) => day.lead.kind === kind || day.changes.length > 0),
    }))
    .filter((month) => month.days.length > 0);
}

export function countKinds(months: MonthView[]): Record<ChangelogKind, number> {
  const counts = { added: 0, improved: 0, fixed: 0 };
  for (const day of months.flatMap((month) => month.days)) {
    for (const { kind } of [day.lead, ...day.changes]) counts[kind] += 1;
  }
  return counts;
}
