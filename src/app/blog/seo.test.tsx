import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/marketing-header", () => ({ MarketingHeader: () => null }));
vi.mock("@/components/site/site-footer", () => ({ SiteFooter: () => null }));
vi.mock("@/components/blog/search-field", () => ({ SearchField: () => null }));
vi.mock("next/navigation", () => ({
  notFound: () => { throw new Error("not found"); },
  redirect: (url: string) => { throw new Error(`redirect ${url}`); },
  permanentRedirect: (url: string) => { throw new Error(`moved ${url}`); },
}));
vi.mock("@/lib/i18n/server", () => ({ getLocale: vi.fn(async () => "ru") }));
vi.mock("@/lib/seo", () => ({ applySeoOverrides: vi.fn(async (base) => base) }));
vi.mock("@/lib/auth", () => ({ getSession: vi.fn(async () => null) }));
vi.mock("@/lib/prisma", () => ({ prisma: { blogPost: { findMany: vi.fn() }, $queryRaw: vi.fn(async () => []) } }));

import { prisma } from "@/lib/prisma";
import { applySeoOverrides } from "@/lib/seo";
import BlogIndexPage, { generateMetadata } from "./page";
import BlogTopicPage, { generateMetadata as topicMetadata } from "./tag/[slug]/page";

const posts = Array.from({ length: 14 }, (_, index) => ({
  id: index, slug: `linen-${index}`, title: `Статья ${index}`, excerpt: "", ogImageUrl: null, publishedAt: new Date("2027-01-01"),
  tagsJson: index === 0 ? '["taxes"]' : '["cleaning"]',
}));
const query = (params: object) => ({ searchParams: Promise.resolve(params) });
const topic = (slug: string) => ({ params: Promise.resolve({ slug }) });

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(prisma.blogPost.findMany).mockResolvedValue(posts as never);
});

describe("blog index", () => {
  it("keeps page two distinct in canonical and language alternatives", async () => {
    const metadata = await generateMetadata(query({ page: "2" }));
    expect(metadata.alternates).toMatchObject({ canonical: "/ru/blog?page=2", languages: { en: "/blog?page=2", de: "/de/blog?page=2" } });
    expect(metadata.robots).toBeUndefined();
  });

  it("does not let landing overrides canonicalize page two to page one", async () => {
    vi.mocked(applySeoOverrides).mockImplementationOnce(async (base) => ({ ...base, alternates: { canonical: "/blog" } }));
    expect((await generateMetadata(query({ page: "2" }))).alternates?.canonical).toBe("/ru/blog?page=2");
  });

  it("keeps searches and topic filters out of search results but lets the links be followed", async () => {
    expect((await generateMetadata(query({ q: "wi-fi" }))).robots).toEqual({ index: false, follow: true });
    expect((await generateMetadata(query({ topic: "cleaning" }))).robots).toEqual({ index: false, follow: true });
  });

  it("loads the articles of the requested language without their texts", async () => {
    await BlogIndexPage(query({}));
    const call = vi.mocked(prisma.blogPost.findMany).mock.calls[0][0];
    expect(call).toMatchObject({ where: { locale: "ru", status: "published" } });
    expect(call?.select).not.toHaveProperty("body");
  });

  it("sends former tag filters and missing pages to an address that exists", async () => {
    await expect(BlogIndexPage(query({ tag: " iCal " }))).rejects.toThrow("moved /ru/blog/tag/calendar-sync");
    await expect(BlogIndexPage(query({ tag: "nope" }))).rejects.toThrow("moved /ru/blog");
    await expect(BlogIndexPage(query({ page: "9" }))).rejects.toThrow("redirect /ru/blog?page=2");
  });
});

describe("topic pages", () => {
  it("has its own address in every language", async () => {
    const metadata = await topicMetadata(topic("cleaning"));
    expect(metadata.alternates).toMatchObject({ canonical: "/ru/blog/tag/cleaning", languages: { en: "/blog/tag/cleaning" } });
    expect(metadata.robots).toBeUndefined();
  });

  it("keeps a topic with hardly any articles out of search results", async () => {
    expect((await topicMetadata(topic("taxes"))).robots).toEqual({ index: false, follow: true });
  });

  it("moves former tags and refuses unknown ones", async () => {
    await expect(BlogTopicPage(topic("self-hosting"))).rejects.toThrow("moved /ru/blog/tag/tools");
    await expect(BlogTopicPage(topic("nope"))).rejects.toThrow("not found");
  });

  it("puts every article of the topic into the page", async () => {
    const page = renderToStaticMarkup(await BlogTopicPage(topic("cleaning")));
    for (const post of posts.slice(1)) expect(page).toContain(`/ru/blog/${post.slug}"`);
    expect(page).not.toContain('/ru/blog/linen-0"');
  });
});
