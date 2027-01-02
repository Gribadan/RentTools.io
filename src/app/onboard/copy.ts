import type { Locale } from "@/lib/i18n/translations";
import type { Preset, Problem, Swatch } from "./draft";

export interface OnboardCopy {
  title: string;
  lead: string;
  name: string;
  namePlaceholder: string;
  connect: string;
  status: Record<"empty" | "fresh" | "testing" | "valid" | "invalid", string>;
  problem: Record<Problem, string>;
  url: (platform: string) => string;
  platformName: string;
  ownPlatform: string;
  check: string;
  again: string;
  toggle: { close: string; give: string; take: string };
  toggleAria: { close: (platform: string) => string; give: (platform: string) => string; take: (platform: string) => string };
  steps: (platform: string) => string;
  take: string;
  give: string;
  takeTitle: (platform: string) => string;
  giveTitle: (platform: string) => string;
  sampleTitle: string;
  sampleNote: string;
  ourTitle: (platform: string) => string;
  ourNote: string;
  copy: string;
  copied: string;
  noName: string;
  toName: string;
  color: string;
  colors: Record<Swatch, string>;
  remove: string;
  add: string;
  story: { none: string; one: string; many: string };
  account: string;
  finish: { none: string; some: (good: number, all: number) => string; all: (good: number, all: number) => string };
  submit: string;
  saving: string;
  saveFailed: string;
  note: string;
  signIn: string;
  guide: Record<Exclude<Preset, "vrbo"> | "any", { take: string[]; give: string[] }>;
}

const en: OnboardCopy = {
  title: "Set up your *first property*",
  lead: "Paste your Airbnb and Booking.com calendar links, then give them ours. You only need an account at the end.",
  name: "Property name",
  namePlaceholder: "My first property",
  connect: "Connect your calendars",
  status: { empty: "Not connected", fresh: "Not checked", testing: "Checking…", valid: "Link checked", invalid: "Wrong link" },
  problem: {
    badUrl: "This link looks odd. Make sure it starts with https://",
    listing: "This is a listing page, and we need a calendar. The right link has ical or .ics in it.",
    notCalendar: "No calendar opens at this link. Copy it from the platform once more.",
    unreachable: "The link did not open. Try again in a minute or copy it once more.",
    tooMany: "Too many checks in a row. Try again in a minute.",
    unchecked: "The check did not work. Try again, or save the link as it is and carry on.",
  },
  url: (platform) => (platform ? `${platform} calendar link` : "Calendar link"),
  platformName: "Platform name",
  ownPlatform: "your platform",
  check: "Check",
  again: "Try again",
  toggle: { close: "Close", give: "Give ours back", take: "Find the link" },
  toggleAria: { close: (p) => `Close the guide for ${p}`, give: (p) => `Give our link back to ${p}`, take: (p) => `Find the link on ${p}` },
  steps: (p) => `Two steps for ${p}`,
  take: "Get the link",
  give: "Give ours back",
  takeTitle: (p) => (p ? `Where to find the link on ${p}` : "Where to find the link"),
  giveTitle: (p) => (p ? `Where to paste our link on ${p}` : "Where to paste our link"),
  sampleTitle: "What the right link looks like",
  sampleNote: "It has ical or .ics in it. The address of the listing page will not work.",
  ourTitle: (p) => `Our link for ${p}`,
  ourNote: "It never changes. It starts sending bookings as soon as you sign up.",
  copy: "Copy link",
  copied: "Copied",
  noName: "The link appears once you name the property.",
  toName: "Name the property",
  color: "Colour in the calendar",
  colors: { a: "Pink", b: "Blue", v: "Lilac", g: "Green", t: "Turquoise" },
  remove: "Remove platform",
  add: "Another platform",
  story: {
    none: "For now the platforms know nothing about each other’s bookings.",
    one: "One calendar is in. Connect a second one and they will start closing nights for each other.",
    many: "Connected. A night sold on one platform closes on the others.",
  },
  account: "Create your account",
  finish: {
    none: "You can go without platforms and add them later in the dashboard.",
    some: (good, all) => `${good} of ${all} checked. You can fix the rest after signing up.`,
    all: (good, all) => `${good} of ${all} checked. All that is left is to save.`,
  },
  submit: "Save and create account",
  saving: "Saving…",
  saveFailed: "Saving did not work. Check your connection and try again.",
  note: "Free, no card. Already have an account?",
  signIn: "Sign in",
  guide: {
    airbnb: {
      take: ["Open your listing on airbnb.com and go to “Calendar”.", "On the right, open “Availability settings” (the gear).", "Find the “Sync calendars” section.", "Click “Export calendar” and copy the link."],
      give: ["Go back to “Sync calendars” on Airbnb.", "If another calendar is already linked there directly, remove it.", "Click “Import calendar” and paste our link.", "Name it RentTools Sync and save."],
    },
    booking: {
      take: ["Sign in to the extranet at admin.booking.com.", "Open “Rates & Availability”, then “Sync calendars”.", "In the “Export” section click “Copy link”."],
      give: ["Go back to “Sync calendars” on Booking.com.", "If another calendar is already linked there directly, remove it.", "In the “Import” section paste our link.", "Name it RentTools Sync and save."],
    },
    any: {
      take: ["Find the calendar export on the platform. It is usually under “Calendar” and called “Export” or iCal. Copy the link and paste it into the field above."],
      give: ["In the same place, under calendar import, paste our link and save."],
    },
  },
};

