import { describe, expect, it } from "vitest";
import { CHANGELOG } from "./changelog-entries";
import { SUPPORTED_LOCALES } from "./i18n/alternates";

describe("changelog entries", () => {
  it("go from the newest day to the oldest, one entry a day", () => {
    const dates = CHANGELOG.map((entry) => entry.date);
    expect(dates).toEqual([...new Set(dates)].sort().reverse());
    for (const date of dates) expect(new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10)).toBe(date);
  });

  it.each(SUPPORTED_LOCALES)("are written in %s", (locale) => {
    const texts = CHANGELOG.flatMap(({ lead, changes }) => [lead.title, ...(lead.text ? [lead.text] : []), ...changes.map((change) => change.text)].map((text) => text[locale]));
    expect(texts.filter((text) => !text?.trim())).toEqual([]);
    if (locale !== "ru") expect(texts.filter((text) => /[а-яё]/i.test(text))).toEqual([]);
  });

  it("keep titles short and without a full stop", () => {
    for (const { lead } of CHANGELOG) for (const title of Object.values(lead.title)) {
      expect(title).not.toMatch(/\.$/);
      expect(title.length).toBeLessThanOrEqual(60);
    }
  });

  it("list changes as added, improved, fixed", () => {
    const order = ["added", "improved", "fixed"];
    for (const { changes } of CHANGELOG) {
      const ranks = changes.map((change) => order.indexOf(change.kind));
      expect(ranks).toEqual([...ranks].sort());
    }
  });
});
