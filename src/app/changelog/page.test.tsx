import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { ChangelogEntry } from "@/lib/changelog-entries";
import { localePath, SUPPORTED_LOCALES } from "@/lib/i18n/alternates";
import type { Locale } from "@/lib/i18n/translations";
import { CHANGELOG_COPY, moreLabel } from "./copy";
import { countKinds, monthsFor, onlyKind } from "./view";

const state = vi.hoisted((): { locale: Locale; entries: unknown[] } => ({ locale: "ru", entries: [] }));
vi.mock("@/lib/i18n/server", () => ({ getLocale: async () => state.locale }));
vi.mock("@/lib/seo", () => ({ applySeoOverrides: async (base: object) => base }));
vi.mock("@/components/marketing-header", () => ({ MarketingHeader: () => null }));
vi.mock("@/components/site/site-footer", () => ({ SiteFooter: () => null }));
vi.mock("@/lib/changelog-entries", () => ({ get CHANGELOG() { return state.entries; } }));

import ChangelogPage, { generateMetadata } from "./page";

const all = (text: string) => ({ en: text, ru: text, de: text, fr: text, es: text });
const entry = (date: string, kind: "added" | "fixed", changes: number): ChangelogEntry => ({
  date,
  lead: { kind, title: all(`Lead ${date}`) },
  changes: Array.from({ length: changes }, (_, index) => ({ kind: "improved", text: all(`Change ${index} of ${date}`) })),
});
const ENTRIES = [entry("2026-10-30", "fixed", 0), entry("2026-10-22", "added", 1), entry("2026-05-25", "fixed", 4), entry("2026-05-22", "added", 5)];

beforeEach(() => {
  state.locale = "ru";
  state.entries = ENTRIES;
});

describe("history", () => {
  it("is grouped by month with dates in the reader's language", () => {
    const months = monthsFor(ENTRIES, "ru");
    expect(months.map((month) => [month.name, month.year, month.days.length])).toEqual([["Октябрь", "2026", 2], ["Май", "2026", 2]]);
    expect(months[0].days[0].label).toBe("30 октября");
    expect(monthsFor(ENTRIES, "en")[0].days[0].label).toBe("October 30");
  });

  it("keeps only the chosen kind and drops empty months", () => {
    const months = monthsFor(ENTRIES, "ru");
    expect(countKinds(months)).toEqual({ added: 2, improved: 10, fixed: 2 });
    const added = onlyKind(months, "added");
    expect(added.flatMap((month) => month.days.map((day) => [day.date, day.changes.length]))).toEqual([["2026-10-22", 0], ["2026-05-22", 0]]);
    expect(countKinds(onlyKind(months, "improved")).improved).toBe(10);
  });

  it("declines the number of hidden changes", () => {
    expect([1, 3, 7, 21].map((count) => moreLabel(CHANGELOG_COPY.ru, count, "ru"))).toEqual(["Ещё 1 изменение", "Ещё 3 изменения", "Ещё 7 изменений", "Ещё 21 изменение"]);
    expect(moreLabel(CHANGELOG_COPY.en, 1, "en")).toBe("1 more change");
  });
});

describe("page", () => {
  it("folds long days only", async () => {
    const html = renderToStaticMarkup(await ChangelogPage());
    const classes = [...html.matchAll(/<article class="([^"]+)" id="([^"]+)"/g)].map((match) => [match[2], match[1]]);
    expect(classes).toEqual([["2026-10-30", "day"], ["2026-10-22", "day"], ["2026-05-25", "day several folded"], ["2026-05-22", "day long several folded"]]);
    expect(html).toContain("Ещё 2 изменения");
    expect(html).toContain("Ещё 5 изменений");
  });

  it("says so when there is nothing yet", async () => {
    state.entries = [];
    const html = renderToStaticMarkup(await ChangelogPage());
    expect(html).toContain(CHANGELOG_COPY.ru.emptyTitle);
    expect(html).not.toContain("aria-pressed");
  });

  it.each(SUPPORTED_LOCALES)("has its own address, siblings and copy in %s", async (locale) => {
    state.locale = locale;
    const meta = await generateMetadata();
    expect(meta.alternates?.canonical).toBe(localePath("/changelog", locale));
    expect(Object.keys(meta.alternates?.languages ?? {})).toHaveLength(SUPPORTED_LOCALES.length + 1);
    expect(Object.keys(CHANGELOG_COPY[locale])).toEqual(Object.keys(CHANGELOG_COPY.ru));
    expect(Object.values(CHANGELOG_COPY[locale]).every(Boolean)).toBe(true);
  });
});