const ru: OnboardCopy = {
  title: "Настройте свой *первый объект*",
  lead: "Вставьте ссылки на календари Airbnb и Booking.com, потом верните им нашу. Аккаунт нужен только в конце.",
  name: "Название объекта",
  namePlaceholder: "Мой первый объект",
  connect: "Подключите календари",
  status: { empty: "Не подключена", fresh: "Не проверена", testing: "Проверяем…", valid: "Ссылка проверена", invalid: "Ссылка не подошла" },
  problem: {
    badUrl: "Ссылка выглядит странно. Проверьте, что она начинается с https://",
    listing: "Это страница объявления, а нужен календарь. В нужной ссылке есть слово ical или .ics.",
    notCalendar: "По этой ссылке календарь не открывается. Скопируйте её на площадке ещё раз.",
    unreachable: "Ссылка не открылась. Попробуйте через минуту или скопируйте её ещё раз.",
    tooMany: "Слишком много проверок подряд. Попробуйте через минуту.",
    unchecked: "Проверить не получилось. Попробуйте ещё раз или оставьте ссылку как есть и идите дальше.",
  },
  url: (platform) => (platform ? `Ссылка на календарь ${platform}` : "Ссылка на календарь"),
  platformName: "Название площадки",
  ownPlatform: "своей площадки",
  check: "Проверить",
  again: "Ещё раз",
  toggle: { close: "Свернуть", give: "Вернуть нашу", take: "Где взять ссылку" },
  toggleAria: { close: (p) => `Свернуть инструкцию ${p}`, give: (p) => `Вернуть нашу ссылку ${p}`, take: (p) => `Где взять ссылку ${p}` },
  steps: (p) => `Два шага для ${p}`,
  take: "Взять ссылку",
  give: "Вернуть нашу",
  takeTitle: (p) => (p ? `Где взять ссылку в ${p}` : "Где взять ссылку"),
  giveTitle: (p) => (p ? `Куда вставить нашу ссылку в ${p}` : "Куда вставить нашу ссылку"),
  sampleTitle: "Как выглядит нужная ссылка",
  sampleNote: "В ней есть слово ical или .ics. Адрес страницы объявления не подойдёт.",
  ourTitle: (p) => `Наша ссылка для ${p}`,
  ourNote: "Она не изменится. Брони начнёт отдавать сразу после регистрации.",
  copy: "Скопировать ссылку",
  copied: "Скопировано",
  noName: "Ссылка появится, когда вы назовёте объект.",
  toName: "Назвать объект",
  color: "Цвет в календаре",
  colors: { a: "Розовый", b: "Голубой", v: "Сиреневый", g: "Зелёный", t: "Бирюзовый" },
  remove: "Убрать площадку",
  add: "Другая площадка",
  story: {
    none: "Пока площадки не знают про брони друг друга.",
    one: "Один календарь есть. Подключите второй, и они начнут закрывать ночи друг у друга.",
    many: "Связаны. Ночь, проданная на одной площадке, закроется на остальных.",
  },
  account: "Создайте аккаунт",
  finish: {
    none: "Можно и без площадок, добавите их потом в панели.",
    some: (good, all) => `Проверено ${good} из ${all}. Что не прошло, поправите после регистрации.`,
    all: (good, all) => `Проверено ${good} из ${all}. Осталось сохранить.`,
  },
  submit: "Сохранить и создать аккаунт",
  saving: "Сохраняем…",
  saveFailed: "Сохранить не получилось. Проверьте интернет и попробуйте ещё раз.",
  note: "Бесплатно, без карты. Уже есть аккаунт?",
  signIn: "Войти",
  guide: {
    airbnb: {
      take: ["Откройте объявление на airbnb.com и перейдите в «Календарь».", "Справа откройте «Настройки доступности» (шестерёнка).", "Найдите раздел «Синхронизация календарей».", "Нажмите «Экспортировать календарь» и скопируйте ссылку."],
      give: ["Вернитесь в «Синхронизацию календарей» на Airbnb.", "Если там уже подключён другой календарь напрямую, удалите его.", "Нажмите «Импортировать календарь» и вставьте нашу ссылку.", "Назовите его RentTools Sync и сохраните."],
    },
    booking: {
      take: ["Войдите в экстранет admin.booking.com.", "Откройте «Цены и наличие мест», затем «Синхронизация календарей».", "В разделе «Экспорт» нажмите «Скопировать ссылку»."],
      give: ["Вернитесь в «Синхронизацию календарей» на Booking.com.", "Если там уже подключён другой календарь напрямую, удалите его.", "В разделе «Импорт» вставьте нашу ссылку.", "Назовите её RentTools Sync и сохраните."],
    },
    any: {
      take: ["Найдите на площадке экспорт календаря. Обычно он в разделе «Календарь» и называется «Экспорт» или iCal. Скопируйте ссылку и вставьте её в поле выше."],
      give: ["Там же, в разделе импорта календаря, вставьте нашу ссылку и сохраните."],
    },
  },
};

