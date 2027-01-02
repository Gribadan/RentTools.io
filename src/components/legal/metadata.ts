import type { Metadata } from "next";
import { localizedAlternates } from "@/lib/i18n/alternates";
import type { Locale } from "@/lib/i18n/translations";
import { applySeoOverrides } from "@/lib/seo";
import type { LegalCopy } from "./types";

export function legalMetadata(path: string, copy: LegalCopy, locale: Locale): Promise<Metadata> {
  const alternates = localizedAlternates(path, locale);
  const title = `${copy.metaTitle} · RentTools`;
  return applySeoOverrides(
    {
      title: copy.metaTitle,
      description: copy.intro,
      alternates,
      openGraph: { type: "article", title, description: copy.intro, url: alternates.canonical, siteName: "RentTools", images: ["/opengraph-image"] },
      twitter: { card: "summary_large_image", title, description: copy.intro },
    },
    path,
    locale,
  );
}
