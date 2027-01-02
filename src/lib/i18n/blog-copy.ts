import type { Locale } from "./translations";

type Forms = (count: number) => string;

export interface BlogCopy {
  metaTitle: string; metaDescription: string; home: string; path: string; articles: Forms;
  title: string; intro: string; search: string; searchExample: string; clear: string; topics: string; all: string;
  fresh: string; more: string; allArticles: string; found: (query: string) => string; pageOf: (page: number, pages: number) => string; shortPageOf: (page: number, pages: number) => string;
  pages: string; pageLabel: (page: number) => string; back: string; next: string;
  nothing: (query: string) => string; nothingHint: string; suggest: string; empty: string;
  ctaTitle: string; ctaText: string; ctaStart: string; ctaDashboard: string;
  aboutTopic: (topic: string) => string; topicTitle: (topic: string) => string; sections: string; oneArticle: string; showMore: (count: number) => string; collapse: string; otherTopics: string;
  minutes: (count: number) => string;
}

export interface ArticleCopy {
  untranslated: string; minutesRead: (count: number) => string; cover: string; contents: string; parts: Forms; summary: string; faq: string;
  share: string; copy: string; copied: string; copyByHand: string; mail: string; moreAbout: (topic: string) => string;
}

export interface CommentCopy {
  title: string; none: string; signIn: string; label: string; send: string; sending: string;
  tooShort: string; notSent: string; tooFast: string; signedOut: string; you: string; hidden: string; hide: string; show: string;
  remove: string; removeAsk: string; removeYes: string; keep: string; notChanged: string;
}

const twoForms = (one: string, many: string, single = (count: number): boolean => count === 1): Forms => (count) => `${count} ${single(count) ? one : many}`;
const russian = (one: string, few: string, many: string): Forms => (count) => {
  const tail = count % 10;
  const teen = count % 100 > 10 && count % 100 < 15;
  return `${count} ${teen || tail === 0 || tail > 4 ? many : tail === 1 ? one : few}`;
};

