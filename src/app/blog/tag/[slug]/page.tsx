import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import type { CSSProperties } from "react";
import { ArticleCard } from "@/components/blog/article-card";
import { BlogCta } from "@/components/blog/blog-cta";
import { BackArrow } from "@/components/blog/icons";
import { JumpLink } from "@/components/blog/jump-link";
import { SectionCards } from "@/components/blog/section-cards";
import { OtherTopics } from "@/components/blog/topic-links";
import { JsonLd } from "@/components/json-ld";
import { MarketingHeader } from "@/components/marketing-header";
import { Headline } from "@/components/site/accent";
import { SiteFooter } from "@/components/site/site-footer";
import { getSession } from "@/lib/auth";
import { countTopics, loadCatalogue } from "@/lib/blog/catalogue";
import { breadcrumbSchema } from "@/lib/blog/schema";
import { sectionsOf } from "@/lib/blog/sections";
import { addressOfTag, asTopic, TOPICS } from "@/lib/blog/topics";
import { localePath, localizedAlternates } from "@/lib/i18n/alternates";
import { BLOG_COPY } from "@/lib/i18n/blog-copy";
import { SECTION_COPY, TOPIC_COPY } from "@/lib/i18n/blog-topic-copy";
import { toOgLocale } from "@/lib/i18n/locale-tags";
import { getLocale } from "@/lib/i18n/server";
import { applySeoOverrides } from "@/lib/seo";
import "@/styles/blog.css";

type Params = Promise<{ slug: string }>;

const FIRST_ROW = 4;
const FIRST_ON_PHONE = 3;
/** A page with fewer articles only repeats the blog for search engines. */
const INDEXED_FROM = 3;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const topic = asTopic((await params).slug);
  const locale = await getLocale();
  if (!topic) return { robots: { index: false, follow: true } };
  const { name, about } = TOPIC_COPY[locale][topic];
  const title = BLOG_COPY[locale].topicTitle(name);
  const alternates = localizedAlternates(`/blog/tag/${topic}`, locale);
  const articles = countTopics(await loadCatalogue(locale)).get(topic) ?? 0;
  return applySeoOverrides<Metadata>({
    title,
    description: about,
    alternates,
    robots: articles < INDEXED_FROM ? { index: false, follow: true } : undefined,
    openGraph: { type: "website", title, description: about, url: alternates.canonical, siteName: "RentTools", locale: toOgLocale(locale), images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description: about },
  }, `/blog/tag/${topic}`, locale);
}

export default async function BlogTopicPage({ params }: { params: Params }) {
  const slug = (await params).slug.trim().toLowerCase();
  const locale = await getLocale();
  const topic = asTopic(slug);
  if (!topic) {
    const address = addressOfTag(slug);
    if (!address) notFound();
    permanentRedirect(localePath(address, locale));
  }

  const t = BLOG_COPY[locale];
  const copy = TOPIC_COPY[locale][topic];
  const tone = TOPICS.find((item) => item.slug === topic)?.tone ?? "n";
  const [articles, session] = await Promise.all([loadCatalogue(locale), getSession()]);
  const sections = sectionsOf(articles.filter((article) => article.topics.includes(topic))).map(({ key, articles: list }) => ({
    id: `section-${key ?? "all"}`,
    name: key ? SECTION_COPY[locale][key] : list.length === 1 ? t.oneArticle : t.allArticles,
    list,
  }));
  const largest = sections[0].list.length;
  const split = sections.length > 1;

  return (
    <div className="editorial site blog">
      <JsonLd data={breadcrumbSchema(locale, { name: copy.name, path: `/blog/tag/${topic}` })} />
      <MarketingHeader />
      <main>
        <section className="q-bh">
          <div className="in g-i">
            <nav className="g-b" aria-label={t.path}><Link href={localePath("/blog", locale)}><BackArrow />{t.metaTitle}</Link></nav>
            <h1><Headline text={t.aboutTopic(copy.inTitle)} /></h1>
            <p>{copy.about}</p>
            {split && (
              <nav className="q-tp" aria-label={t.sections}>
                {sections.map(({ id, name, list }) => (
                  <JumpLink key={id} to={id} className={`q-tb ${tone}`} style={{ "--n": list.length, "--mw": `${Math.round(68 + (32 * list.length) / largest)}%` } as CSSProperties}>
                    <span className="tx">{name}</span>
                    <i className="tx">{list.length}</i>
                  </JumpLink>
                ))}
              </nav>
            )}
          </div>
        </section>
        <div className="in">
          {sections.map(({ id, name, list }) => (
            <section key={id} className="g-s" id={id}>
              <div className="g-t"><h2>{name}</h2><span>{t.articles(list.length)}</span></div>
              <SectionCards more={split && list.length > FIRST_ROW ? { wide: t.showMore(list.length - FIRST_ROW), phone: t.showMore(list.length - FIRST_ON_PHONE), less: t.collapse } : null}>
                {list.map((article) => <ArticleCard key={article.slug} article={article} locale={locale} />)}
              </SectionCards>
            </section>
          ))}
        </div>
        <OtherTopics locale={locale} counts={countTopics(articles)} current={topic} />
        <BlogCta locale={locale} signedIn={Boolean(session)} />
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
