import type { Metadata } from "next";
import { FeedbackAction } from "@/components/feedback-action";
import { MarketingHeader } from "@/components/marketing-header";
import { Headline } from "@/components/site/accent";
import { SiteFooter } from "@/components/site/site-footer";
import { CHANGELOG } from "@/lib/changelog-entries";
import { localizedAlternates } from "@/lib/i18n/alternates";
import { getLocale } from "@/lib/i18n/server";
import { tie } from "@/lib/i18n/typography";
import { applySeoOverrides } from "@/lib/seo";
import { ChangelogList } from "./changelog-list";
import { CHANGELOG_COPY } from "./copy";
import { monthsFor } from "./view";
import "@/styles/text-pages.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { metaTitle, intro: description } = CHANGELOG_COPY[locale];
  const alternates = localizedAlternates("/changelog", locale);
  const title = `${metaTitle} · RentTools`;
  const base: Metadata = {
    title: metaTitle,
    description,
    alternates,
    openGraph: { type: "website", title, description, url: alternates.canonical, siteName: "RentTools", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description },
  };
  return applySeoOverrides(base, "/changelog", locale);
}

export default async function ChangelogPage() {
  const locale = await getLocale();
  const t = CHANGELOG_COPY[locale];
  return (
    <div className="editorial site news">
      <MarketingHeader />
      <main>
        <ChangelogList
          months={monthsFor(CHANGELOG, locale)}
          kinds={t.kinds}
          labels={{ title: <Headline text={t.headline} />, intro: tie(t.intro), filter: t.filter, all: t.all, less: t.less }}
        />
        {CHANGELOG.length === 0 && (
          <div className="in">
            <div className="empty"><h2>{t.emptyTitle}</h2><p>{tie(t.emptyText)}</p></div>
          </div>
        )}
        <section className="ask">
          <div className="in">
            <div><h2>{tie(t.askTitle)}</h2><p>{tie(t.askText)}</p></div>
            <FeedbackAction className="btn pri"><span className="tx">{t.askButton}</span></FeedbackAction>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
