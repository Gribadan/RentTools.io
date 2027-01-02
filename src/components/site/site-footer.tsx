import Link from "next/link";
import { FeedbackLink } from "@/components/feedback-button";
import { SupportButton } from "@/components/project-support";
import { localePath } from "@/lib/i18n/alternates";
import type { Locale } from "@/lib/i18n/translations";

const COPY: Record<Locale, { nav: string; about: string; blog: string; changelog: string; terms: string; privacy: string; ads: string; cookies: string }> = {
  en: { nav: "Footer links", about: "About RentTools", blog: "Blog", changelog: "Changelog", terms: "Terms", privacy: "Privacy", ads: "Advertising", cookies: "Essential cookies only: no tracking, no analytics." },
  ru: { nav: "Ссылки внизу", about: "О RentTools", blog: "Блог", changelog: "История изменений", terms: "Условия", privacy: "Конфиденциальность", ads: "Реклама", cookies: "Только служебные cookie — без трекинга и аналитики." },
  de: { nav: "Links im Fußbereich", about: "Über RentTools", blog: "Blog", changelog: "Änderungen", terms: "Nutzungsbedingungen", privacy: "Datenschutz", ads: "Werbung", cookies: "Nur notwendige Cookies: kein Tracking, keine Analyse." },
  fr: { nav: "Liens de bas de page", about: "À propos de RentTools", blog: "Blog", changelog: "Nouveautés", terms: "Conditions", privacy: "Confidentialité", ads: "Publicité", cookies: "Cookies indispensables uniquement : ni suivi, ni statistiques." },
  es: { nav: "Enlaces del pie", about: "Acerca de RentTools", blog: "Blog", changelog: "Novedades", terms: "Condiciones", privacy: "Privacidad", ads: "Publicidad", cookies: "Solo cookies necesarias: sin rastreo ni analítica." },
};

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <footer className="foot">
      <div className="in">
        <div>© {new Date().getFullYear()} RentTools · MIT License</div>
        <nav aria-label={t.nav}>
          <Link href={localePath("/about", locale)}>{t.about}</Link>
          <Link href={localePath("/blog", locale)}>{t.blog}</Link>
          <Link href={localePath("/changelog", locale)}>{t.changelog}</Link>
          <Link href={localePath("/terms", locale)}>{t.terms}</Link>
          <Link href={localePath("/privacy", locale)}>{t.privacy}</Link>
          <a href="mailto:support@renttools.io?subject=Advertising%20enquiry">{t.ads}</a>
          <FeedbackLink />
          <SupportButton look="site" />
        </nav>
        <div>{t.cookies}</div>
      </div>
    </footer>
  );
}