export const BLOG_COPY: Record<Locale, BlogCopy> = {
  en: {
    metaTitle: "Blog", metaDescription: "Practical guides on calendar sync, double-booking prevention, cleaning automation, and GDPR for short-term rental hosts.",
    home: "Home", path: "Breadcrumb", articles: twoForms("article", "articles"),
    title: "A blog for people who *rent out a home*", intro: "What to do about calendars, cleaning, prices and guests.",
    search: "Search the articles", searchExample: "Find an article, for example Wi-Fi", clear: "Clear the search", topics: "Topics", all: "All",
    fresh: "New", more: "More articles", allArticles: "All articles", found: (query) => `Found for “${query}”`,
    pageOf: (page, pages) => `page ${page} of ${pages}`, shortPageOf: (page, pages) => `${page} of ${pages}`, pages: "Pages", pageLabel: (page) => `Page ${page}`, back: "Back", next: "Next",
    nothing: (query) => `Nothing found for “${query}”`, nothingHint: "Try another word or choose a topic. You can also suggest what to write about.", suggest: "Suggest a topic", empty: "No articles yet",
    ctaTitle: "All bookings in one calendar", ctaText: "RentTools collects them from Airbnb and Booking.com. Free.", ctaStart: "Get started", ctaDashboard: "Open dashboard",
    aboutTopic: (topic) => `All about *${topic}*`, topicTitle: (topic) => `${topic}: articles for hosts`, sections: "Sections of the topic", oneArticle: "Article",
    showMore: (count) => `${count} more ${count === 1 ? "article" : "articles"}`, collapse: "Show fewer", otherTopics: "Other topics", minutes: (count) => `${count} min`,
  },
  ru: {
    metaTitle: "Блог", metaDescription: "Практические руководства для хостов: синхронизация календарей, предотвращение двойных бронирований, автоматизация уборок и GDPR.",
    home: "Главная", path: "Путь", articles: russian("статья", "статьи", "статей"),
    title: "Блог для тех, кто *сдаёт жильё*", intro: "Что делать с\u00a0календарями, уборкой, ценами и\u00a0гостями.",
    search: "Поиск по статьям", searchExample: "Найти статью, например Wi-Fi", clear: "Очистить поиск", topics: "Темы", all: "Все",
    fresh: "Новое", more: "Ещё статьи", allArticles: "Все статьи", found: (query) => `Нашлось по запросу «${query}»`,
    pageOf: (page, pages) => `страница ${page} из ${pages}`, shortPageOf: (page, pages) => `${page} из ${pages}`, pages: "Страницы", pageLabel: (page) => `Страница ${page}`, back: "Назад", next: "Дальше",
    nothing: (query) => `По запросу «${query}» ничего нет`, nothingHint: "Попробуйте другое слово или выберите тему. А\u00a0ещё можно подсказать, о\u00a0чём написать.", suggest: "Предложить тему", empty: "Статей пока нет",
    ctaTitle: "Все брони в\u00a0одном календаре", ctaText: "RentTools собирает их с\u00a0Airbnb и\u00a0Booking.com. Бесплатно.", ctaStart: "Начать", ctaDashboard: "Открыть панель",
    aboutTopic: (topic) => `Всё про *${topic}*`, topicTitle: (topic) => `${topic}: статьи для тех, кто сдаёт жильё`, sections: "Разделы темы", oneArticle: "Статья",
    showMore: (count) => `Ещё ${russian("статья", "статьи", "статей")(count)}`, collapse: "Свернуть", otherTopics: "Другие темы", minutes: (count) => `${count} мин`,
  },
  de: {
    metaTitle: "Blog", metaDescription: "Praktische Anleitungen für Kurzzeitvermieter: Kalendersynchronisation, Doppelbuchungen verhindern, Reinigungsautomatisierung und DSGVO.",
    home: "Start", path: "Brotkrumen", articles: twoForms("Artikel", "Artikel"),
    title: "Ein Blog für alle, die *vermieten*", intro: "Was tun mit Kalendern, Reinigung, Preisen und Gästen.",
    search: "Artikel durchsuchen", searchExample: "Artikel finden, zum Beispiel WLAN", clear: "Suche leeren", topics: "Themen", all: "Alle",
    fresh: "Neu", more: "Weitere Artikel", allArticles: "Alle Artikel", found: (query) => `Gefunden für „${query}“`,
    pageOf: (page, pages) => `Seite ${page} von ${pages}`, shortPageOf: (page, pages) => `${page} von ${pages}`, pages: "Seiten", pageLabel: (page) => `Seite ${page}`, back: "Zurück", next: "Weiter",
    nothing: (query) => `Nichts gefunden für „${query}“`, nothingHint: "Versuchen Sie ein anderes Wort oder wählen Sie ein Thema. Sie können auch vorschlagen, worüber wir schreiben sollen.", suggest: "Thema vorschlagen", empty: "Noch keine Artikel",
    ctaTitle: "Alle Buchungen in einem Kalender", ctaText: "RentTools holt sie von Airbnb und Booking.com. Kostenlos.", ctaStart: "Loslegen", ctaDashboard: "Dashboard öffnen",
    aboutTopic: (topic) => `Alles über *${topic}*`, topicTitle: (topic) => `${topic}: Artikel für Vermieter`, sections: "Abschnitte des Themas", oneArticle: "Artikel",
    showMore: (count) => `${count} weitere Artikel`, collapse: "Weniger anzeigen", otherTopics: "Andere Themen", minutes: (count) => `${count} Min.`,
  },
  fr: {
    metaTitle: "Blog", metaDescription: "Guides pratiques pour les hôtes de location courte durée : synchronisation des calendriers, prévention des doubles réservations, automatisation du ménage et RGPD.",
    home: "Accueil", path: "Fil d’Ariane", articles: twoForms("article", "articles", (count) => count < 2),
    title: "Le blog de ceux qui *louent leur logement*", intro: "Que faire des calendriers, du ménage, des prix et des voyageurs.",
    search: "Rechercher dans les articles", searchExample: "Trouver un article, par exemple Wi-Fi", clear: "Effacer la recherche", topics: "Thèmes", all: "Tous",
    fresh: "Nouveau", more: "Plus d’articles", allArticles: "Tous les articles", found: (query) => `Résultats pour « ${query} »`,
    pageOf: (page, pages) => `page ${page} sur ${pages}`, shortPageOf: (page, pages) => `${page} sur ${pages}`, pages: "Pages", pageLabel: (page) => `Page ${page}`, back: "Retour", next: "Suivant",
    nothing: (query) => `Aucun résultat pour « ${query} »`, nothingHint: "Essayez un autre mot ou choisissez un thème. Vous pouvez aussi proposer un sujet d’article.", suggest: "Proposer un sujet", empty: "Pas encore d’articles",
    ctaTitle: "Toutes les réservations dans un seul calendrier", ctaText: "RentTools les récupère sur Airbnb et Booking.com. Gratuit.", ctaStart: "Commencer", ctaDashboard: "Ouvrir mon espace",
    aboutTopic: (topic) => `Tout sur *${topic}*`, topicTitle: (topic) => `${topic} : articles pour les hôtes`, sections: "Rubriques du thème", oneArticle: "Article",
    showMore: (count) => `${count} ${count === 1 ? "autre article" : "autres articles"}`, collapse: "Réduire", otherTopics: "Autres thèmes", minutes: (count) => `${count} min`,
  },
  es: {
    metaTitle: "Blog", metaDescription: "Guías prácticas para anfitriones de alquiler vacacional: sincronización de calendarios, prevención de reservas dobles, automatización de limpiezas y RGPD.",
    home: "Inicio", path: "Migas de pan", articles: twoForms("artículo", "artículos"),
    title: "Un blog para quienes *alquilan su vivienda*", intro: "Qué hacer con los calendarios, la limpieza, los precios y los huéspedes.",
    search: "Buscar en los artículos", searchExample: "Busque un artículo, por ejemplo wifi", clear: "Borrar la búsqueda", topics: "Temas", all: "Todos",
    fresh: "Nuevo", more: "Más artículos", allArticles: "Todos los artículos", found: (query) => `Resultados para «${query}»`,
    pageOf: (page, pages) => `página ${page} de ${pages}`, shortPageOf: (page, pages) => `${page} de ${pages}`, pages: "Páginas", pageLabel: (page) => `Página ${page}`, back: "Atrás", next: "Siguiente",
    nothing: (query) => `No hay nada para «${query}»`, nothingHint: "Pruebe con otra palabra o elija un tema. También puede proponer sobre qué escribir.", suggest: "Proponer un tema", empty: "Aún no hay artículos",
    ctaTitle: "Todas las reservas en un solo calendario", ctaText: "RentTools las reúne desde Airbnb y Booking.com. Gratis.", ctaStart: "Comenzar", ctaDashboard: "Abrir el panel",
    aboutTopic: (topic) => `Todo sobre *${topic}*`, topicTitle: (topic) => `${topic}: artículos para anfitriones`, sections: "Secciones del tema", oneArticle: "Artículo",
    showMore: (count) => `${count} ${count === 1 ? "artículo más" : "artículos más"}`, collapse: "Mostrar menos", otherTopics: "Otros temas", minutes: (count) => `${count} min`,
  },
};

