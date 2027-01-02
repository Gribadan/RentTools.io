import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, expect, it, vi } from "vitest";

vi.mock("@/components/marketing-header", () => ({ MarketingHeader: () => null }));
vi.mock("@/components/blog-comments", () => ({ BlogComments: (props: object) => <div data-props={JSON.stringify(props)} /> }));
vi.mock("@/lib/i18n/server", () => ({ getLocale: vi.fn(async () => "en") }));
vi.mock("@/lib/seo", () => ({ applySeoOverrides: vi.fn(async (base) => base) }));
vi.mock("@/lib/auth", () => ({ getSession: vi.fn(async () => null) }));
vi.mock("@/lib/prisma", () => ({ prisma: {
  blogPost: { findFirst: vi.fn(), findUnique: vi.fn(), findMany: vi.fn(async () => []) },
  blogComment: { findMany: vi.fn() },
  blogTag: { findMany: vi.fn(async () => []) },
} }));

import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import BlogPostPage, { generateMetadata } from "./page";

const ADDRESS = "synthetic-reader@example.com";
const post = {
  id: 1, slug: "sample", locale: "en", title: "Sample", excerpt: "Sample", body: "Text", tldr: "", faqJson: "[]", tags: "[]",
  coverImage: null, ogImage: null, status: "published", publishedAt: new Date("2027-01-01"), createdAt: new Date("2027-01-01"),
  updatedAt: null, author: { username: ADDRESS },
};
const params = Promise.resolve({ slug: "sample" });

beforeEach(() => {
  vi.mocked(prisma.blogPost.findFirst).mockResolvedValue(post as never);
  vi.mocked(prisma.blogPost.findUnique).mockResolvedValue(post as never);
  vi.mocked(prisma.blogComment.findMany).mockResolvedValue([
    { id: 1, body: "Useful", status: "visible", createdAt: new Date("2027-01-01"), user: { username: ADDRESS } },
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
