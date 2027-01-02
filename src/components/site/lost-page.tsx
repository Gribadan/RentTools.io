"use client";

import Link from "next/link";
import { openFeedback } from "@/components/feedback-button";
import { localePath } from "@/lib/i18n/alternates";
import { useI18n } from "@/lib/i18n/context";
import type { Locale } from "@/lib/i18n/translations";
import { useSession } from "@/lib/session-context";
import { Headline } from "./accent";
import { House } from "./house";
import { HousedPage } from "./housed-page";

interface LostCopy {
  page: string;
  pageText: string;
  post: string;
  postText: string;
  error: string;
  errorText: string;
  errorAgain: string;
  home: string;
  panel: string;
  blog: string;
  readBlog: string;
  retry: string;
  retrying: string;
  code: string;
  askLink: string;
  askError: string;
  write: string;
}

const COPY: Record<Locale, LostCopy> = {
  en: { page: "There is no such *page*.", pageText: "Perhaps the link has a mistake, or the page was removed.", post: "There is no such *article*.", postText: "Perhaps the link has a mistake, or the article was removed.", error: "The page *didn't open*.", errorText: "The mistake is on my side. Try again.", errorAgain: "It didn't work again. Wait a couple of minutes and try once more.", home: "Go to the home page", panel: "Open the dashboard", blog: "Open the blog", readBlog: "Read the blog", retry: "Try again", retrying: "Opening", code: "Error code", askLink: "Is the link from this site?", askError: "Doesn't help?", write: "Write to me" },
  ru: { page: "Такой страницы *нет*.", pageText: "Возможно, в ссылке ошибка или страницу убрали.", post: "Такой статьи *нет*.", postText: "Возможно, в ссылке ошибка или статью убрали.", error: "Страница *не открылась*.", errorText: "Ошибка на моей стороне. Попробуйте ещё раз.", errorAgain: "Снова не получилось. Подождите пару минут и попробуйте ещё раз.", home: "На главную", panel: "Открыть панель", blog: "Открыть блог", readBlog: "Читать блог", retry: "Попробовать ещё раз", retrying: "Открываем", code: "Код ошибки", askLink: "Ссылка с этого сайта?", askError: "Не помогает?", write: "Напишите мне" },
  de: { page: "Diese Seite gibt es *nicht*.", pageText: "Vielleicht ist der Link fehlerhaft oder die Seite wurde entfernt.", post: "Diesen Artikel gibt es *nicht*.", postText: "Vielleicht ist der Link fehlerhaft oder der Artikel wurde entfernt.", error: "Die Seite *öffnet sich nicht*.", errorText: "Der Fehler liegt bei mir. Versuchen Sie es erneut.", errorAgain: "Wieder nicht geklappt. Warten Sie ein paar Minuten und versuchen Sie es noch einmal.", home: "Zur Startseite", panel: "Dashboard öffnen", blog: "Blog öffnen", readBlog: "Blog lesen", retry: "Erneut versuchen", retrying: "Wird geöffnet", code: "Fehlercode", askLink: "Ist der Link von dieser Website?", askError: "Hilft nicht?", write: "Schreiben Sie mir" },
  fr: { page: "Cette page *n'existe pas*.", pageText: "Le lien contient peut-être une erreur, ou la page a été retirée.", post: "Cet article *n'existe pas*.", postText: "Le lien contient peut-être une erreur, ou l'article a été retiré.", error: "La page *ne s'ouvre pas*.", errorText: "L'erreur vient de moi. Réessayez.", errorAgain: "Toujours pas. Attendez quelques minutes et réessayez.", home: "Aller à l'accueil", panel: "Ouvrir le tableau de bord", blog: "Ouvrir le blog", readBlog: "Lire le blog", retry: "Réessayer", retrying: "Ouverture", code: "Code d'erreur", askLink: "Le lien vient de ce site ?", askError: "Ça n'aide pas ?", write: "Écrivez-moi" },
  es: { page: "Esta página *no existe*.", pageText: "Quizá el enlace tenga un error o la página se haya retirado.", post: "Este artículo *no existe*.", postText: "Quizá el enlace tenga un error o el artículo se haya retirado.", error: "La página *no se abre*.", errorText: "El error es mío. Inténtelo de nuevo.", errorAgain: "Sigue sin funcionar. Espere un par de minutos e inténtelo otra vez.", home: "Ir al inicio", panel: "Abrir el panel", blog: "Abrir el blog", readBlog: "Leer el blog", retry: "Intentar de nuevo", retrying: "Abriendo", code: "Código de error", askLink: "¿El enlace es de este sitio?", askError: "¿No ayuda?", write: "Escríbame" },
};

function WriteToMe({ ask, write }: { ask: string; write: string }) {
  return (
    <div className="join">
      <span><span className="tx">{ask}</span><button type="button" onClick={openFeedback}><span className="tx">{write}</span></button></span>
    </div>
  );
}

/** Nobody lives at this number: the window is dark and there is no smoke. */
export function LostPage({ what }: { what: "page" | "post" }) {
  const { locale } = useI18n();
  const signedIn = useSession() !== null;
  const t = COPY[locale];
  const home = { href: localePath("/", locale), label: t.home };
  const blog = localePath("/blog", locale);
  const main = what === "post" ? { href: blog, label: t.blog } : signedIn ? { href: "/dashboard", label: t.panel } : home;
  const second = what === "post" ? home : { href: blog, label: t.readBlog };
  return (
    <HousedPage>
      <House state="walls roofed out">
        <div className="body cz">
          <div className="nr" aria-hidden="true">404</div>
          <h1><Headline text={t[what]} /></h1>
          <p className="sub">{what === "post" ? t.postText : t.pageText}</p>
          <Link className="btn pri" href={main.href}><span className="tx">{main.label}</span></Link>
          <Link className="goo" href={second.href}><span className="tx">{second.label}</span></Link>
        </div>
      </House>
      <WriteToMe ask={t.askLink} write={t.write} />
    </HousedPage>
  );
}

interface FailedPageProps {
  code?: string;
  retrying: boolean;
  failedAgain: boolean;
  onRetry: () => void;
}

export function FailedPage({ code, retrying, failedAgain, onRetry }: FailedPageProps) {
  const { locale } = useI18n();
  const t = COPY[locale];
  return (
    <HousedPage>
      <House state="walls roofed out">
        <div className="body cz">
          <h1><Headline text={t.error} /></h1>
          <p className="sub" role="status">{failedAgain ? t.errorAgain : t.errorText}</p>
          {code && <p className="hint">{t.code} <b>{code}</b></p>}
          <button type="button" className="btn pri" aria-busy={retrying} onClick={onRetry}><span className="tx">{retrying ? t.retrying : t.retry}</span></button>
          {/* a full load: the broken page must not stay in memory */}
          <a className="goo" href={localePath("/", locale)}><span className="tx">{t.home}</span></a>
        </div>
      </House>
      <WriteToMe ask={t.askError} write={t.write} />
    </HousedPage>
  );
}
