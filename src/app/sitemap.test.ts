import { describe, expect, it, vi } from "vitest";

const findMany = vi.hoisted(() => vi.fn());
vi.mock("@/lib/prisma", () => ({ prisma: { blogPost: { findMany } } }));
import sitemap from "./sitemap";

const post = (slug: string, locale: string, tag: string) => ({ slug, locale, tagsJson: JSON.stringify([tag]), publishedAt: new Date("2027-01-01"), updatedAt: null });

describe("sitemap", () => {
  it("lists topic pages in the languages that have enough articles, and no former tag addresses", async () => {
    findMany.mockResolvedValue([
      ...["a", "b", "c"].flatMap((slug) => [post(slug, "en", "double-bookings"), post(slug, "ru", "double-bookings")]),
      post("a", "de", "double-bookings"),
      post("d", "en", "pricing"),
    ]);
    const topics = (await sitemap()).filter((entry) => entry.url.includes("/blog/tag/"));
    expect(topics.map((entry) => new URL(entry.url).pathname)).toEqual(["/blog/tag/calendar-sync", "/ru/blog/tag/calendar-sync"]);
    expect(Object.keys(topics[0].alternates?.languages ?? {})).toEqual(["en", "ru", "x-default"]);
  });
});
