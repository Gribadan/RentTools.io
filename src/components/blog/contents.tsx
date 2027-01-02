"use client";

import { useEffect, useState } from "react";
import { ARTICLE_COPY } from "@/lib/i18n/blog-copy";
import type { Locale } from "@/lib/i18n/translations";
import { Chevron } from "./icons";
import { JumpLink } from "./jump-link";

const READING_LINE = 120;

/** Parts of the article: a column that follows the reader, on a phone a list behind a button. */
export function Contents({ parts, locale }: { parts: { id: string; text: string }[]; locale: Locale }) {
  const t = ARTICLE_COPY[locale];
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(parts[0].id);

  useEffect(() => {
    const follow = () => {
      const passed = parts.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < READING_LINE);
      setCurrent((passed.at(-1) ?? parts[0]).id);
    };
    follow();
    addEventListener("scroll", follow, { passive: true });
    return () => removeEventListener("scroll", follow);
  }, [parts]);

  return (
    <aside className="z-c">
      <button type="button" className="z-o" aria-expanded={open} onClick={() => setOpen(!open)}>
        {t.contents}
        <span>{t.parts(parts.length)}<Chevron /></span>
      </button>
      <nav aria-label={t.contents}>
        <b>{t.contents}</b>
        <ol className={open ? "" : "z-cl"}>
          {parts.map(({ id, text }) => (
            <li key={id}>
              <JumpLink to={id} aria-current={id === current ? "true" : undefined} onJump={() => setOpen(false)}>{text}</JumpLink>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
