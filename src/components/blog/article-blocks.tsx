import { ARTICLE_COPY } from "@/lib/i18n/blog-copy";
import type { Locale } from "@/lib/i18n/translations";
import { renderInlineSafe } from "@/lib/markdown";
import { Chevron } from "./icons";

const html = (text: string) => ({ __html: renderInlineSafe(text) });

export function Summary({ text, locale }: { text: string; locale: Locale }) {
  const lines = text.trim().split(/\n+/).filter(Boolean);
  if (lines.length === 0) return null;
  const bullets = lines.every((line) => /^\s*[-*]\s+/.test(line));
  return (
    <section className="z-k">
      <h2 lang={locale}>{ARTICLE_COPY[locale].summary}</h2>
      {bullets
        ? <ul>{lines.map((line, index) => <li key={index} dangerouslySetInnerHTML={html(line.replace(/^\s*[-*]\s+/, ""))} />)}</ul>
        : <p dangerouslySetInnerHTML={html(lines.join(" "))} />}
    </section>
  );
}

/** One answer is open at a time; all of them are in the page for search engines. */
export function Questions({ items, locale }: { items: { q: string; a: string }[]; locale: Locale }) {
  if (items.length === 0) return null;
  return (
    <section className="z-f">
      <h2 lang={locale}>{ARTICLE_COPY[locale].faq}</h2>
      <ul>
        {items.map(({ q, a }, index) => (
          <li key={index}>
            <details name="faq" open={index === 0}>
              <summary className="z-q"><span dangerouslySetInnerHTML={html(q)} /><Chevron /></summary>
              <div>{a.split(/\n{2,}/).map((part, place) => <p key={place} dangerouslySetInnerHTML={html(part)} />)}</div>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
