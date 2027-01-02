import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { legalMetadata } from "@/components/legal/metadata";
import { getLocale } from "@/lib/i18n/server";
import { PRIVACY_COPY, PRIVACY_UPDATED } from "./copy";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return legalMetadata("/privacy", PRIVACY_COPY[locale], locale);
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  return <LegalPage copy={PRIVACY_COPY[locale]} updated={PRIVACY_UPDATED} locale={locale} />;
}
