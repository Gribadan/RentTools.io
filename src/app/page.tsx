import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { applySeoOverrides } from "@/lib/seo";
import { localePath } from "@/lib/i18n/alternates";
import { GoogleOneTap } from "@/components/google-one-tap";
import { JsonLd } from "@/components/json-ld";
import { MarketingHeader } from "@/components/marketing-header";
import { getLocale } from "@/lib/i18n/server";
import { HOME_COPY } from "@/lib/i18n/home-copy";
import type { Locale } from "@/lib/i18n/translations";
import { Hero } from "@/components/site/home/hero";
import { Closing, Features, How, Questions, Trust, Works } from "@/components/site/home/sections";
import { SiteFooter } from "@/components/site/site-footer";
import "@/styles/home.css";

// Per-path SEO override hook (RT-18.3). The root layout already supplies
// title / description / OG / canonical defaults; this lets a super-admin
// swap any of those for "/" specifically without redeploying.
//
// hreflang + per-language canonical is wired via `localizedAlternates`
// so Google indexes each language version separately and ranks each
// in its own market. The page lives at the same file regardless of
// locale — middleware rewrites /ru/ to / internally — so the canonical
// is built from the resolved locale, not the file path.
//
// Per-locale title + description + OG locale are set here too. Without
// them, the root layout's English defaults would leak through onto
// /ru/, giving Google a `<title>` and `og:description` that say one
// thing and a `<html lang="ru">` body that says another — exactly the
// signal mismatch that drops a page out of the Russian SERP.
const HOME_META: Record<Locale, { title: string; description: string }> = {
  en: {
    title:
      "RentTools — open-source property manager for short-term rentals",
    description:
      "Free open-source property manager for short-term rental hosts. Sync Airbnb + Booking.com calendars, automate cleaning, extract guest passports.",
  },
  ru: {
    title:
      "RentTools — открытый менеджер краткосрочной аренды",
    description:
      "Бесплатный менеджер для хостов краткосрочной аренды с открытым кодом. Синхронизация календарей Airbnb и Booking.com, автоматизация уборок, распознавание паспортов гостей.",
  },
  de: {
    title:
      "RentTools — Open-Source-Verwaltung für Kurzzeitvermietung",
    description:
      "Kostenlose Open-Source-Verwaltung für Kurzzeitvermieter. Airbnb- und Booking.com-Kalender synchronisieren, Reinigung automatisieren, Gast-Pässe auslesen.",
  },
  fr: {
    title:
      "RentTools — gestionnaire open source pour la location courte durée",
    description:
      "Gestionnaire open source gratuit pour les hôtes de location courte durée. Synchronisez les calendriers Airbnb et Booking.com, automatisez le ménage, extrayez les passeports voyageurs.",
  },
  es: {
    title:
      "RentTools — gestor de alquiler vacacional de código abierto",
    description:
      "Gestor de código abierto y gratuito para anfitriones de alquiler vacacional. Sincroniza los calendarios de Airbnb y Booking.com, automatiza la limpieza y extrae datos de pasaportes de huéspedes.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const { localizedAlternates, SUPPORTED_LOCALES } = await import("@/lib/i18n/alternates");
  const { toOgLocale } = await import("@/lib/i18n/locale-tags");
  const locale = await getLocale();
  const alts = localizedAlternates("/", locale);
  const meta = HOME_META[locale];
  // OG `alternateLocale` declares the hreflang siblings inside the
  // OpenGraph block too — Facebook / LinkedIn use it the same way
  // Google uses `<link rel="alternate" hreflang>`.
  const alternateLocale = SUPPORTED_LOCALES
    .filter((l) => l !== locale)
    .map(toOgLocale);
  const ogLocale = toOgLocale(locale);
  return applySeoOverrides<Metadata>(
    {
      title: meta.title,
      description: meta.description,
      alternates: alts,
      openGraph: {
        type: "website",
        title: meta.title,
        description: meta.description,
        url: alts.canonical,
        siteName: "RentTools",
        locale: ogLocale,
        alternateLocale,
      },
      twitter: {
        card: "summary_large_image",
        title: meta.title,
        description: meta.description,
      },
    },
    "/",
    locale,
  );
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://renttools.io";

// SoftwareApplication schema — describes the *product* RentTools is.
// Distinct from the Organization block in the root layout (which
// describes the *publisher*). Required-by-Google fields: name, applicationCategory,
// operatingSystem, offers. The price=0 + priceCurrency=USD pair is what makes
// the "Free" badge appear in the rich result.
const SOFTWARE_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: "RentTools",
  description:
    "Free open-source property management software for short-term rental hosts. Cross-syncs Airbnb, Booking.com, and Vrbo iCal calendars; automates cleaning schedules; manages multi-property guest data.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Linux (self-host)",
  url: SITE_URL,
  softwareVersion: "1.0",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
  },
  publisher: { "@id": `${SITE_URL}/#organization` },
  featureList: [
    "Cross-platform iCal calendar sync",
    "Cleaning schedule automation",
    "Multi-property dashboard",
    "Guest passport extraction",
    "Per-property message templates",
    "Cmd-K guest search",
    "GDPR-compliant data export and deletion",
  ],
};

export default async function HomePage() {
  const session = await getSession();
  if (session) redirect("/dashboard");
  const locale = await getLocale();
  const t = HOME_COPY[locale];
  const startHref = localePath("/onboard", locale);
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: t.faq.items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <div className="editorial site home">
      <JsonLd data={faq} />
      <JsonLd data={SOFTWARE_LD} />
      <GoogleOneTap />
      <MarketingHeader />
      <main>
        <Hero t={t.hero} startHref={startHref} />
        <Works t={t.works} />
        <How t={t.how} startHref={startHref} />
        <Features t={t} />
        <Trust t={t.trust} privacyHref={localePath("/privacy", locale)} />
        <Questions t={t.faq} />
        <Closing t={t.end} start={t.hero.start} startHref={startHref} />
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