export const ARTICLE_COPY: Record<Locale, ArticleCopy> = {
  en: {
    untranslated: "", minutesRead: (count) => `${count} min read`, cover: "Article cover", contents: "In this article", parts: twoForms("part", "parts"), summary: "In short", faq: "Frequently asked questions",
    share: "Share", copy: "Copy link", copied: "Copied", copyByHand: "Copy this link:", mail: "Email", moreAbout: (topic) => `More about ${topic}`,
  },
  ru: {
    untranslated: "Этой статьи пока нет на\u00a0русском. Показываем её на\u00a0английском.", minutesRead: (count) => `${count} мин чтения`, cover: "Обложка статьи", contents: "В\u00a0статье", parts: russian("часть", "части", "частей"), summary: "Коротко", faq: "Частые вопросы",
    share: "Поделиться", copy: "Скопировать ссылку", copied: "Скопировано", copyByHand: "Скопируйте ссылку:", mail: "Почта", moreAbout: (topic) => `Ещё про ${topic}`,
  },
  de: {
    untranslated: "Diesen Artikel gibt es noch nicht auf Deutsch. Hier ist die englische Fassung.", minutesRead: (count) => `${count} Min. Lesezeit`, cover: "Titelbild des Artikels", contents: "In diesem Artikel", parts: twoForms("Teil", "Teile"), summary: "Kurz gesagt", faq: "Häufige Fragen",
    share: "Teilen", copy: "Link kopieren", copied: "Kopiert", copyByHand: "Kopieren Sie den Link:", mail: "E-Mail", moreAbout: (topic) => `Mehr über ${topic}`,
  },
  fr: {
    untranslated: "Cet article n’existe pas encore en français. Le voici en anglais.", minutesRead: (count) => `${count} min de lecture`, cover: "Image de l’article", contents: "Dans cet article", parts: twoForms("partie", "parties", (count) => count < 2), summary: "En bref", faq: "Questions fréquentes",
    share: "Partager", copy: "Copier le lien", copied: "Copié", copyByHand: "Copiez ce lien :", mail: "E-mail", moreAbout: (topic) => `À lire aussi sur ${topic}`,
  },
  es: {
    untranslated: "Este artículo aún no está en español. Lo mostramos en inglés.", minutesRead: (count) => `${count} min de lectura`, cover: "Imagen del artículo", contents: "En este artículo", parts: twoForms("parte", "partes"), summary: "En breve", faq: "Preguntas frecuentes",
    share: "Compartir", copy: "Copiar enlace", copied: "Copiado", copyByHand: "Copie este enlace:", mail: "Correo", moreAbout: (topic) => `Más sobre ${topic}`,
  },
};