const de: OnboardCopy = {
  title: "Richten Sie Ihre *erste Unterkunft* ein",
  lead: "Fügen Sie die Kalenderlinks von Airbnb und Booking.com ein und tragen Sie dort unseren ein. Ein Konto brauchen Sie erst am Ende.",
  name: "Name der Unterkunft",
  namePlaceholder: "Meine erste Unterkunft",
  connect: "Kalender verbinden",
  status: { empty: "Nicht verbunden", fresh: "Nicht geprüft", testing: "Wird geprüft…", valid: "Link geprüft", invalid: "Falscher Link" },
  problem: {
    badUrl: "Der Link sieht ungewöhnlich aus. Prüfen Sie, ob er mit https:// beginnt",
    listing: "Das ist die Seite des Inserats, gebraucht wird aber der Kalender. Im richtigen Link steht ical oder .ics.",
    notCalendar: "Unter diesem Link öffnet sich kein Kalender. Kopieren Sie ihn noch einmal von der Plattform.",
    unreachable: "Der Link ließ sich nicht öffnen. Versuchen Sie es in einer Minute oder kopieren Sie ihn noch einmal.",
    tooMany: "Zu viele Prüfungen hintereinander. Versuchen Sie es in einer Minute.",
    unchecked: "Die Prüfung hat nicht geklappt. Versuchen Sie es noch einmal oder lassen Sie den Link so und machen Sie weiter.",
  },
  url: (platform) => (platform ? `Kalenderlink von ${platform}` : "Kalenderlink"),
  platformName: "Name der Plattform",
  ownPlatform: "Ihre Plattform",
  check: "Prüfen",
  again: "Noch einmal",
  toggle: { close: "Schließen", give: "Unseren eintragen", take: "Link finden" },
  toggleAria: { close: (p) => `Anleitung für ${p} schließen`, give: (p) => `Unseren Link bei ${p} eintragen`, take: (p) => `Link bei ${p} finden` },
  steps: (p) => `Zwei Schritte für ${p}`,
  take: "Link holen",
  give: "Unseren eintragen",
  takeTitle: (p) => (p ? `Wo Sie den Link bei ${p} finden` : "Wo Sie den Link finden"),
  giveTitle: (p) => (p ? `Wo unser Link bei ${p} hingehört` : "Wo unser Link hingehört"),
  sampleTitle: "So sieht der richtige Link aus",
  sampleNote: "Darin steht ical oder .ics. Die Adresse der Inseratsseite funktioniert nicht.",
  ourTitle: (p) => `Unser Link für ${p}`,
  ourNote: "Er ändert sich nie. Sobald Sie registriert sind, liefert er die Buchungen.",
  copy: "Link kopieren",
  copied: "Kopiert",
  noName: "Der Link erscheint, sobald die Unterkunft einen Namen hat.",
  toName: "Namen eingeben",
  color: "Farbe im Kalender",
  colors: { a: "Rosa", b: "Hellblau", v: "Flieder", g: "Grün", t: "Türkis" },
  remove: "Plattform entfernen",
  add: "Andere Plattform",
  story: {
    none: "Noch wissen die Plattformen nichts von den Buchungen der anderen.",
    one: "Ein Kalender ist da. Verbinden Sie einen zweiten, dann sperren sie einander die Nächte.",
    many: "Verbunden. Eine Nacht, die auf einer Plattform verkauft ist, wird auf den anderen gesperrt.",
  },
  account: "Konto erstellen",
  finish: {
    none: "Es geht auch ohne Plattformen. Sie können sie später im Dashboard ergänzen.",
    some: (good, all) => `${good} von ${all} geprüft. Den Rest können Sie nach der Registrierung korrigieren.`,
    all: (good, all) => `${good} von ${all} geprüft. Jetzt nur noch speichern.`,
  },
  submit: "Speichern und Konto erstellen",
  saving: "Wird gespeichert…",
  saveFailed: "Das Speichern hat nicht geklappt. Prüfen Sie die Verbindung und versuchen Sie es noch einmal.",
  note: "Kostenlos, ohne Karte. Schon ein Konto?",
  signIn: "Anmelden",
  guide: {
    airbnb: {
      take: ["Öffnen Sie Ihr Inserat auf airbnb.com und gehen Sie zu „Kalender“.", "Öffnen Sie rechts die „Verfügbarkeitseinstellungen“ (Zahnrad).", "Suchen Sie den Abschnitt „Kalender synchronisieren“.", "Klicken Sie auf „Kalender exportieren“ und kopieren Sie den Link."],
      give: ["Gehen Sie bei Airbnb zurück zu „Kalender synchronisieren“.", "Ist dort schon ein anderer Kalender direkt verbunden, entfernen Sie ihn.", "Klicken Sie auf „Kalender importieren“ und fügen Sie unseren Link ein.", "Nennen Sie ihn RentTools Sync und speichern Sie."],
    },
    booking: {
      take: ["Melden Sie sich im Extranet admin.booking.com an.", "Öffnen Sie „Preise & Verfügbarkeit“, dann „Kalender synchronisieren“.", "Klicken Sie im Abschnitt „Export“ auf „Link kopieren“."],
      give: ["Gehen Sie bei Booking.com zurück zu „Kalender synchronisieren“.", "Ist dort schon ein anderer Kalender direkt verbunden, entfernen Sie ihn.", "Fügen Sie unseren Link im Abschnitt „Import“ ein.", "Nennen Sie ihn RentTools Sync und speichern Sie."],
    },
    any: {
      take: ["Suchen Sie auf der Plattform den Kalender-Export. Meist steht er unter „Kalender“ und heißt „Export“ oder iCal. Kopieren Sie den Link und fügen Sie ihn oben in das Feld ein."],
      give: ["Fügen Sie unseren Link an derselben Stelle beim Kalender-Import ein und speichern Sie."],
    },
  },
};

