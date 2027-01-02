import type { SectionKey } from "@/lib/blog/sections";
import type { TopicSlug } from "@/lib/blog/topics";
import type { Locale } from "./translations";

interface TopicCopy {
  name: string;
  /** The name inside "All about …". */
  inTitle: string;
  about: string;
}

export const TOPIC_COPY: Record<Locale, Record<TopicSlug, TopicCopy>> = {
  en: {
    cleaning: { name: "Cleaning", inTitle: "cleaning", about: "How to plan the visits, agree with the cleaner and be ready before check-in." },
    pricing: { name: "Pricing", inTitle: "pricing", about: "What to charge per night, which extras to ask for and what is left after fees." },
    airbnb: { name: "Airbnb", inTitle: "Airbnb", about: "Fees, reviews, cancellations and the calendar on this platform." },
    tools: { name: "Tools", inTitle: "tools", about: "Apps, locks, Wi-Fi and guides that take part of the work off you." },
    "guest-comms": { name: "Guests", inTitle: "guests", about: "Arrival, messages, guest forms and reviews." },
    "calendar-sync": { name: "Calendars", inTitle: "calendars", about: "How to link the platforms, avoid two bookings for the same dates and find a mistake." },
    "booking-com": { name: "Booking.com", inTitle: "Booking.com", about: "Fees, payouts, no-shows and the calendar on this platform." },
    taxes: { name: "Paperwork and taxes", inTitle: "paperwork and taxes", about: "Guest data, taxes and rules for people who rent out a home." },
  },
  ru: {
    cleaning: { name: "Уборка", inTitle: "уборку", about: "Как составить расписание, договориться с\u00a0уборщиком и\u00a0успеть до\u00a0заезда." },
    pricing: { name: "Цены", inTitle: "цены", about: "Сколько брать за\u00a0ночь, какие доплаты просить и\u00a0что остаётся после комиссий." },
    airbnb: { name: "Airbnb", inTitle: "Airbnb", about: "Комиссии, отзывы, отмены и\u00a0календарь на\u00a0этой площадке." },
    tools: { name: "Техника", inTitle: "технику", about: "Программы, замки, Wi-Fi и\u00a0инструкции, которые берут на\u00a0себя часть работы." },
    "guest-comms": { name: "Гости", inTitle: "гостей", about: "Заезд, сообщения, анкеты и\u00a0отзывы." },
    "calendar-sync": { name: "Календари", inTitle: "календари", about: "Как связать площадки, не\u00a0поймать две брони на\u00a0одни даты и\u00a0найти ошибку." },
    "booking-com": { name: "Booking.com", inTitle: "Booking.com", about: "Комиссии, выплаты, неявки и\u00a0календарь на\u00a0этой площадке." },
    taxes: { name: "Документы и налоги", inTitle: "документы и\u00a0налоги", about: "Данные гостей, налоги и\u00a0правила для тех, кто сдаёт жильё." },
  },
  de: {
    cleaning: { name: "Reinigung", inTitle: "Reinigung", about: "Termine planen, sich mit der Reinigungskraft abstimmen und vor der Anreise fertig sein." },
    pricing: { name: "Preise", inTitle: "Preise", about: "Was eine Nacht kosten darf, welche Zuschläge üblich sind und was nach den Gebühren bleibt." },
    airbnb: { name: "Airbnb", inTitle: "Airbnb", about: "Gebühren, Bewertungen, Stornierungen und der Kalender auf dieser Plattform." },
    tools: { name: "Technik", inTitle: "Technik", about: "Programme, Schlösser, WLAN und Anleitungen, die Ihnen einen Teil der Arbeit abnehmen." },
    "guest-comms": { name: "Gäste", inTitle: "Gäste", about: "Anreise, Nachrichten, Gästeformulare und Bewertungen." },
    "calendar-sync": { name: "Kalender", inTitle: "Kalender", about: "Plattformen verbinden, zwei Buchungen für dieselben Tage vermeiden und Fehler finden." },
    "booking-com": { name: "Booking.com", inTitle: "Booking.com", about: "Gebühren, Auszahlungen, nicht angereiste Gäste und der Kalender auf dieser Plattform." },
    taxes: { name: "Unterlagen und Steuern", inTitle: "Unterlagen und Steuern", about: "Gästedaten, Steuern und Regeln für alle, die eine Unterkunft vermieten." },
  },
  fr: {
    cleaning: { name: "Ménage", inTitle: "le ménage", about: "Planifier les passages, s’accorder avec la personne qui nettoie et finir avant l’arrivée." },
    pricing: { name: "Prix", inTitle: "les prix", about: "Combien demander par nuit, quels suppléments prévoir et ce qui reste après les commissions." },
    airbnb: { name: "Airbnb", inTitle: "Airbnb", about: "Commissions, avis, annulations et calendrier sur cette plateforme." },
    tools: { name: "Équipement", inTitle: "l’équipement", about: "Logiciels, serrures, Wi-Fi et guides qui prennent en charge une partie du travail." },
    "guest-comms": { name: "Voyageurs", inTitle: "les voyageurs", about: "Arrivée, messages, formulaires et avis." },
    "calendar-sync": { name: "Calendriers", inTitle: "les calendriers", about: "Relier les plateformes, éviter deux réservations aux mêmes dates et trouver une erreur." },
    "booking-com": { name: "Booking.com", inTitle: "Booking.com", about: "Commissions, versements, absences et calendrier sur cette plateforme." },
    taxes: { name: "Papiers et impôts", inTitle: "les papiers et les impôts", about: "Données des voyageurs, impôts et règles pour ceux qui louent un logement." },
  },
  es: {
    cleaning: { name: "Limpieza", inTitle: "la limpieza", about: "Cómo planificar las visitas, acordarlas con quien limpia y terminar antes de la llegada." },
    pricing: { name: "Precios", inTitle: "los precios", about: "Cuánto cobrar por noche, qué suplementos pedir y qué queda después de las comisiones." },
    airbnb: { name: "Airbnb", inTitle: "Airbnb", about: "Comisiones, reseñas, cancelaciones y el calendario en esta plataforma." },
    tools: { name: "Equipamiento", inTitle: "el equipamiento", about: "Programas, cerraduras, wifi y guías que le quitan parte del trabajo." },
    "guest-comms": { name: "Huéspedes", inTitle: "los huéspedes", about: "Llegada, mensajes, formularios y reseñas." },
    "calendar-sync": { name: "Calendarios", inTitle: "los calendarios", about: "Cómo enlazar las plataformas, evitar dos reservas en las mismas fechas y encontrar un error." },
    "booking-com": { name: "Booking.com", inTitle: "Booking.com", about: "Comisiones, pagos, huéspedes que no llegan y el calendario en esta plataforma." },
    taxes: { name: "Papeles e impuestos", inTitle: "los papeles y los impuestos", about: "Datos de los huéspedes, impuestos y normas para quienes alquilan una vivienda." },
  },
};

