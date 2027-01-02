import { localePath } from "@/lib/i18n/alternates";
import { BLOG_COPY } from "@/lib/i18n/blog-copy";
import type { Locale } from "@/lib/i18n/translations";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://renttools.io";

/** Home › Blog › …, with names in the language of the page. */
export function breadcrumbSchema(locale: Locale, ...below: { name: string; path: string }[]) {
  const t = BLOG_COPY[locale];
  const trail = [{ name: t.home, path: "/" }, { name: t.metaTitle, path: "/blog" }, ...below];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${localePath(path, locale)}`.replace(/\/$/, ""),
    })),
  };
}

interface ArticleSchemaInput {
  url: string;
  post: {
    title: string; excerpt: string; locale: string; publishedAt: Date | null; updatedAt: Date | null;
    ogImageUrl: string | null; ogImageWidth: number | null; ogImageHeight: number | null;
  };
  author: string | null;
  tags: string[];
  section: string;
  words: number;
  minutes: number;
  comments: { author: string; body: string; createdAt: Date }[];
}

export function articleSchema({ url, post, author, tags, section, words, minutes, comments }: ArticleSchemaInput) {
  const published = post.publishedAt?.toISOString();
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: published,
    dateModified: post.updatedAt?.toISOString() ?? published,
    // The language of the text, also when a translation is missing.
    inLanguage: post.locale,
    keywords: tags.length > 0 ? tags.join(", ") : undefined,
    articleSection: section,
    wordCount: words,
    timeRequired: `PT${minutes}M`,
    image: post.ogImageUrl
      ? { "@type": "ImageObject", url: post.ogImageUrl, width: post.ogImageWidth ?? undefined, height: post.ogImageHeight ?? undefined }
      : undefined,
    author: { "@type": "Person", name: author ?? "RentTools", url: `${SITE_URL}/blog` },
    publisher: {
      "@type": "Organization",
      name: "RentTools",
      url: SITE_URL,
      // Google rejects an SVG logo here.
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
    },
    commentCount: comments.length,
    comment: comments.length > 0
      ? comments.map((comment) => ({
          "@type": "Comment",
          text: comment.body,
          dateCreated: comment.createdAt.toISOString(),
          author: { "@type": "Person", name: comment.author },
        }))
      : undefined,
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}
