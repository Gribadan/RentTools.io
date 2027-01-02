import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, expect, it, vi } from "vitest";

vi.mock("@/components/marketing-header", () => ({ MarketingHeader: () => null }));
vi.mock("@/components/site/site-footer", () => ({ SiteFooter: () => null }));
vi.mock("@/components/blog-comments", () => ({ BlogComments: (props: object) => <div data-props={JSON.stringify(props)} /> }));
vi.mock("@/lib/i18n/server", () => ({ getLocale: vi.fn(async () => "en") }));
vi.mock("@/lib/seo", () => ({ applySeoOverrides: vi.fn(async (base) => base) }));
vi.mock("@/lib/auth", () => ({ getSession: vi.fn(async () => null) }));
vi.mock("@/lib/prisma", () => ({ prisma: {
  blogPost: { findFirst: vi.fn(), findMany: vi.fn(async () => []) },
  blogComment: { findMany: vi.fn() },
  $queryRaw: vi.fn(async () => []),
} }));

import { getLocale } from "@/lib/i18n/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import BlogPostPage, { generateMetadata } from "./page";

const ADDRESS = "synthetic-reader@example.com";
const post = {
  id: 1, slug: "sample", locale: "en", title: "Sample", excerpt: "Sample", body: "Text", tldr: "", faqJson: "[]", tagsJson: "[]",
  ogImageUrl: null, status: "published", publishedAt: new Date("2027-01-01"), createdAt: new Date("2027-01-01"),
  updatedAt: null, author: { username: ADDRESS },
};
const params = Promise.resolve({ slug: "sample" });

beforeEach(() => {
  vi.mocked(prisma.blogPost.findFirst).mockResolvedValue(post as never);
  vi.mocked(prisma.blogComment.findMany).mockResolvedValue([
    { id: 1, userId: 2, body: "Useful </script><script>alert(1)</script>", status: "visible", createdAt: new Date("2027-01-01"), user: { username: ADDRESS } },
  ] as never);
});

it("does not put a commenter's or author's address anywhere on the public page", async () => {
  const page = renderToStaticMarkup(await BlogPostPage({ params }));
  expect(page).toContain("Reader");
  expect(page).not.toContain("synthetic-reader");
  expect(JSON.stringify(await generateMetadata({ params }))).not.toContain("synthetic-reader");
});

it("still lets a moderator see who wrote a comment, but not search engines", async () => {
  vi.mocked(getSession).mockResolvedValue({ userId: 1, username: "synthetic-admin", role: "superadmin" } as never);
  const page = renderToStaticMarkup(await BlogPostPage({ params }));
  expect(page).toContain(`&quot;username&quot;:&quot;${ADDRESS}&quot;`);
  expect(page).toContain('"author":{"@type":"Person","name":"Reader"}');
});

it("does not let a comment break out of the structured data", async () => {
  const page = renderToStaticMarkup(await BlogPostPage({ params }));
  expect(page).toContain("Useful \\u003c/script>");
  expect(page).not.toContain("<script>alert");
});

it("keeps hidden comments away from everybody but moderators", async () => {
  vi.mocked(getSession).mockResolvedValue(null);
  await BlogPostPage({ params });
  expect(vi.mocked(prisma.blogComment.findMany).mock.lastCall?.[0]?.where).toEqual({ postId: 1, status: "visible" });
});

it("shows the English text under another language without offering it to search engines", async () => {
  vi.mocked(getLocale).mockResolvedValue("ru");
  vi.mocked(prisma.blogPost.findFirst).mockImplementation((async ({ where }: { where: { locale: string } }) => (where.locale === "en" ? post : null)) as never);
  const page = renderToStaticMarkup(await BlogPostPage({ params }));
  expect(page).toContain("Этой статьи пока нет");
  expect(page).toContain('lang="en"');
  const metadata = await generateMetadata({ params });
  expect(metadata.robots).toMatchObject({ index: false, follow: true });
  expect(metadata.alternates?.canonical).toBe("/blog/sample");
});
