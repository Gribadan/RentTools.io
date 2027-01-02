import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { legalMetadata } from "@/components/legal/metadata";
import { getLocale } from "@/lib/i18n/server";
import { TERMS_COPY, TERMS_UPDATED } from "./copy";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return legalMetadata("/terms", TERMS_COPY[locale], locale);
}

export default async function TermsPage() {
  const locale = await getLocale();
  return <LegalPage copy={TERMS_COPY[locale]} updated={TERMS_UPDATED} locale={locale} />;
}
