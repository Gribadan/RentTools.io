import type { Metadata } from "next";
import Link from "next/link";
import { FeedbackAction } from "@/components/feedback-action";
import { JsonLd } from "@/components/json-ld";
import { MarketingHeader } from "@/components/marketing-header";
import { SupportButton } from "@/components/project-support";
import { Headline } from "@/components/site/accent";
import { SiteFooter } from "@/components/site/site-footer";
import { getSession } from "@/lib/auth";
import { localePath, localizedAlternates, SITE_URL } from "@/lib/i18n/alternates";
import { getLocale } from "@/lib/i18n/server";
import { tie } from "@/lib/i18n/typography";
import { founder } from "@/lib/project";
import { applySeoOverrides } from "@/lib/seo";
import { ABOUT_COPY } from "./copy";
import { HouseMark } from "./house-mark";
import { Story } from "./story";
import "@/styles/about.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { metaTitle: title, story, words } = ABOUT_COPY[locale];
  const alternates = localizedAlternates("/about", locale);
  const description = story.replace(/\{(\d)\}/g, (_, index) => words[Number(index)]);
  const base: Metadata = {
    title: { absolute: title },
    description,
    alternates,
    openGraph: { type: "website", title, description, url: alternates.canonical, siteName: "RentTools", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description },
  };
  return applySeoOverrides(base, "/about", locale);
}

export default async function AboutPage() {
  const locale = await getLocale();
  const signedIn = (await getSession()) !== null;
  const t = ABOUT_COPY[locale];
  return (
    <div className="editorial site about">
      <MarketingHeader />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "AboutPage", name: t.metaTitle,
        url: SITE_URL + localizedAlternates("/about", locale).canonical, inLanguage: locale,
        author: founder, about: { "@id": SITE_URL + "/#organization" },
        isPartOf: { "@id": SITE_URL + "/#website" },
      }} />
      <main>
        <Story heading={<Headline text={tie(t.headline)} />} />
        <section className="how">
          <div className="in">
            <div><h2>{tie(t.howTitle)}</h2><p>{tie(t.howText)}</p></div>
            <div className="flow" role="img" aria-label={t.flowLabel}>
              <div className="wire" />
              <i className="packet" />
              <div className="stop airbnb"><b>Airbnb</b>{t.newBooking}</div>
              <div className="hub"><HouseMark /></div>
              <div className="stop booking"><b>Booking.com</b>{t.learnsLater}</div>
            </div>
          </div>
        </section>
        <section className="free-code">
          <div className="in">
            <h2>{tie(t.freeTitle)}</h2>
            <p>{tie(t.freeText)}</p>
            <div className="actions">
              <Link className="btn pri" href={signedIn ? "/dashboard" : localePath("/onboard", locale)}><span className="tx">{signedIn ? t.dashboard : t.start}</span></Link>
              <a className="btn plain" href="https://github.com/Gribadan/RentTools.io">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" /></svg>
                <span className="tx">{t.source}</span>
              </a>
              <SupportButton look="site" />
            </div>
            <FeedbackAction className="question">{t.question}</FeedbackAction>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
