import type { ArticleCard } from "./catalogue";
import { searchArticles } from "./search";
import { asTopic, type TopicSlug } from "./topics";

const PER_PAGE = 12;
const QUERY_LIMIT = 80;

export interface ListingParams {
  q?: string | string[];
  topic?: string | string[];
  page?: string | string[];
}

export interface Listing {
  query: string;
  topic: TopicSlug | null;
  page: number;
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

/** A search looks through all topics, so it wins over a chosen topic. */
export function readListing(params: ListingParams): Listing {
  const query = (first(params.q) ?? "").trim().slice(0, QUERY_LIMIT);
  const page = Number.parseInt(first(params.page) ?? "1", 10);
  return { query, topic: query ? null : asTopic(first(params.topic)), page: page > 1 ? Math.min(page, 1000) : 1 };
}

export function listingPath({ query, topic, page }: Partial<Listing>): string {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (topic) params.set("topic", topic);
  if (page && page > 1) params.set("page", String(page));
  return params.size > 0 ? `/blog?${params}` : "/blog";
}

export function selectArticles(articles: ArticleCard[], listing: Listing) {
  const { query, topic } = listing;
  const found = query ? searchArticles(articles, query) : topic ? articles.filter((article) => article.topics.includes(topic)) : articles;
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
  return { total: found.length, pages, shown: found.slice((listing.page - 1) * PER_PAGE, listing.page * PER_PAGE) };
}

/** First, last and the neighbours of the current page; null stands for a gap. */
export function pageNumbers(page: number, pages: number): (number | null)[] {
  const numbers = [...new Set([1, page - 1, page, page + 1, pages])].filter((number) => number >= 1 && number <= pages);
  return numbers.flatMap((number, index) => (index > 0 && number - numbers[index - 1] > 1 ? [null, number] : [number]));
}
