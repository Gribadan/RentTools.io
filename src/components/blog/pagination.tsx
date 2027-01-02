import Link from "next/link";
import { listingPath, pageNumbers, type Listing } from "@/lib/blog/listing";
import { localePath } from "@/lib/i18n/alternates";
import { BLOG_COPY } from "@/lib/i18n/blog-copy";
import type { Locale } from "@/lib/i18n/translations";

export function Pagination({ locale, listing, pages }: { locale: Locale; listing: Listing; pages: number }) {
  if (pages < 2) return null;
  const t = BLOG_COPY[locale];
  const { page } = listing;
  const href = (target: number) => `${localePath(listingPath({ ...listing, page: target }), locale)}#list`;
  return (
    <nav className="q-pg" aria-label={t.pages}>
      {page > 1 ? <Link className="q-st" rel="prev" href={href(page - 1)}><span className="tx">{t.back}</span></Link> : <span className="q-st off" />}
      {pageNumbers(page, pages).map((number, index) => number === null ? (
        <span key={`gap-${index}`} className="q-nu" aria-hidden="true">…</span>
      ) : (
        <Link key={number} className="q-nu" href={href(number)} aria-label={t.pageLabel(number)} aria-current={number === page ? "page" : undefined}>{number}</Link>
      ))}
      <span className="q-of">{t.shortPageOf(page, pages)}</span>
      {page < pages ? <Link className="q-st" rel="next" href={href(page + 1)}><span className="tx">{t.next}</span></Link> : <span className="q-st off" />}
    </nav>
  );
}
