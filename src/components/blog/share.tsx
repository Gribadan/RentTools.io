"use client";

import { useEffect, useRef, useState } from "react";
import { ARTICLE_COPY } from "@/lib/i18n/blog-copy";
import type { Locale } from "@/lib/i18n/translations";

const SHOWN_FOR = 2500;

export function Share({ url, title, locale }: { url: string; title: string; locale: Locale }) {
  const t = ARTICLE_COPY[locale];
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), SHOWN_FOR);
    } catch {
      window.prompt(t.copyByHand, url);
    }
  };

  const link = encodeURIComponent(url);
  const name = encodeURIComponent(title);
  return (
    <div className="z-s">
      <b>{t.share}</b>
      <button type="button" className={copied ? "z-ok" : ""} onClick={copy}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={copied ? "m5 12 5 5 9-10" : "M9 15l6-6M11 6l1-1a5 5 0 0 1 7 7l-1 1M13 18l-1 1a5 5 0 0 1-7-7l1-1"} />
        </svg>
        <span className="tx" aria-live="polite">{copied ? t.copied : t.copy}</span>
      </button>
      <a href={`https://t.me/share/url?url=${link}&text=${name}`} target="_blank" rel="noopener noreferrer"><span className="tx">Telegram</span></a>
      <a href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer"><span className="tx">WhatsApp</span></a>
      <a href={`mailto:?subject=${name}&body=${link}`}><span className="tx">{t.mail}</span></a>
    </div>
  );
}
