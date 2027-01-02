"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { listingPath } from "@/lib/blog/listing";
import { localePath } from "@/lib/i18n/alternates";
import { BLOG_COPY } from "@/lib/i18n/blog-copy";
import type { Locale } from "@/lib/i18n/translations";

const TYPING_PAUSE = 250;

/** Searches while typing. Without scripts it is a plain form with the same result. */
export function SearchField({ locale, query }: { locale: Locale; query: string }) {
  const t = BLOG_COPY[locale];
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [pending, startTransition] = useTransition();
  const [value, setValue] = useState(query);
  const [asked, setAsked] = useState(query);
  const [shown, setShown] = useState(query);

  // The address changed from outside (a topic, "All articles", the back button): follow it.
  if (!pending && query !== shown) {
    setShown(query);
    if (query !== asked) {
      setValue(query);
      setAsked(query);
    }
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  const search = (text: string) => {
    clearTimeout(timer.current);
    const next = text.trim();
    if (next === asked) return;
    setAsked(next);
    startTransition(() => router.replace(localePath(listingPath({ query: next }), locale), { scroll: false }));
  };
  const type = (text: string) => {
    setValue(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => search(text), TYPING_PAUSE);
  };
  const clear = () => {
    setValue("");
    search("");
    input.current?.focus();
  };

  return (
    <form className="q-sr" role="search" action={localePath("/blog", locale)} onSubmit={(event) => { event.preventDefault(); search(value); }}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
      <input
        ref={input}
        type="search"
        name="q"
        maxLength={80}
        autoComplete="off"
        enterKeyHint="search"
        aria-label={t.search}
        placeholder={t.searchExample}
        value={value}
        onChange={(event) => type(event.target.value)}
        onKeyDown={(event) => { if (event.key === "Escape") clear(); }}
      />
      {value && (
        <button type="button" aria-label={t.clear} onClick={clear}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18" /></svg>
        </button>
      )}
    </form>
  );
}
