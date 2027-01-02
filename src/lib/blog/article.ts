import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { DEFAULT_LOCALE, localePath, SUPPORTED_LOCALES } from "@/lib/i18n/alternates";
import type { Locale } from "@/lib/i18n/translations";

const findPublished = (slug: string, locale: Locale) =>
  prisma.blogPost.findFirst({
    where: { slug, locale, status: "published", publishedAt: { lte: new Date() } },
    include: { author: { select: { username: true } } },
  });

/**
 * The article in the visitor's language, or in English when there is no
 * translation yet. The English text under another language address must stay
 * out of search results, so callers have to respect `untranslated`.
 */
export const loadArticle = cache(async (slug: string, locale: Locale) => {
  const native = await findPublished(slug, locale);
  if (native) return { post: native, untranslated: false };
  const english = locale === DEFAULT_LOCALE ? null : await findPublished(slug, DEFAULT_LOCALE);
  return english && { post: english, untranslated: true };
});

/** Addresses of the languages this article really exists in. */
export async function articleLanguages(slug: string): Promise<Record<string, string>> {
  const rows = await prisma.blogPost.findMany({
    where: { slug, status: "published", publishedAt: { lte: new Date() } },
    select: { locale: true },
  });
  const present = new Set(rows.map((row) => row.locale));
  return Object.fromEntries(
    SUPPORTED_LOCALES.filter((locale) => present.has(locale)).map((locale) => [locale, localePath(`/blog/${slug}`, locale)]),
  );
}

export const loadComments = (postId: number, withHidden: boolean) =>
  prisma.blogComment.findMany({
    where: { postId, status: withHidden ? { in: ["visible", "hidden"] } : "visible" },
    orderBy: { createdAt: "asc" },
    include: { user: { select: { username: true } } },
  });

export interface Question {
  q: string;
  a: string;
}

function isQuestion(value: unknown): value is Question {
  if (typeof value !== "object" || value === null) return false;
  const { q, a } = value as Partial<Record<keyof Question, unknown>>;
  return typeof q === "string" && typeof a === "string";
}

export function parseQuestions(json: string): Question[] {
  try {
    const parsed: unknown = JSON.parse(json);
    return Array.isArray(parsed) ? parsed.filter(isQuestion) : [];
  } catch {
    return [];
  }
}

export function countWords(markdown: string): number {
  return markdown.replace(/```[\s\S]*?```/g, "").split(/\s+/).filter(Boolean).length;
}