const fr: OnboardCopy = {
  title: "Configurez votre *premier logement*",
  lead: "Collez les liens des calendriers Airbnb et Booking.com, puis donnez-leur le nôtre. Le compte n’est nécessaire qu’à la fin.",
  name: "Nom du logement",
  namePlaceholder: "Mon premier logement",
  connect: "Connectez vos calendriers",
  status: { empty: "Non connecté", fresh: "Non vérifié", testing: "Vérification…", valid: "Lien vérifié", invalid: "Mauvais lien" },
  problem: {
    badUrl: "Ce lien a l’air étrange. Vérifiez qu’il commence par https://",
    listing: "C’est la page de l’annonce, or il faut le calendrier. Le bon lien contient ical ou .ics.",
    notCalendar: "Aucun calendrier ne s’ouvre avec ce lien. Copiez-le à nouveau depuis la plateforme.",
    unreachable: "Le lien ne s’est pas ouvert. Réessayez dans une minute ou copiez-le à nouveau.",
    tooMany: "Trop de vérifications à la suite. Réessayez dans une minute.",
    unchecked: "La vérification n’a pas abouti. Réessayez, ou laissez le lien tel quel et continuez.",
  },
  url: (platform) => (platform ? `Lien du calendrier ${platform}` : "Lien du calendrier"),
  platformName: "Nom de la plateforme",
  ownPlatform: "votre plateforme",
  check: "Vérifier",
  again: "Réessayer",
  toggle: { close: "Fermer", give: "Coller le nôtre", take: "Trouver le lien" },
  toggleAria: { close: (p) => `Fermer le guide pour ${p}`, give: (p) => `Coller notre lien sur ${p}`, take: (p) => `Trouver le lien sur ${p}` },
  steps: (p) => `Deux étapes pour ${p}`,
  take: "Prendre le lien",
  give: "Coller le nôtre",
  takeTitle: (p) => (p ? `Où trouver le lien sur ${p}` : "Où trouver le lien"),
  giveTitle: (p) => (p ? `Où coller notre lien sur ${p}` : "Où coller notre lien"),
  sampleTitle: "À quoi ressemble le bon lien",
  sampleNote: "Il contient ical ou .ics. L’adresse de la page de l’annonce ne convient pas.",
  ourTitle: (p) => `Notre lien pour ${p}`,
  ourNote: "Il ne changera pas. Il transmettra les réservations dès votre inscription.",
  copy: "Copier le lien",
  copied: "Copié",
  noName: "Le lien apparaîtra quand vous aurez nommé le logement.",
  toName: "Nommer le logement",
  color: "Couleur dans le calendrier",
  colors: { a: "Rose", b: "Bleu clair", v: "Lilas", g: "Vert", t: "Turquoise" },
  remove: "Retirer la plateforme",
  add: "Autre plateforme",
  story: {
    none: "Pour l’instant, les plateformes ignorent les réservations des autres.",
    one: "Un calendrier est là. Connectez-en un deuxième et ils fermeront les nuits l’un pour l’autre.",
    many: "Connectés. Une nuit vendue sur une plateforme se ferme sur les autres.",
  },
  account: "Créez votre compte",
  finish: {
    none: "Vous pouvez continuer sans plateforme et les ajouter plus tard dans votre espace.",
    some: (good, all) => `${good} sur ${all} vérifiés. Vous corrigerez le reste après l’inscription.`,
    all: (good, all) => `${good} sur ${all} ${good === 1 ? "vérifié" : "vérifiés"}. Il ne reste qu’à enregistrer.`,
  },
  submit: "Enregistrer et créer le compte",
  saving: "Enregistrement…",
  saveFailed: "L’enregistrement n’a pas abouti. Vérifiez votre connexion et réessayez.",
  note: "Gratuit, sans carte. Déjà un compte ?",
  signIn: "Se connecter",
  guide: {
    airbnb: {
      take: ["Ouvrez votre annonce sur airbnb.com et allez dans « Calendrier ».", "À droite, ouvrez « Paramètres de disponibilité » (la roue dentée).", "Trouvez la rubrique « Synchroniser les calendriers ».", "Cliquez sur « Exporter le calendrier » et copiez le lien."],
      give: ["Revenez à « Synchroniser les calendriers » sur Airbnb.", "Si un autre calendrier y est déjà connecté directement, supprimez-le.", "Cliquez sur « Importer un calendrier » et collez notre lien.", "Nommez-le RentTools Sync et enregistrez."],
    },
    booking: {
      take: ["Connectez-vous à l’extranet admin.booking.com.", "Ouvrez « Tarifs et disponibilités », puis « Synchroniser les calendriers ».", "Dans la partie « Exporter », cliquez sur « Copier le lien »."],
      give: ["Revenez à « Synchroniser les calendriers » sur Booking.com.", "Si un autre calendrier y est déjà connecté directement, supprimez-le.", "Collez notre lien dans la partie « Importer ».", "Nommez-le RentTools Sync et enregistrez."],
    },
    any: {
      take: ["Trouvez l’export du calendrier sur la plateforme. Il est souvent dans « Calendrier », sous le nom « Exporter » ou iCal. Copiez le lien et collez-le dans le champ ci-dessus."],
      give: ["Au même endroit, dans l’import de calendrier, collez notre lien et enregistrez."],
    },
  },
};