export const SECTION_COPY: Record<Locale, Record<SectionKey, string>> = {
  en: {
    schedule: "Cleaning schedule", cleaner: "Working with a cleaner", ready: "Ready for check-in", supplies: "Linen and supplies", arrival: "Arrival, departure and keys",
    messages: "Messages and guides", forms: "Guest forms", reviews: "Reviews and host status", linking: "Linking calendars", dates: "Dates and bookings", errors: "Mistakes and double bookings",
    nightly: "Price per night", fees: "Extras and deposits", payouts: "Fees and payouts", disputes: "Cancellations, refunds and disputes", costs: "Costs and payback", damage: "Insurance and damage",
    rules: "Taxes and rules", devices: "Wi-Fi, locks and sensors", listing: "Listing and co-host", other: "More on this topic",
  },
  ru: {
    schedule: "Расписание уборок", cleaner: "Работа с уборщиком", ready: "Жильё готово к заезду", supplies: "Бельё и расходники", arrival: "Заезд, выезд и ключи",
    messages: "Сообщения и инструкции", forms: "Анкеты гостей", reviews: "Отзывы и статус хоста", linking: "Связать календари", dates: "Даты и брони", errors: "Ошибки и двойные брони",
    nightly: "Цена за ночь", fees: "Доплаты и залоги", payouts: "Комиссии и выплаты", disputes: "Отмены, возвраты и споры", costs: "Расходы и окупаемость", damage: "Страховка и ущерб",
    rules: "Налоги и правила", devices: "Wi-Fi, замки и датчики", listing: "Объявление и со-хост", other: "Ещё по теме",
  },
  de: {
    schedule: "Reinigungsplan", cleaner: "Arbeit mit der Reinigungskraft", ready: "Bereit zur Anreise", supplies: "Wäsche und Verbrauchsmaterial", arrival: "Anreise, Abreise und Schlüssel",
    messages: "Nachrichten und Anleitungen", forms: "Gästeformulare", reviews: "Bewertungen und Gastgeberstatus", linking: "Kalender verbinden", dates: "Termine und Buchungen", errors: "Fehler und Doppelbuchungen",
    nightly: "Preis pro Nacht", fees: "Zuschläge und Kautionen", payouts: "Gebühren und Auszahlungen", disputes: "Stornos, Erstattungen und Streitfälle", costs: "Kosten und Rentabilität", damage: "Versicherung und Schäden",
    rules: "Steuern und Regeln", devices: "WLAN, Schlösser und Sensoren", listing: "Inserat und Co-Gastgeber", other: "Mehr zum Thema",
  },
  fr: {
    schedule: "Planning du ménage", cleaner: "Travailler avec la personne qui nettoie", ready: "Logement prêt pour l’arrivée", supplies: "Linge et consommables", arrival: "Arrivée, départ et clés",
    messages: "Messages et guides", forms: "Formulaires des voyageurs", reviews: "Avis et statut d’hôte", linking: "Relier les calendriers", dates: "Dates et réservations", errors: "Erreurs et doubles réservations",
    nightly: "Prix de la nuit", fees: "Suppléments et cautions", payouts: "Commissions et versements", disputes: "Annulations, remboursements et litiges", costs: "Dépenses et rentabilité", damage: "Assurance et dégâts",
    rules: "Impôts et règles", devices: "Wi-Fi, serrures et capteurs", listing: "Annonce et co-hôte", other: "Aussi sur ce thème",
  },
  es: {
    schedule: "Calendario de limpiezas", cleaner: "Trabajar con quien limpia", ready: "Listo para la llegada", supplies: "Ropa de cama y consumibles", arrival: "Llegada, salida y llaves",
    messages: "Mensajes y guías", forms: "Formularios de huéspedes", reviews: "Reseñas y estatus de anfitrión", linking: "Enlazar calendarios", dates: "Fechas y reservas", errors: "Errores y reservas dobles",
    nightly: "Precio por noche", fees: "Suplementos y fianzas", payouts: "Comisiones y pagos", disputes: "Cancelaciones, reembolsos y disputas", costs: "Gastos y rentabilidad", damage: "Seguro y daños",
    rules: "Impuestos y normas", devices: "Wifi, cerraduras y sensores", listing: "Anuncio y coanfitrión", other: "Más sobre el tema",
  },
};
