import type { Locale } from "@/lib/i18n/translations";

interface AboutCopy {
  metaTitle: string;
  headline: string;
  /** Text around the author's first name. */
  hello: [before: string, name: string, after: string];
  /** {0}–{3} are the words that light up a step of the picture. */
  story: string;
  words: [string, string, string, string];
  captions: [string, string, string, string];
  guest: string;
  free: string;
  busy: string;
  cleaning: string;
  together: string;
  guestFrom: string;
  howTitle: string;
  howText: string;
  flowLabel: string;
  newBooking: string;
  learnsLater: string;
  freeTitle: string;
  freeText: string;
  start: string;
  dashboard: string;
  source: string;
  question: string;
}

export const ABOUT_COPY: Record<Locale, AboutCopy> = {
  en: {
    metaTitle: "About RentTools",
    headline: "Why I built *RentTools*",
    hello: ["My name is ", "Ilya", ". I'm a developer, and I rent out a home myself."],
    story: "When a guest books on {0}, I need to know which nights are still free on {1} and when there's time for {2}. I built RentTools to see all of that in {3}.",
    words: ["Airbnb", "Booking.com", "cleaning", "one calendar"],
    captions: ["A guest has booked nights on Airbnb.", "Booking.com shows which nights are taken and which are free.", "There is time for cleaning between guests.", "Both bookings and the cleaning in one calendar."],
    guest: "Guest",
    free: "Free",
    busy: "Taken",
    cleaning: "Cleaning",
    together: "all together",
    guestFrom: "from",
    howTitle: "How it works",
    howText: "RentTools reads the calendars you have connected. Each platform checks for changes on its own schedule, so a new booking can take time to appear on the others.",
    flowLabel: "A booking from Airbnb reaches RentTools, and Booking.com learns about it later, on its own schedule",
    newBooking: "new booking",
    learnsLater: "learns later",
    freeTitle: "Free. Open source.",
    freeText: "I pay for the server myself. You can support the project if you like.",
    start: "Get started",
    dashboard: "Open dashboard",
    source: "Source code",
    question: "Have a question? Write to me",
  },
  ru: {
    metaTitle: "О RentTools",
    headline: "Зачем я создал *RentTools*",
    hello: ["Меня зовут ", "Илья", ". Я разработчик и сам сдаю жильё."],
    story: "Когда гость бронирует жильё на {0}, мне нужно знать, какие ночи ещё свободны на {1} и когда успеть с {2}. Я создал RentTools, чтобы видеть всё это в {3}.",
    words: ["Airbnb", "Booking.com", "уборкой", "одном календаре"],
    captions: ["Гость забронировал ночи на Airbnb.", "На Booking.com видно, какие ночи заняты, а какие свободны.", "Между гостями есть время на уборку.", "Обе брони и уборка в одном календаре."],
    guest: "Гость",
    free: "Свободно",
    busy: "Занято",
    cleaning: "Уборка",
    together: "всё вместе",
    guestFrom: "с",
    howTitle: "Как это работает",
    howText: "RentTools читает календари, которые вы подключили. Каждая площадка проверяет изменения по своему расписанию, поэтому новая бронь может появиться на других площадках с задержкой.",
    flowLabel: "Бронь с Airbnb попадает в RentTools, а Booking.com узнаёт о ней позже, по своему расписанию",
    newBooking: "новая бронь",
    learnsLater: "узнает позже",
    freeTitle: "Бесплатно. Код открыт.",
    freeText: "Я сам оплачиваю сервер. Поддержать проект можно по желанию.",
    start: "Начать",
    dashboard: "Открыть панель",
    source: "Исходный код",
    question: "Есть вопрос? Напишите мне",
  },
  de: {
    metaTitle: "Über RentTools",
    headline: "Warum ich *RentTools* entwickelt habe",
    hello: ["Ich heiße ", "Ilya", ". Ich bin Entwickler und vermiete selbst eine Unterkunft."],
    story: "Wenn ein Gast über {0} bucht, muss ich wissen, welche Nächte auf {1} noch frei sind und wann Zeit für die {2} bleibt. Ich habe RentTools entwickelt, um das alles in {3} zu sehen.",
    words: ["Airbnb", "Booking.com", "Reinigung", "einem Kalender"],
    captions: ["Ein Gast hat Nächte auf Airbnb gebucht.", "Auf Booking.com sieht man, welche Nächte belegt und welche frei sind.", "Zwischen den Gästen bleibt Zeit für die Reinigung.", "Beide Buchungen und die Reinigung in einem Kalender."],
    guest: "Gast",
    free: "Frei",
    busy: "Belegt",
    cleaning: "Reinigung",
    together: "gemeinsam",
    guestFrom: "via",
    howTitle: "So funktioniert es",
    howText: "RentTools liest die Kalender, die Sie verbunden haben. Jede Plattform prüft Änderungen nach ihrem eigenen Zeitplan, deshalb kann eine neue Buchung auf den anderen Plattformen später erscheinen.",
    flowLabel: "Eine Buchung von Airbnb kommt bei RentTools an, Booking.com erfährt später davon, nach eigenem Zeitplan",
    newBooking: "neue Buchung",
    learnsLater: "erfährt es später",
    freeTitle: "Kostenlos. Offener Code.",
    freeText: "Den Server bezahle ich selbst. Wer möchte, kann das Projekt unterstützen.",
    start: "Loslegen",
    dashboard: "Dashboard öffnen",
    source: "Quellcode",
    question: "Haben Sie eine Frage? Schreiben Sie mir",
  },
  fr: {
    metaTitle: "À propos de RentTools",
    headline: "Pourquoi j’ai créé *RentTools*",
    hello: ["Je m’appelle ", "Ilya", ". Je suis développeur et je loue moi-même un logement."],
    story: "Quand un voyageur réserve sur {0}, je dois savoir quelles nuits sont encore libres sur {1} et quand faire le {2}. J’ai créé RentTools pour voir tout cela dans {3}.",
    words: ["Airbnb", "Booking.com", "ménage", "un seul calendrier"],
    captions: ["Un voyageur a réservé des nuits sur Airbnb.", "Sur Booking.com, on voit quelles nuits sont prises et lesquelles sont libres.", "Entre deux voyageurs, il reste du temps pour le ménage.", "Les deux réservations et le ménage dans un seul calendrier."],
    guest: "Voyageur",
    free: "Libre",
    busy: "Occupé",
    cleaning: "Ménage",
    together: "tout réuni",
    guestFrom: "de",
    howTitle: "Comment ça marche",
    howText: "RentTools lit les calendriers que vous avez connectés. Chaque plateforme vérifie les changements à son propre rythme, une nouvelle réservation peut donc apparaître avec du retard sur les autres.",
    flowLabel: "Une réservation Airbnb arrive dans RentTools, et Booking.com l’apprend plus tard, à son propre rythme",
    newBooking: "réservation",
    learnsLater: "l’apprend après",
    freeTitle: "Gratuit. Code ouvert.",
    freeText: "Je paie moi-même le serveur. Vous pouvez soutenir le projet si vous le souhaitez.",
    start: "Commencer",
    dashboard: "Ouvrir mon espace",
    source: "Code source",
    question: "Une question ? Écrivez-moi",
  },
  es: {
    metaTitle: "Acerca de RentTools",
    headline: "Por qué creé *RentTools*",
    hello: ["Me llamo ", "Ilya", ". Soy desarrollador y también alquilo un alojamiento."],
    story: "Cuando un huésped reserva en {0}, necesito saber qué noches siguen libres en {1} y cuándo da tiempo a la {2}. Creé RentTools para ver todo eso en {3}.",
    words: ["Airbnb", "Booking.com", "limpieza", "un solo calendario"],
    captions: ["Un huésped ha reservado noches en Airbnb.", "En Booking.com se ve qué noches están ocupadas y cuáles libres.", "Entre huéspedes hay tiempo para la limpieza.", "Las dos reservas y la limpieza en un solo calendario."],
    guest: "Huésped",
    free: "Libre",
    busy: "Ocupado",
    cleaning: "Limpieza",
    together: "todo junto",
    guestFrom: "de",
    howTitle: "Cómo funciona",
    howText: "RentTools lee los calendarios que ha conectado. Cada plataforma comprueba los cambios según su propio horario, por eso una reserva nueva puede tardar en aparecer en las demás.",
    flowLabel: "Una reserva de Airbnb llega a RentTools y Booking.com se entera más tarde, según su propio horario",
    newBooking: "reserva nueva",
    learnsLater: "se entera después",
    freeTitle: "Gratis. Código abierto.",
    freeText: "El servidor lo pago yo. Si quiere, puede apoyar el proyecto.",
    start: "Empezar",
    dashboard: "Abrir el panel",
    source: "Código fuente",
    question: "¿Tiene alguna pregunta? Escríbame",
  },
};
