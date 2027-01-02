import { MarketingHeader } from "@/components/marketing-header";
import { Headline } from "@/components/site/accent";
import { SiteFooter } from "@/components/site/site-footer";
import { fullDay } from "@/lib/i18n/dates";
import { tie } from "@/lib/i18n/typography";
import type { Locale } from "@/lib/i18n/translations";
import { LEGAL_LABELS } from "./labels";
import { LegalToc } from "./legal-toc";
import { ProfileLink } from "./profile-link";
import { RichText } from "./rich-text";
import type { LegalBlock, LegalCopy } from "./types";
import "@/styles/text-pages.css";

function LegalTable({ rows: [head, ...rows], locale }: { rows: string[][]; locale: Locale }) {
  return (
    <table className={head.length > 2 ? "wide" : "pair"}>
      <thead><tr>{head.map((cell) => <th key={cell} scope="col">{tie(cell)}</th>)}</tr></thead>
      <tbody>
        {rows.map(([name, ...cells]) => (
          <tr key={name}>
            <th scope="row">{tie(name)}</th>
            {cells.map((cell, index) => <td key={index}><RichText text={cell} locale={locale} /></td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Block({ block, locale }: { block: LegalBlock; locale: Locale }) {
  if (block === "profile-link") return <ProfileLink />;
  if (typeof block === "string") return <p><RichText text={block} locale={locale} /></p>;
  if ("list" in block) return <ul>{block.list.map((item) => <li key={item}><RichText text={item} locale={locale} /></li>)}</ul>;
  if ("table" in block) return <LegalTable rows={block.table} locale={locale} />;
  return <><h3>{block.heading}</h3><p><RichText text={block.text} locale={locale} /></p></>;
}

export function LegalPage({ copy, updated, locale }: { copy: LegalCopy; updated: string; locale: Locale }) {
  const t = LEGAL_LABELS[locale];
  return (
    <div className="editorial site legal">
      <MarketingHeader />
      <main>
        <section className="band">
          <div className="in">
            <h1><Headline text={copy.headline} /></h1>
            <p>{tie(copy.intro)}</p>
            <small>{t.updated} <time dateTime={updated}>{tie(fullDay(updated, locale))}</time></small>
          </div>
        </section>
        <div className="in cols">
          <LegalToc title={t.onPage} count={`${copy.sections.length} ${t.sections}`} sections={copy.sections.map((section) => section.title)} />
          <article>
            <section className="brief">
              <h2>{t.short}</h2>
              <ul>{copy.short.map((item) => <li key={item}>{tie(item)}</li>)}</ul>
            </section>
            <div className="text">
              {copy.sections.map((section, index) => (
                <section key={section.title} aria-labelledby={`p${index + 1}`}>
                  <h2 id={`p${index + 1}`}>{tie(section.title)}</h2>
                  {section.blocks.map((block, position) => <Block key={position} block={block} locale={locale} />)}
                </section>
              ))}
            </div>
          </article>
        </div>
        <section className="ask">
          <div className="in">
            <div><h2>{tie(t.question)}</h2><p>{tie(t.questionText)}</p></div>
            <a className="btn pri" href="mailto:support@renttools.io"><span className="tx">{t.write}</span></a>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
