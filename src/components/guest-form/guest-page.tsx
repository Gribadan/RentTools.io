"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { localePath } from "@/lib/i18n/alternates";
import { useI18n } from "@/lib/i18n/context";
import { GUEST_REPLY_COPY } from "@/lib/i18n/guest-reply-copy";
import "@/styles/guest-form.css";

/** A guest has no use for the site menu, so the header keeps only the language and the theme. */
export function GuestPage({ children }: { children: ReactNode }) {
  const { locale } = useI18n();
  const t = GUEST_REPLY_COPY[locale];
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = `${t.title} · RentTools`;
  }, [locale, t.title]);
  return (
    <div className="editorial site guest" lang={locale}>
      <header className="top">
        <div className="in">
          <Link className="logo" href={localePath("/", locale)} aria-label={t.header.home}>
            <span>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <g fill="white" stroke="white" strokeWidth="0.4" strokeLinejoin="round">
                  <path d="M3.4 11.6 L12 4.5 L20.6 11.6 L19 11.6 L19 19.5 L5 19.5 L5 11.6 Z" />
                  <rect x="15.6" y="6.2" width="1.7" height="3.4" rx="0.2" />
                </g>
                <g fill="#ff385c">
                  <rect x="10.6" y="14" width="2.8" height="5.5" rx="0.4" />
                  <rect x="6.7" y="13" width="2.4" height="2.4" rx="0.3" />
                  <rect x="14.9" y="13" width="2.4" height="2.4" rx="0.3" />
                </g>
              </svg>
            </span>
            RentTools
          </Link>
          <div className="nav">
            <ThemeToggle className="ico" labels={t.header} />
            <LocaleSwitcher variant="site" label={t.header.language} reloadOnChange={false} />
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
