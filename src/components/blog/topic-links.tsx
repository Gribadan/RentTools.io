import Link from "next/link";
import type { CSSProperties } from "react";
import { listingPath } from "@/lib/blog/listing";
import { TOPICS, type TopicSlug } from "@/lib/blog/topics";
import { localePath } from "@/lib/i18n/alternates";
import { BLOG_COPY } from "@/lib/i18n/blog-copy";
import { TOPIC_COPY } from "@/lib/i18n/blog-topic-copy";
import type { Locale } from "@/lib/i18n/translations";

const WIDEST = 60;

interface TopicLinksProps {
  locale: Locale;
  counts: Map<TopicSlug, number>;
}

/** Topics above the list; the bar of a topic is as long as the number of its articles. */
export function TopicFilter({ locale, counts, total, chosen }: TopicLinksProps & { total: number; chosen: TopicSlug | "all" | null }) {
  const t = BLOG_COPY[locale];
  const items = [
    { key: "all" as const, tone: "all", name: t.all, count: total, href: "/blog" },
    ...TOPICS.map(({ slug, tone }) => ({ key: slug, tone, name: TOPIC_COPY[locale][slug].name, count: counts.get(slug) ?? 0, href: listingPath({ topic: slug }) })),
  ];
  return (
    <nav className="q-tp" aria-label={t.topics}>
      {items.filter((item) => item.key === "all" || item.count > 0).map((item) => (
        <Link
          key={item.key}
          className={`q-tb ${item.tone}`}
          style={{ "--n": Math.min(item.count, WIDEST) } as CSSProperties}
          href={localePath(item.href, locale)}
          scroll={false}
          aria-current={item.key === chosen ? "true" : undefined}
        >
          <span className="tx">{item.name}</span>
          <i className="tx">{item.count}</i>
        </Link>
      ))}
    </nav>
  );
}

export function OtherTopics({ locale, counts, current }: TopicLinksProps & { current: TopicSlug }) {
  const t = BLOG_COPY[locale];
  return (
    <section className="g-o">
      <div className="in">
        <h2>{t.otherTopics}</h2>
        <nav className="q-tp" aria-label={t.otherTopics}>
          {TOPICS.filter(({ slug }) => slug !== current && counts.has(slug)).map(({ slug, tone }) => (
            <Link key={slug} className={`q-tb ${tone}`} href={localePath(`/blog/tag/${slug}`, locale)}>
              <span className="tx">{TOPIC_COPY[locale][slug].name}</span>
              <i className="tx">{counts.get(slug)}</i>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
