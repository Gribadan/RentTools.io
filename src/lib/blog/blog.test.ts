import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/prisma", () => ({ prisma: {} }));

import { ARTICLE_COPY, BLOG_COPY, COMMENT_COPY } from "@/lib/i18n/blog-copy";
import { SECTION_COPY, TOPIC_COPY } from "@/lib/i18n/blog-topic-copy";
import { readingMinutes, type ArticleCard } from "./catalogue";
import { articleDate } from "./dates";
import { listingPath, pageNumbers, readListing, selectArticles } from "./listing";
import { highlight, searchArticles } from "./search";
import { sectionOf, sectionsOf } from "./sections";
import { addressOfTag, mainTopic, topicsOf, TOPICS } from "./topics";

const card = (slug: string, more: Partial<ArticleCard> = {}): ArticleCard => ({
  slug, title: slug, excerpt: "", cover: null, topics: ["cleaning"], topic: "cleaning", minutes: 1, publishedAt: new Date("2027-01-01"), ...more,
});

describe("topics", () => {
  it("names the most specific topic of an article with several", () => {
    const topics = topicsOf(["airbnb", "ical", "cleaning", "host-tips"]);
    expect(topics).toEqual(["cleaning", "airbnb", "calendar-sync"]);
    expect(mainTopic(topics)).toBe("calendar-sync");
    expect(mainTopic(topicsOf(["vrbo"]))).toBeNull();
  });

  it("knows where every former tag address leads", () => {
    expect(addressOfTag("double-bookings")).toBe("/blog/tag/calendar-sync");
    expect(addressOfTag("gdpr")).toBe("/blog/tag/taxes");
    expect(addressOfTag("vrbo")).toBe("/blog?q=Vrbo");
    expect(addressOfTag("unknown")).toBeNull();
  });

  it("covers every tag used by the articles", () => {
    const folder = join(process.cwd(), "content/blog");
    const tags = new Set(readdirSync(folder).filter((file) => file.endsWith(".md")).flatMap((file) => {
      const list = readFileSync(join(folder, file), "utf8").match(/^tags:\r?\n((?: +- .*\r?\n)+)/m)?.[1] ?? "";
      return [...list.matchAll(/- ([a-z0-9-]+)/g)].map((match) => match[1]);
    }));
    expect(tags.size).toBeGreaterThan(5);
    expect([...tags].filter((tag) => addressOfTag(tag) === null)).toEqual([]);
  });
});

describe("sections", () => {
  it("places the published articles by hand and new ones by their address", () => {
    expect(sectionOf("cleaner-pay-short-term-rental")).toBe("cleaner");
    expect(sectionOf("new-linen-question")).toBe("supplies");
    expect(sectionOf("something-else")).toBe("other");
  });

  it("keeps a small topic as one list", () => {
    expect(sectionsOf([card("a"), card("b")])).toMatchObject([{ key: null }]);
  });

  it("orders sections by size and gathers the tiny ones at the end without losing articles", () => {
    const articles = [
      ...Array.from({ length: 3 }, (_, index) => card(`linen-${index}`)),
      ...Array.from({ length: 6 }, (_, index) => card(`cleaner-${index}`)),
      card("parking-1"), card("insurance-1"), card("unsorted"),
    ];
    const sections = sectionsOf(articles);
    expect(sections.map(({ key, articles: list }) => [key, list.length])).toEqual([["cleaner", 6], ["supplies", 3], ["other", 3]]);
  });
});

describe("search", () => {
  const articles = [
    { title: "Расписание", excerpt: "Как спланировать уборку" },
    { title: "Уборка в день заезда", excerpt: "" },
    { title: "Ménage à temps", excerpt: "" },
    { title: "Всё про Wi-Fi", excerpt: "" },
  ];

  it("ignores endings, case and accents, and puts titles first", () => {
    expect(searchArticles(articles, "УБОРКИ").map((article) => article.title)).toEqual(["Уборка в день заезда", "Расписание"]);
    expect(searchArticles(articles, "menage")).toHaveLength(1);
    expect(searchArticles(articles, "все про wi-fi")).toHaveLength(1);
    expect(searchArticles(articles, "бассейн")).toEqual([]);
    expect(searchArticles(articles, " ?! ")).toEqual([]);
  });

  it("marks the whole word and keeps the title intact", () => {
    expect(highlight("Ménage à temps", "menage")).toEqual(["", "Ménage", " à temps"]);
    expect(highlight("Всё про Wi-Fi: скорость", "wi-fi")).toEqual(["Всё про ", "Wi-Fi", ": скорость"]);
    expect(highlight("Расписание", "уборка")).toEqual(["Расписание", "", ""]);
  });
});

describe("listing", () => {
  it("reads the address safely and lets a search win over a topic", () => {
    expect(readListing({ q: ["  wi-fi "], topic: "pricing", page: "-3" })).toEqual({ query: "wi-fi", topic: null, page: 1 });
    expect(readListing({ topic: "nope", page: "abc" })).toEqual({ query: "", topic: null, page: 1 });
    expect(listingPath({ topic: "pricing", page: 2 })).toBe("/blog?topic=pricing&page=2");
    expect(listingPath({ page: 1 })).toBe("/blog");
  });

  it("cuts pages of twelve", () => {
    const articles = Array.from({ length: 25 }, (_, index) => card(`a-${index}`));
    const last = selectArticles(articles, { query: "", topic: null, page: 3 });
    expect([last.total, last.pages, last.shown.length]).toEqual([25, 3, 1]);
    expect(pageNumbers(5, 12)).toEqual([1, null, 4, 5, 6, null, 12]);
    expect(pageNumbers(1, 2)).toEqual([1, 2]);
  });
});

describe("texts", () => {
  it("names the year only when it is not the current one", () => {
    const now = new Date("2027-01-02T12:00:00Z");
    expect(articleDate(new Date("2027-01-02T00:30:00Z"), "ru", now)).toBe("2 января");
    expect(articleDate(new Date("2026-12-28T00:00:00Z"), "ru", now)).toBe("28 декабря 2026");
    expect(readingMinutes(100)).toBe(1);
  });

  it("uses the right word form after a number", () => {
    expect([1, 2, 5, 11, 21, 54, 112].map(BLOG_COPY.ru.articles)).toEqual(["1 статья", "2 статьи", "5 статей", "11 статей", "21 статья", "54 статьи", "112 статей"]);
    expect(BLOG_COPY.fr.articles(0)).toBe("0 article");
    expect(ARTICLE_COPY.ru.parts(3)).toBe("3 части");
  });

  it("has every text in every language", () => {
    for (const locale of ["ru", "de", "fr", "es"] as const) {
      for (const copies of [BLOG_COPY, ARTICLE_COPY, COMMENT_COPY, TOPIC_COPY, SECTION_COPY]) expect(Object.keys(copies[locale])).toEqual(Object.keys(copies.en));
      expect(Object.values(COMMENT_COPY[locale]).every(Boolean)).toBe(true);
      expect(Object.values(SECTION_COPY[locale]).every(Boolean)).toBe(true);
    }
    expect(Object.keys(TOPIC_COPY.en)).toEqual(TOPICS.map((topic) => topic.slug));
  });
});
