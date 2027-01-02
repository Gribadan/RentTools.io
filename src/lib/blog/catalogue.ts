import { cache } from "react";
import { prisma } from "@/lib/prisma";
import type { Locale } from "@/lib/i18n/translations";
import { mainTopic, parseTags, topicsOf, type TopicSlug } from "./topics";

export interface ArticleCard {
  slug: string;
  title: string;
  excerpt: string;
  cover: string | null;
  topics: TopicSlug[];
  topic: TopicSlug | null;
  minutes: number;
  publishedAt: Date;
}

const CHARACTERS_PER_MINUTE = 1200;

/** Counted from the length, so lists can show it without loading the texts. */
export function readingMinutes(characters: number): number {
  return Math.max(1, Math.round(characters / CHARACTERS_PER_MINUTE));
}

/** Every published article of a language, newest first, without the texts. */
export const loadCatalogue = cache(async (locale: Locale): Promise<ArticleCard[]> => {
  const [posts, lengths] = await Promise.all([
    prisma.blogPost.findMany({
      where: { locale, status: "published", publishedAt: { lte: new Date() } },
      orderBy: [{ publishedAt: "desc" }, { id: "desc" }],
      select: { id: true, slug: true, title: true, excerpt: true, tagsJson: true, ogImageUrl: true, publishedAt: true },
    }),
    prisma.$queryRaw<{ id: number | bigint; characters: number | bigint }[]>`
      SELECT "id", length("body") AS "characters" FROM "BlogPost" WHERE "locale" = ${locale} AND "status" = 'published'`,
  ]);
  const charactersOf = new Map(lengths.map((row) => [Number(row.id), Number(row.characters)]));
  return posts.flatMap((post) => {
    if (!post.publishedAt) return [];
    const topics = topicsOf(parseTags(post.tagsJson));
    return [{
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      cover: post.ogImageUrl,
      topics,
      topic: mainTopic(topics),
      minutes: readingMinutes(charactersOf.get(post.id) ?? 0),
      publishedAt: post.publishedAt,
    }];
  });
});

export function countTopics(articles: ArticleCard[]): Map<TopicSlug, number> {
  const counts = new Map<TopicSlug, number>();
  for (const article of articles) {
    for (const topic of article.topics) counts.set(topic, (counts.get(topic) ?? 0) + 1);
  }
  return counts;
}
