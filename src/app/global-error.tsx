"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";
import { stripLocalePrefix } from "@/lib/i18n/alternates";
import { readLocaleCookieFromDocument } from "@/lib/i18n/cookie";
import type { Locale } from "@/lib/i18n/translations";

const COPY: Record<Locale, { title: string; text: string; code: string; retry: string; home: string }> = {
  en: { title: "The site didn't open.", text: "The mistake is on my side. Try again in a minute.", code: "Error code", retry: "Try again", home: "Go to the home page" },
  ru: { title: "Сайт не открылся.", text: "Ошибка на моей стороне. Попробуйте через минуту.", code: "Код ошибки", retry: "Попробовать ещё раз", home: "На главную" },
  de: { title: "Die Website öffnet sich nicht.", text: "Der Fehler liegt bei mir. Versuchen Sie es in einer Minute erneut.", code: "Fehlercode", retry: "Erneut versuchen", home: "Zur Startseite" },
  fr: { title: "Le site ne s'ouvre pas.", text: "L'erreur vient de moi. Réessayez dans une minute.", code: "Code d'erreur", retry: "Réessayer", home: "Aller à l'accueil" },
  es: { title: "El sitio no se abre.", text: "El error es mío. Inténtelo en un minuto.", code: "Código de error", retry: "Intentar de nuevo", home: "Ir al inicio" },
};

function visitorLocale(): Locale {
  if (typeof document === "undefined") return "en";
  const { locale } = stripLocalePrefix(window.location.pathname);
  return locale === "en" ? readLocaleCookieFromDocument(document) ?? "en" : locale;
}

// The layout itself failed, so there are no styles to rely on here.
const button = { display: "flex", alignItems: "center", justifyContent: "center", minHeight: 50, marginTop: 12, borderRadius: 12, font: "600 16px system-ui, sans-serif", textDecoration: "none", cursor: "pointer" };

export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  const locale = visitorLocale();
  const t = COPY[locale];
  const code = error instanceof Error && "digest" in error ? error.digest : null;
  return (
    <html lang={locale} suppressHydrationWarning>
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#fafaf9", color: "#0e0e10", fontFamily: "system-ui, sans-serif", lineHeight: 1.5 }}>
        <main style={{ width: "min(380px, calc(100vw - 40px))", textAlign: "center" }}>
          <h1 style={{ margin: 0, fontSize: 30, lineHeight: 1.15, letterSpacing: "-.03em" }}>{t.title}</h1>
          <p style={{ color: "#3a3a40" }}>{t.text}</p>
          {code ? <p style={{ color: "#3a3a40", fontSize: 15 }}>{t.code} <b>{String(code)}</b></p> : null}
          <button type="button" onClick={retry} style={{ ...button, width: "100%", border: 0, background: "#e0264b", color: "#fff" }}>{t.retry}</button>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- The router is gone together with the layout. */}
          <a href="/" style={{ ...button, border: "1px solid #d5d5d3", color: "#0e0e10" }}>{t.home}</a>
        </main>
      </body>
    </html>
  );
}
