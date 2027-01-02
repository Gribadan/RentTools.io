import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PRIVACY_COPY } from "@/app/privacy/copy";
import { TERMS_COPY } from "@/app/terms/copy";
import { SUPPORTED_LOCALES } from "@/lib/i18n/alternates";
import { LEGAL_LABELS } from "./labels";
import type { LegalBlock, LegalCopy } from "./types";

const PAGES = { privacy: PRIVACY_COPY, terms: TERMS_COPY };
const links = (text: string) => [...text.matchAll(/\]\(([^)]+)\)/g)].map((match) => match[1]);

function texts(block: LegalBlock): string[] {
  if (typeof block === "string") return [block];
  if ("list" in block) return block.list;
  return "table" in block ? block.table.flat() : [block.heading, block.text];
}

/** What must not differ between languages: blocks, rows, links and numbers. */
function shape(copy: LegalCopy) {
  return copy.sections.map((section) =>
    section.blocks.map((block) => {
      const all = texts(block);
      const numbers = all.join(" ").replace(/\]\([^)]+\)/g, "").match(/\d+/g) ?? [];
      return { parts: all.length, links: all.flatMap(links), numbers, bold: all.map((text) => text.split("**").length) };
    }),
  );
}

describe.each(Object.entries(PAGES))("%s text", (_, copy) => {
  it.each(SUPPORTED_LOCALES)("says the same in %s as in Russian", (locale) => {
    expect(shape(copy[locale])).toEqual(shape(copy.ru));
    expect(copy[locale].short).toHaveLength(copy.ru.short.length);
    expect(copy[locale].headline.split("*")).toHaveLength(3);
  });

  it.each(SUPPORTED_LOCALES)("is complete and translated in %s", (locale) => {
    const { headline, metaTitle, intro, short, sections } = copy[locale];
    const all = [headline, metaTitle, intro, ...short, ...sections.flatMap((section) => [section.title, ...section.blocks.flatMap(texts)])];
    expect(all.filter((text) => !text.trim())).toEqual([]);
    if (locale !== "ru") expect(all.filter((text) => /[а-яё]/i.test(text))).toEqual([]);
    expect(new Set(sections.map((section) => section.title)).size).toBe(sections.length);
  });
});

describe("profile buttons the privacy text names", () => {
  const profile = readFileSync("src/components/profile-panel.tsx", "utf8");
  it.each(SUPPORTED_LOCALES)("exist under the same names in %s", (locale) => {
    const rights = PRIVACY_COPY[locale].sections[5].blocks.slice(0, 3).flatMap(texts).join(" ");
    const names = [...rights.matchAll(/[«„“]\s?([^»“”]+?)\s?[»“”]/g)].map((match) => match[1]);
    expect(names).toHaveLength(2);
    for (const name of names) expect(profile).toContain(`"${name}"`);
  });
});

it("has every label in every language", () => {
  for (const locale of SUPPORTED_LOCALES) {
    expect(Object.keys(LEGAL_LABELS[locale])).toEqual(Object.keys(LEGAL_LABELS.ru));
    expect(Object.values(LEGAL_LABELS[locale]).every(Boolean)).toBe(true);
  }
});
