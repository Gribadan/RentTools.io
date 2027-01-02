import Link from "next/link";
import type { ArticleCard as Article } from "@/lib/blog/catalogue";
import { articleDate } from "@/lib/blog/dates";
import { highlight } from "@/lib/blog/search";
import { localePath } from "@/lib/i18n/alternates";
import { BLOG_COPY } from "@/lib/i18n/blog-copy";
import { TOPIC_COPY } from "@/lib/i18n/blog-topic-copy";
import type { Locale } from "@/lib/i18n/translations";

export function Cover({ src, large = false, alt = "" }: { src: string | null; large?: boolean; alt?: string }) {
  if (!src) return <span className={large ? "q-im q-big" : "q-im"} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={large ? "q-im q-big" : "q-im"}
      src={src}
      alt={alt}
      width={1600}
      height={900}
      loading={large ? "eager" : "lazy"}
      fetchPriority={large ? "high" : undefined}
    />
  );
}

/** "Wi-Fi" may not be split between lines. */
const unbroken = (title: string) => title.replace(/Wi-Fi/gi, (word) => word.replace("-", "-\u2060"));

interface ArticleCardProps {
  article: Article;
  locale: Locale;
  /** Name the topic above the title. */
  withTopic?: boolean;
  /** Mark the found word in the title. */
  query?: string;
}

export function ArticleCard({ article, locale, withTopic = false, query = "" }: ArticleCardProps) {
  const [before, found, after] = highlight(article.title, query).map(unbroken);
  return (
    <Link className="q-cd" href={localePath(`/blog/${article.slug}`, locale)}>
      <Cover src={article.cover} />
      <span className="q-tt">
        {withTopic && article.topic && <small>{TOPIC_COPY[locale][article.topic].name}</small>}
        <h3>{before}{found && <mark>{found}</mark>}{after}</h3>
        <small>{BLOG_COPY[locale].minutes(article.minutes)} · <time dateTime={article.publishedAt.toISOString()}>{articleDate(article.publishedAt, locale)}</time></small>
      </span>
    </Link>
  );
}

/** The newest article at the top of the blog. */
export function LeadArticle({ article, locale }: { article: Article; locale: Locale }) {
  return (
    <Link className="q-cd q-ft" href={localePath(`/blog/${article.slug}`, locale)}>
      <Cover src={article.cover} large />
      <h3>{unbroken(article.title)}</h3>
      <p>{article.excerpt}</p>
      <small>
        {article.topic && `${TOPIC_COPY[locale][article.topic].name} · `}
        {BLOG_COPY[locale].minutes(article.minutes)} · <time dateTime={article.publishedAt.toISOString()}>{articleDate(article.publishedAt, locale)}</time>
      </small>
    </Link>
  );
}
