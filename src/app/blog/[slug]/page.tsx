import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogComments } from "@/components/blog-comments";
import { Questions, Summary } from "@/components/blog/article-blocks";
import { ArticleCard, Cover } from "@/components/blog/article-card";
import { BlogCta } from "@/components/blog/blog-cta";
import { Contents } from "@/components/blog/contents";
import { BackArrow } from "@/components/blog/icons";
import { Share } from "@/components/blog/share";
import { JsonLd } from "@/components/json-ld";
import { MarketingHeader } from "@/components/marketing-header";
import { SiteFooter } from "@/components/site/site-footer";
import { getSession } from "@/lib/auth";
import { articleLanguages, countWords, loadArticle, loadComments, parseQuestions } from "@/lib/blog/article";
import { loadCatalogue, readingMinutes } from "@/lib/blog/catalogue";
import { articleDate } from "@/lib/blog/dates";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/blog/schema";
import { mainTopic, parseTags, topicsOf } from "@/lib/blog/topics";
import { localePath } from "@/lib/i18n/alternates";
import { ARTICLE_COPY, BLOG_COPY } from "@/lib/i18n/blog-copy";
import { TOPIC_COPY } from "@/lib/i18n/blog-topic-copy";
import { toOgLocale } from "@/lib/i18n/locale-tags";
import { getLocale } from "@/lib/i18n/server";
import type { Locale } from "@/lib/i18n/translations";
import { extractToc, renderMarkdown, stripLeadingH1 } from "@/lib/markdown";
import { commenterName, publicUsername } from "@/lib/public-name";
import { applySeoOverrides } from "@/lib/seo";
import "@/styles/blog.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://renttools.io";
const RELATED = 4;

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const article = await loadArticle(slug, await getLocale());
  if (!article) return { title: "Post not found", robots: { index: false, follow: false } };

  const { post, untranslated } = article;
  const textLocale = post.locale as Locale;
  // A page without a translation points at the English original.
  const canonical = localePath(`/blog/${slug}`, textLocale);
  const title = `${post.title} · RentTools`;
  const tags = parseTags(post.tagsJson);
  const author = publicUsername(post.author?.username);
  const images = post.ogImageUrl
    ? [{ url: post.ogImageUrl, width: post.ogImageWidth ?? undefined, height: post.ogImageHeight ?? undefined }]
    : undefined;
  return applySeoOverrides<Metadata>({
    title: post.title,
    description: post.excerpt,
    keywords: tags,
    alternates: { canonical, languages: await articleLanguages(slug) },
    robots: untranslated ? { index: false, follow: true, googleBot: { index: false, follow: true } } : undefined,
    authors: author ? [{ name: author }] : undefined,
    openGraph: {
      type: "article",
      title,
      description: post.excerpt,
      url: `${SITE_URL}${canonical}`,
      siteName: "RentTools",
      locale: toOgLocale(textLocale),
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: (post.updatedAt ?? post.publishedAt)?.toISOString(),
      authors: author ? [author] : undefined,
      tags,
      images,
    },
    twitter: { card: "summary_large_image", title, description: post.excerpt, images: images?.map((image) => image.url) },
  }, `/blog/${slug}`, post.locale);
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const locale = await getLocale();
  const article = await loadArticle(slug, locale);
  if (!article) notFound();

  const { post, untranslated } = article;
  const textLocale = post.locale as Locale;
  const t = ARTICLE_COPY[locale];
  const session = await getSession();
  const isSuperadmin = session?.role === "superadmin";
  const [catalogue, rows] = await Promise.all([loadCatalogue(locale), loadComments(post.id, isSuperadmin)]);

  // The page already shows the title, so a title inside the text would repeat it.
  const body = stripLeadingH1(post.body);
  const parts = extractToc(body).filter((entry) => entry.level === 2);
  const questions = parseQuestions(post.faqJson);
  const minutes = readingMinutes(post.body.length);
  const tags = parseTags(post.tagsJson);
  const topic = mainTopic(topicsOf(tags));
  const related = topic ? catalogue.filter((item) => item.topic === topic && item.slug !== slug).slice(0, RELATED) : [];
  const url = `${SITE_URL}${localePath(`/blog/${slug}`, textLocale)}`;
  const text = { lang: textLocale };

  return (
    <div className="editorial site blog">
      <JsonLd
        data={articleSchema({
          url,
          post,
          author: publicUsername(post.author?.username),
          tags,
          section: topic ? TOPIC_COPY[textLocale][topic].name : "Hosting",
          words: countWords(body),
          minutes,
          comments: rows.filter((row) => row.status === "visible").map((row) => ({ author: commenterName(row.user?.username, locale), body: row.body, createdAt: row.createdAt })),
        })}
      />
      {questions.length > 0 && <JsonLd data={faqSchema(questions)} />}
      <JsonLd
        data={breadcrumbSchema(
          locale,
          ...(topic ? [{ name: TOPIC_COPY[locale][topic].name, path: `/blog/tag/${topic}` }] : []),
          { name: post.title, path: `/blog/${slug}` },
        )}
      />
      <MarketingHeader />
      <main>
        <section className="z-h">
          <div className="in">
            <nav className="z-b" aria-label={BLOG_COPY[locale].path}>
              <Link href={localePath("/blog", locale)}><BackArrow />{BLOG_COPY[locale].metaTitle}</Link>
              {topic && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link href={localePath(`/blog/tag/${topic}`, locale)}>{TOPIC_COPY[locale][topic].name}</Link>
                </>
              )}
            </nav>
            {untranslated && <p className="z-y" role="status">{t.untranslated}</p>}
            <div className="z-g" {...text}>
              <div>
                <h1>{post.title}</h1>
                {post.excerpt && <p>{post.excerpt}</p>}
                <small lang={locale}>
                  {t.minutesRead(minutes)}
                  {post.publishedAt && <> · <time dateTime={post.publishedAt.toISOString()}>{articleDate(post.publishedAt, locale)}</time></>}
                </small>
              </div>
              {post.ogImageUrl && <Cover src={post.ogImageUrl} large alt={t.cover} />}
            </div>
          </div>
        </section>
        <div className="in z-m">
          {parts.length > 1 && <Contents parts={parts} locale={locale} />}
          <article>
            <div {...text}>
              <Summary text={post.tldr} locale={locale} />
              <div className="z-x" dangerouslySetInnerHTML={{ __html: renderMarkdown(body) }} />
              <Questions items={questions} locale={locale} />
            </div>
            <Share url={url} title={post.title} locale={locale} />
            <BlogComments
              locale={locale}
              postId={post.id}
              comments={rows.map((row) => ({
                id: row.id,
                body: row.body,
                hidden: row.status === "hidden",
                mine: session?.userId === row.userId,
                createdAt: row.createdAt.toISOString(),
                date: articleDate(row.createdAt, locale),
                // Only moderators need to know who exactly wrote it.
                username: (isSuperadmin && row.user?.username) || commenterName(row.user?.username, locale),
              }))}
              isSignedIn={Boolean(session)}
              isSuperadmin={isSuperadmin}
              loginHref={localePath(`/login?next=${encodeURIComponent(`/blog/${slug}`)}`, locale)}
            />
          </article>
        </div>
        {topic && related.length > 0 && (
          <section className="z-r">
            <div className="in">
              <h2>{t.moreAbout(TOPIC_COPY[locale][topic].inTitle)}</h2>
              <div className="q-gr">
                {related.map((item) => <ArticleCard key={item.slug} article={item} locale={locale} />)}
              </div>
            </div>
          </section>
        )}
        <BlogCta locale={locale} signedIn={Boolean(session)} />
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
