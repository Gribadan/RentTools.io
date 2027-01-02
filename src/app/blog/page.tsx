import type { Metadata } from "next";
import Link from "next/link";
import { permanentRedirect, redirect } from "next/navigation";
import { ArticleCard, LeadArticle } from "@/components/blog/article-card";
import { BlogCta } from "@/components/blog/blog-cta";
import { Pagination } from "@/components/blog/pagination";
import { SearchField } from "@/components/blog/search-field";
import { SuggestButton } from "@/components/blog/suggest-button";
import { TopicFilter } from "@/components/blog/topic-links";
import { JsonLd } from "@/components/json-ld";
import { MarketingHeader } from "@/components/marketing-header";
import { Headline } from "@/components/site/accent";
import { SiteFooter } from "@/components/site/site-footer";
import { getSession } from "@/lib/auth";
import { countTopics, loadCatalogue, type ArticleCard as Article } from "@/lib/blog/catalogue";
import { listingPath, readListing, selectArticles, type Listing, type ListingParams } from "@/lib/blog/listing";
import { addressOfTag } from "@/lib/blog/topics";
import { localePath, localizedAlternates } from "@/lib/i18n/alternates";
import { BLOG_COPY } from "@/lib/i18n/blog-copy";
import { TOPIC_COPY } from "@/lib/i18n/blog-topic-copy";
import { toOgLocale } from "@/lib/i18n/locale-tags";
import { getLocale } from "@/lib/i18n/server";
import type { Locale } from "@/lib/i18n/translations";
import { applySeoOverrides } from "@/lib/seo";
import "@/styles/blog.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://renttools.io";

type SearchParams = Promise<ListingParams & { tag?: string }>;

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const listing = readListing(await searchParams);
  const locale = await getLocale();
  const t = BLOG_COPY[locale];
  const alternates = localizedAlternates(listingPath(listing), locale);
  const title = `${t.metaTitle} · RentTools`;
  const metadata = await applySeoOverrides<Metadata>({
    title: t.metaTitle,
    description: t.metaDescription,
    alternates,
    openGraph: { type: "website", title, description: t.metaDescription, url: alternates.canonical, siteName: "RentTools", locale: toOgLocale(locale), images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description: t.metaDescription },
  }, "/blog", locale);
  const narrowed = Boolean(listing.query || listing.topic);
  // Landing-page overrides must not collapse the archive onto page one.
  if (listing.page > 1 || narrowed) {
    metadata.alternates = alternates;
    metadata.openGraph = { ...metadata.openGraph, url: alternates.canonical };
  }
  // Topics have pages of their own; the same lists here are navigation.
  if (narrowed) metadata.robots = { index: false, follow: true };
  return metadata;
}

function blogSchema(articles: Article[], locale: Locale) {
  const url = `${SITE_URL}${localePath("/blog", locale)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url}#blog`,
    url,
    name: "RentTools blog",
    description: BLOG_COPY[locale].metaDescription,
    inLanguage: locale,
    publisher: { "@id": `${SITE_URL}/#organization` },
    blogPost: articles.slice(0, 10).map((article) => ({
      "@type": "BlogPosting",
      headline: article.title,
      description: article.excerpt,
      url: `${SITE_URL}${localePath(`/blog/${article.slug}`, locale)}`,
      datePublished: article.publishedAt.toISOString(),
      image: article.cover ?? undefined,
    })),
  };
}

function listHeading(listing: Listing, total: number, pages: number, locale: Locale): [title: string, note: string] {
  const t = BLOG_COPY[locale];
  if (listing.query) return [t.found(listing.query), t.articles(total)];
  if (listing.topic) return [TOPIC_COPY[locale][listing.topic].name, t.articles(total)];
  return listing.page > 1 ? [t.allArticles, t.pageOf(listing.page, pages)] : [t.more, ""];
}

export default async function BlogIndexPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const locale = await getLocale();
  if (typeof params.tag === "string") permanentRedirect(localePath(addressOfTag(params.tag.trim().toLowerCase()) ?? "/blog", locale));

  const t = BLOG_COPY[locale];
  const listing = readListing(params);
  const [articles, session] = await Promise.all([loadCatalogue(locale), getSession()]);
  const { total, pages, shown } = selectArticles(articles, listing);
  if (listing.page > pages) redirect(localePath(listingPath({ ...listing, page: pages }), locale));

  const landing = !listing.query && !listing.topic && listing.page === 1;
  const fresh = landing ? shown.slice(0, 4) : [];
  const rest = shown.slice(fresh.length);
  const [title, note] = listHeading(listing, total, pages, locale);

  return (
    <div className="editorial site blog">
      {landing && <JsonLd data={blogSchema(shown, locale)} />}
      <MarketingHeader />
      <main>
        <section className="q-bh">
          <div className="in">
            <div className="q-bt">
              <div>
                <h1><Headline text={t.title} /></h1>
                <p>{t.intro}</p>
              </div>
              <SearchField locale={locale} query={listing.query} />
            </div>
            <TopicFilter locale={locale} counts={countTopics(articles)} total={articles.length} chosen={listing.query ? null : listing.topic ?? "all"} />
          </div>
        </section>
        <section className="q-ls" id="list">
          <div className="in">
            {fresh.length > 0 && (
              <>
                <div className="q-lh"><h2>{t.fresh}</h2></div>
                <div className="q-nw">
                  <LeadArticle article={fresh[0]} locale={locale} />
                  <div className="q-sd">
                    {fresh.slice(1).map((article) => <ArticleCard key={article.slug} article={article} locale={locale} withTopic />)}
                  </div>
                </div>
              </>
            )}
            <div aria-live="polite">{rest.length > 0 && <div className="q-lh"><h2>{title}</h2>{note && <span>{note}</span>}</div>}</div>
            {rest.length > 0 && (
              <div className="q-gr">
                {rest.map((article) => <ArticleCard key={article.slug} article={article} locale={locale} query={listing.query} withTopic={!listing.topic} />)}
              </div>
            )}
            <Pagination locale={locale} listing={listing} pages={pages} />
            {total === 0 && (
              <div className="q-no" role="status">
                <h2>{listing.query ? t.nothing(listing.query) : t.empty}</h2>
                <p>{t.nothingHint}</p>
                <div className="ac">
                  <Link className="btn pri" href={localePath("/blog", locale)} scroll={false}><span className="tx">{t.allArticles}</span></Link>
                  <SuggestButton>{t.suggest}</SuggestButton>
                </div>
              </div>
            )}
          </div>
        </section>
        <BlogCta locale={locale} signedIn={Boolean(session)} />
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
