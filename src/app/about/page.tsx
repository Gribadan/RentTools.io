import type { Metadata } from "next";
import { MarketingHeader } from "@/components/marketing-header";
import { ProjectCredit } from "@/components/project-credit";
import { JsonLd } from "@/components/json-ld";
import { founder } from "@/lib/project";
import { getLocale } from "@/lib/i18n/server";
import { localizedAlternates, SITE_URL } from "@/lib/i18n/alternates";

const copy = {
  en: ["About RentTools", "Why I built RentTools", "I’m", "a developer and a host.", "When a guest books on Airbnb, I need to know which nights are still available on Booking.com and when there’s time to clean. I built RentTools to see all of that in one calendar.", "How it works", "RentTools reads the iCal feeds you connect. Each platform checks for changes on its own schedule, so a new booking can take time to appear elsewhere.", "RentTools is free and open source. I cover hosting costs. Contributions are optional.", "View the source on GitHub"],
  ru: ["О RentTools", "Зачем я создал RentTools", "Меня зовут", "Я разработчик и сам сдаю жильё.", "Когда гость бронирует жильё на Airbnb, мне нужно знать, какие ночи ещё свободны на Booking.com и когда успеть с уборкой. Я создал RentTools, чтобы видеть всё это в одном календаре.", "Как это работает", "RentTools читает подключённые календари iCal. Каждая площадка проверяет изменения по своему расписанию, поэтому новая бронь может появиться на других площадках с задержкой.", "RentTools бесплатный, а исходный код открыт. Я сам оплачиваю сервер. Поддержать проект можно по желанию.", "Исходный код на GitHub"],
  de: ["Über RentTools", "Warum ich RentTools entwickelt habe", "Ich bin", "Entwickler und Gastgeber.", "Wenn ein Gast über Airbnb bucht, möchte ich wissen, welche Nächte auf Booking.com noch frei sind und wann Zeit für die Reinigung bleibt. Mit RentTools sehe ich alles in einem Kalender.", "So funktioniert es", "RentTools liest die verknüpften iCal-Kalender. Jede Plattform ruft Änderungen in eigenen Abständen ab. Daher können Buchungen auf anderen Plattformen später erscheinen.", "RentTools ist kostenlos und quelloffen. Ich bezahle das Hosting. Beiträge sind freiwillig.", "Quellcode auf GitHub"],
  fr: ["À propos de RentTools", "Pourquoi j’ai créé RentTools", "Je m’appelle", "Je suis développeur et hôte.", "Quand un voyageur réserve sur Airbnb, je veux savoir quelles nuits restent libres sur Booking.com et quand prévoir le ménage. J’ai créé RentTools pour tout voir dans un seul calendrier.", "Comment ça marche", "RentTools lit les calendriers iCal que vous connectez. Chaque plateforme vérifie les changements à son rythme. Une réservation peut donc apparaître plus tard sur les autres plateformes.", "RentTools est gratuit et son code est ouvert. Je paie l’hébergement. Les contributions sont facultatives.", "Code source sur GitHub"],
  es: ["Acerca de RentTools", "Por qué creé RentTools", "Soy", "desarrollador y anfitrión.", "Cuando alguien reserva en Airbnb, quiero saber qué noches quedan libres en Booking.com y cuándo hay tiempo para limpiar. Creé RentTools para verlo todo en un solo calendario.", "Cómo funciona", "RentTools lee los calendarios iCal que conecte. Cada plataforma busca cambios a su ritmo, por lo que una reserva puede tardar en aparecer en las demás.", "RentTools es gratuito y de código abierto. Yo pago el alojamiento. Las aportaciones son voluntarias.", "Código fuente en GitHub"],
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const [title, , , , story] = copy[locale];
  const alternates = localizedAlternates("/about", locale);
  const description = founder.name + " — " + story;
  return {
    title: { absolute: title }, description, alternates,
    openGraph: { title, description, url: alternates.canonical },
    twitter: { card: "summary", title, description },
  };
}

export default async function AboutPage() {
  const locale = await getLocale();
  const [title, heading, intro, role, story, section, sync, costs, source] = copy[locale];
  return (
    <div className="editorial min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <MarketingHeader sticky />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "AboutPage", name: title,
        url: SITE_URL + localizedAlternates("/about", locale).canonical, inLanguage: locale,
        author: founder, about: { "@id": SITE_URL + "/#organization" },
        isPartOf: { "@id": SITE_URL + "/#website" },
      }} />
      <main className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
        <p className="text-center text-sm text-[var(--ink-3)]">{title}</p>
        <h1 className="display mt-4 text-center text-4xl font-semibold sm:text-5xl">{heading}</h1>
        <article className="mt-10 space-y-5 rounded-2xl border border-[var(--line)] bg-[var(--bg-2)] p-6 leading-relaxed text-[var(--ink-2)] sm:p-10">
          <p>{intro} <a href={founder.url} className="font-semibold underline underline-offset-4">{locale === "ru" ? "Илья Асминкин" : founder.name}</a>{locale === "ru" || locale === "fr" ? ". " : ", "}{role}</p>
          <p>{story}</p>
          <h2 className="border-t border-[var(--line)] pt-6 text-xl font-semibold text-[var(--ink)]">{section}</h2>
          <p>{sync}</p>
          <p>{costs}</p>
          <a href="https://github.com/Gribadan/RentTools.io" className="inline-block text-sm font-medium underline underline-offset-4">{source}</a>
        </article>
      </main>
      <footer className="border-t border-[var(--line)] pb-16"><ProjectCredit locale={locale} /></footer>
    </div>
  );
}