const es: OnboardCopy = {
  title: "Configure su *primer alojamiento*",
  lead: "Pegue los enlaces de los calendarios de Airbnb y Booking.com y luego deles el nuestro. La cuenta solo hace falta al final.",
  name: "Nombre del alojamiento",
  namePlaceholder: "Mi primer alojamiento",
  connect: "Conecte los calendarios",
  status: { empty: "Sin conectar", fresh: "Sin comprobar", testing: "Comprobando…", valid: "Enlace comprobado", invalid: "Enlace incorrecto" },
  problem: {
    badUrl: "El enlace parece raro. Compruebe que empieza por https://",
    listing: "Es la página del anuncio y hace falta el calendario. El enlace correcto contiene ical o .ics.",
    notCalendar: "Con este enlace no se abre ningún calendario. Cópielo otra vez de la plataforma.",
    unreachable: "El enlace no se abrió. Inténtelo en un minuto o cópielo otra vez.",
    tooMany: "Demasiadas comprobaciones seguidas. Inténtelo en un minuto.",
    unchecked: "No se pudo comprobar. Inténtelo de nuevo o deje el enlace así y continúe.",
  },
  url: (platform) => (platform ? `Enlace del calendario de ${platform}` : "Enlace del calendario"),
  platformName: "Nombre de la plataforma",
  ownPlatform: "su plataforma",
  check: "Comprobar",
  again: "Otra vez",
  toggle: { close: "Cerrar", give: "Pegar el nuestro", take: "Buscar el enlace" },
  toggleAria: { close: (p) => `Cerrar la guía de ${p}`, give: (p) => `Pegar nuestro enlace en ${p}`, take: (p) => `Buscar el enlace en ${p}` },
  steps: (p) => `Dos pasos para ${p}`,
  take: "Copiar el suyo",
  give: "Pegar el nuestro",
  takeTitle: (p) => (p ? `Dónde está el enlace en ${p}` : "Dónde está el enlace"),
  giveTitle: (p) => (p ? `Dónde pegar nuestro enlace en ${p}` : "Dónde pegar nuestro enlace"),
  sampleTitle: "Cómo es el enlace correcto",
  sampleNote: "Contiene ical o .ics. La dirección de la página del anuncio no sirve.",
  ourTitle: (p) => `Nuestro enlace para ${p}`,
  ourNote: "No cambiará. Empezará a enviar las reservas en cuanto se registre.",
  copy: "Copiar enlace",
  copied: "Copiado",
  noName: "El enlace aparecerá cuando ponga nombre al alojamiento.",
  toName: "Poner nombre",
  color: "Color en el calendario",
  colors: { a: "Rosa", b: "Celeste", v: "Lila", g: "Verde", t: "Turquesa" },
  remove: "Quitar plataforma",
  add: "Otra plataforma",
  story: {
    none: "Por ahora las plataformas no saben nada de las reservas de las demás.",
    one: "Ya hay un calendario. Conecte otro y empezarán a cerrarse las noches entre sí.",
    many: "Conectados. Una noche vendida en una plataforma se cierra en las demás.",
  },
  account: "Cree su cuenta",
  finish: {
    none: "Puede seguir sin plataformas y añadirlas después en el panel.",
    some: (good, all) => `Comprobados ${good} de ${all}. El resto lo corregirá después de registrarse.`,
    all: (good, all) => `Comprobados ${good} de ${all}. Solo queda guardar.`,
  },
  submit: "Guardar y crear cuenta",
  saving: "Guardando…",
  saveFailed: "No se pudo guardar. Compruebe la conexión e inténtelo de nuevo.",
  note: "Gratis, sin tarjeta. ¿Ya tiene cuenta?",
  signIn: "Iniciar sesión",
  guide: {
    airbnb: {
      take: ["Abra su anuncio en airbnb.com y vaya a «Calendario».", "A la derecha, abra «Configuración de disponibilidad» (el engranaje).", "Busque la sección «Sincronizar calendarios».", "Pulse «Exportar calendario» y copie el enlace."],
      give: ["Vuelva a «Sincronizar calendarios» en Airbnb.", "Si ya hay otro calendario conectado directamente, elimínelo.", "Pulse «Importar calendario» y pegue nuestro enlace.", "Llámelo RentTools Sync y guarde."],
    },
    booking: {
      take: ["Entre en la extranet admin.booking.com.", "Abra «Tarifas y disponibilidad» y luego «Sincronizar calendarios».", "En la sección «Exportar», pulse «Copiar enlace»."],
      give: ["Vuelva a «Sincronizar calendarios» en Booking.com.", "Si ya hay otro calendario conectado directamente, elimínelo.", "Pegue nuestro enlace en la sección «Importar».", "Llámelo RentTools Sync y guarde."],
    },
    any: {
      take: ["Busque la exportación del calendario en la plataforma. Suele estar en «Calendario» y llamarse «Exportar» o iCal. Copie el enlace y péguelo en el campo de arriba."],
      give: ["En el mismo sitio, en la importación de calendarios, pegue nuestro enlace y guarde."],
    },
  },
};

export const ONBOARD_COPY: Record<Locale, OnboardCopy> = { en, ru, de, fr, es };
