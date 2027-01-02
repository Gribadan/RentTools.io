"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { SupportButton } from "@/components/project-support";
import { ThemeToggle } from "@/components/theme-toggle";
import { localePath, stripLocalePrefixFromPath } from "@/lib/i18n/alternates";
import { useI18n } from "@/lib/i18n/context";
import { useSession } from "@/lib/session-context";

const REPO_URL = "https://github.com/Gribadan/RentTools.io";

interface MarketingHeaderProps {
  /** Switch language in place (no page reload) instead of hard-
   *  navigating to the locale-prefixed URL. Set on pages whose copy is
   *  entirely client-rendered — the auth screens — so a language switch
   *  keeps in-progress form state (e.g. a half-typed verification code).
   *  Leave off for content pages that need the server body to re-render
   *  in the new locale. */
  softLocaleSwitch?: boolean;
}

const COPY = {
  en: { nav: "Main menu", home: "RentTools, home page", blog: "Blog", signIn: "Sign in", start: "Get started", dashboard: "Dashboard", language: "Language", dark: "Switch to dark theme", light: "Switch to light theme" },
  ru: { nav: "Главное меню", home: "RentTools, главная", blog: "Блог", signIn: "Войти", start: "Начать", dashboard: "Панель", language: "Язык", dark: "Включить тёмную тему", light: "Включить светлую тему" },
  de: { nav: "Hauptmenü", home: "RentTools, Startseite", blog: "Blog", signIn: "Anmelden", start: "Loslegen", dashboard: "Dashboard", language: "Sprache", dark: "Dunkles Design einschalten", light: "Helles Design einschalten" },
  fr: { nav: "Menu principal", home: "RentTools, accueil", blog: "Blog", signIn: "Se connecter", start: "Commencer", dashboard: "Mon espace", language: "Langue", dark: "Activer le thème sombre", light: "Activer le thème clair" },
  es: { nav: "Menú principal", home: "RentTools, inicio", blog: "Blog", signIn: "Iniciar sesión", start: "Comenzar", dashboard: "Panel", language: "Idioma", dark: "Activar el tema oscuro", light: "Activar el tema claro" },
};

/** Header of every public page. It never links to the page it stands on. */
export function MarketingHeader({ softLocaleSwitch = false }: MarketingHeaderProps) {
  const { locale } = useI18n();
  const session = useSession();
  const path = stripLocalePrefixFromPath(usePathname() ?? "/");
  const t = COPY[locale];
  return (
    <header className="top">
      <div className="in">
        <Link href={localePath("/", locale)} aria-label={t.home} className="logo">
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
        <nav className="nav" aria-label={t.nav}>
          <Link href={localePath("/blog", locale)} className="hide" aria-current={path.startsWith("/blog") ? "page" : undefined}>{t.blog}</Link>
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="hide">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
              <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
            </svg>
            GitHub
          </a>
          <SupportButton look="site" />
          {session ? (
            <Link href="/dashboard" className="go"><span className="tx">{t.dashboard}</span></Link>
          ) : (
            <>
              {path !== "/login" && <Link href={localePath("/login", locale)}>{t.signIn}</Link>}
              {path !== "/onboard" && (
                <Link href={localePath("/onboard", locale)} className={path === "/login" ? "go" : "go hide"}><span className="tx">{t.start}</span></Link>
              )}
            </>
          )}
          <ThemeToggle className="ico" labels={{ dark: t.dark, light: t.light }} />
          <LocaleSwitcher variant="site" label={t.language} reloadOnChange={!softLocaleSwitch} />
        </nav>
      </div>
    </header>
  );
}