export const COMMENT_COPY: Record<Locale, CommentCopy> = {
  en: {
    title: "Comments", none: "Nobody has written yet.", signIn: "Sign in to comment", label: "Your comment", send: "Send", sending: "Sending…",
    tooShort: "Write at least a couple of words.", notSent: "Not sent. Check your connection and try again, your text is still here.", tooFast: "Too many comments in a row. Wait a minute, your text is still here.", signedOut: "You are signed out. Copy your text and sign in again.",
    you: "You", hidden: "hidden, only you see it", hide: "Hide", show: "Show to everyone", remove: "Delete", removeAsk: "Delete for good?", removeYes: "Yes, delete", keep: "Keep", notChanged: "That did not work. Try again.",
  },
  ru: {
    title: "Комментарии", none: "Пока никто не написал.", signIn: "Войдите, чтобы написать", label: "Ваш комментарий", send: "Отправить", sending: "Отправляем…",
    tooShort: "Напишите хотя бы пару слов.", notSent: "Не отправилось. Проверьте интернет и попробуйте ещё раз, текст остался на месте.", tooFast: "Слишком много комментариев подряд. Подождите минуту, текст остался на месте.", signedOut: "Вы вышли из аккаунта. Скопируйте текст и войдите снова.",
    you: "Вы", hidden: "скрыт, видите только вы", hide: "Скрыть", show: "Показать всем", remove: "Удалить", removeAsk: "Удалить насовсем?", removeYes: "Да, удалить", keep: "Оставить", notChanged: "Не получилось. Попробуйте ещё раз.",
  },
  de: {
    title: "Kommentare", none: "Noch hat niemand geschrieben.", signIn: "Zum Schreiben anmelden", label: "Ihr Kommentar", send: "Senden", sending: "Wird gesendet…",
    tooShort: "Schreiben Sie wenigstens ein paar Wörter.", notSent: "Nicht gesendet. Prüfen Sie die Verbindung und versuchen Sie es noch einmal, Ihr Text ist noch da.", tooFast: "Zu viele Kommentare hintereinander. Warten Sie eine Minute, Ihr Text ist noch da.", signedOut: "Sie sind abgemeldet. Kopieren Sie den Text und melden Sie sich wieder an.",
    you: "Sie", hidden: "verborgen, nur für Sie sichtbar", hide: "Verbergen", show: "Allen zeigen", remove: "Löschen", removeAsk: "Endgültig löschen?", removeYes: "Ja, löschen", keep: "Behalten", notChanged: "Das hat nicht geklappt. Versuchen Sie es noch einmal.",
  },
  fr: {
    title: "Commentaires", none: "Personne n’a encore écrit.", signIn: "Se connecter pour écrire", label: "Votre commentaire", send: "Envoyer", sending: "Envoi…",
    tooShort: "Écrivez au moins quelques mots.", notSent: "Non envoyé. Vérifiez votre connexion et réessayez, votre texte est toujours là.", tooFast: "Trop de commentaires à la suite. Attendez une minute, votre texte est toujours là.", signedOut: "Vous êtes déconnecté. Copiez votre texte et reconnectez-vous.",
    you: "Vous", hidden: "masqué, visible par vous seul", hide: "Masquer", show: "Montrer à tous", remove: "Supprimer", removeAsk: "Supprimer définitivement ?", removeYes: "Oui, supprimer", keep: "Garder", notChanged: "Cela n’a pas fonctionné. Réessayez.",
  },
  es: {
    title: "Comentarios", none: "Nadie ha escrito todavía.", signIn: "Inicie sesión para escribir", label: "Su comentario", send: "Enviar", sending: "Enviando…",
    tooShort: "Escriba al menos un par de palabras.", notSent: "No se ha enviado. Revise la conexión e inténtelo de nuevo, su texto sigue aquí.", tooFast: "Demasiados comentarios seguidos. Espere un minuto, su texto sigue aquí.", signedOut: "Ha cerrado la sesión. Copie el texto y vuelva a entrar.",
    you: "Usted", hidden: "oculto, solo lo ve usted", hide: "Ocultar", show: "Mostrar a todos", remove: "Eliminar", removeAsk: "¿Eliminar para siempre?", removeYes: "Sí, eliminar", keep: "Conservar", notChanged: "No ha funcionado. Inténtelo de nuevo.",
  },
};
