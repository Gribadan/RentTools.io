import Link from "next/link";
import { localePath } from "@/lib/i18n/alternates";
import { BLOG_COPY } from "@/lib/i18n/blog-copy";
import type { Locale } from "@/lib/i18n/translations";

export function BlogCta({ locale, signedIn }: { locale: Locale; signedIn: boolean }) {
  const t = BLOG_COPY[locale];
  return (
    <section className="q-cta">
      <div className="in">
        <div>
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaText}</p>
        </div>
        <Link className="btn pri" href={signedIn ? "/dashboard" : localePath("/onboard", locale)}>
          <span className="tx">{signedIn ? t.ctaDashboard : t.ctaStart}</span>
        </Link>
      </div>
    </section>
  );
}
