import type { Locale } from "@/lib/i18n/translations";

export type Ability = "calendar" | "bookings" | "sync" | "cleaning";
/** Every final answer the server can give about an invitation. */
export type Outcome = "done" | "already" | "own" | "expired" | "revoked" | "used" | "lost" | "broken";

interface OutcomeCopy {
  title: string;
  text: (property: string) => string;
  hint?: string;
}

interface InviteCopy {
  title: string;
  invites: string;
  can: string;
  abilities: Record<Ability, [name: string, detail: string]>;
  ownerOnly: string;
  accept: string;
  accepting: string;
  later: string;
  daysLeft: (days: number) => string;
  failed: string;
  loading: string;
  loadingText: string;
  outcomes: Record<Outcome, OutcomeCopy>;
  openProperty: string;
  openPanel: string;
  retry: string;
  copyLink: string;
  copied: string;
  signedInAs: string;
  switchAccount: string;
}

const plural = (locale: Locale, n: number, forms: Partial<Record<Intl.LDMLPluralRule, string>>) =>
  `${n} ${forms[new Intl.PluralRules(locale).select(n)] ?? forms.other ?? ""}`;

export const INVITE_COPY: Record<Locale, InviteCopy> = {
  en: {
    title: "You're getting the *keys*.",
    invites: "invites you to manage",
    can: "What you'll be able to do",
    abilities: {
      calendar: ["Calendar", "See every night of the property and block the free ones."],
      bookings: ["Bookings", "Add bookings, change dates and guest details."],
      sync: ["Sync", "Connect and refresh calendars from Airbnb, Booking.com and other platforms."],
      cleaning: ["Cleaning", "Plan cleanings and mark the finished ones."],
    },
    ownerOnly: "Only the owner can delete the property or invite other managers.",
    accept: "Accept the invitation",
    accepting: "Opening the door",
    later: "Not now",
    daysLeft: (n) => `The invitation works for ${plural("en", n, { one: "more day", other: "more days" })}.`,
    failed: "It didn't go through. Check your internet and try again.",
    loading: "Opening the invitation",
    loadingText: "It takes a couple of seconds.",
    outcomes: {
      done: { title: "You're a *manager* now.", text: (p) => `“${p}” is already in your list of properties.` },
      already: { title: "You're already a *manager*.", text: (p) => `You accepted this invitation earlier. “${p}” is in your list of properties.` },
      own: { title: "This is your *property*.", text: (p) => `The invitation is for a manager, and you own “${p}”. Send the link to the person who will help you.` },
      expired: { title: "The invitation is *out of date*.", text: () => "The link works for 7 days, and they have passed.", hint: "Ask the owner to send a new one." },
      revoked: { title: "The invitation was *cancelled*.", text: () => "The owner closed this link.", hint: "If that's a mistake, ask them to send a new one." },
      used: { title: "The link has been *used*.", text: () => "It works once, and the invitation was accepted from another account.", hint: "Was that you? Switch accounts below. If not, ask for a new link." },
      lost: { title: "No such *invitation*.", text: () => "Perhaps the link wasn't copied in full.", hint: "Open it again from the message or ask for a new one." },
      broken: { title: "The invitation *didn't open*.", text: () => "Check your internet and try again." },
    },
    openProperty: "Open the property",
    openPanel: "Open the dashboard",
    retry: "Try again",
    copyLink: "Copy the link",
    copied: "Copied",
    signedInAs: "You're signed in as",
    switchAccount: "Switch",
  },
  ru: {
    title: "Вам дают *ключи*.",
    invites: "приглашает вас управлять объектом",
    can: "Что вы сможете делать",
    abilities: {
      calendar: ["Календарь", "Видеть все ночи объекта и закрывать свободные."],
      bookings: ["Брони", "Вносить брони, менять даты и данные гостей."],
      sync: ["Синхронизация", "Подключать и обновлять календари Airbnb, Booking.com и других площадок."],
      cleaning: ["Уборка", "Планировать уборки и отмечать готовые."],
    },
    ownerOnly: "Удалить объект и приглашать других менеджеров может только владелец.",
    accept: "Принять приглашение",
    accepting: "Открываем дверь",
    later: "Не сейчас",
    daysLeft: (n) => `Приглашение действует ещё ${plural("ru", n, { one: "день", few: "дня", other: "дней" })}.`,
    failed: "Не получилось принять. Проверьте интернет и попробуйте ещё раз.",
    loading: "Открываем приглашение",
    loadingText: "Это займёт пару секунд.",
    outcomes: {
      done: { title: "Теперь вы *менеджер*.", text: (p) => `«${p}» уже в вашем списке объектов.` },
      already: { title: "Вы уже *менеджер*.", text: (p) => `Это приглашение вы приняли раньше. «${p}» есть в вашем списке объектов.` },
      own: { title: "Это ваш *объект*.", text: (p) => `Приглашение для менеджера, а «${p}» принадлежит вам. Отправьте ссылку тому, кто будет вам помогать.` },
      expired: { title: "Приглашение *устарело*.", text: () => "Ссылка работает 7 дней, и они прошли.", hint: "Попросите владельца прислать новую." },
      revoked: { title: "Приглашение *отменили*.", text: () => "Владелец закрыл эту ссылку.", hint: "Если это ошибка, попросите его прислать новую." },
      used: { title: "Ссылка уже *сработала*.", text: () => "Она действует один раз, и приглашение приняли с другого аккаунта.", hint: "Это были вы? Смените аккаунт внизу. Если нет, попросите новую ссылку." },
      lost: { title: "Приглашение *не нашлось*.", text: () => "Возможно, ссылка скопировалась не целиком.", hint: "Откройте её ещё раз из сообщения или попросите новую." },
      broken: { title: "Приглашение *не открылось*.", text: () => "Проверьте интернет и попробуйте ещё раз." },
    },
    openProperty: "Открыть объект",
    openPanel: "Открыть панель",
    retry: "Попробовать ещё раз",
    copyLink: "Скопировать ссылку",
    copied: "Скопировано",
    signedInAs: "Вы вошли как",
    switchAccount: "Сменить",
  },
  de: {
    title: "Sie bekommen die *Schlüssel*.",
    invites: "lädt Sie ein, dieses Objekt zu verwalten:",
    can: "Das können Sie dann",
    abilities: {
      calendar: ["Kalender", "Alle Nächte des Objekts sehen und freie sperren."],
      bookings: ["Buchungen", "Buchungen eintragen, Daten und Gästeangaben ändern."],
      sync: ["Abgleich", "Kalender von Airbnb, Booking.com und anderen Plattformen verbinden und aktualisieren."],
      cleaning: ["Reinigung", "Reinigungen planen und erledigte abhaken."],
    },
    ownerOnly: "Nur der Eigentümer kann das Objekt löschen und weitere Verwalter einladen.",
    accept: "Einladung annehmen",
    accepting: "Tür wird geöffnet",
    later: "Nicht jetzt",
    daysLeft: (n) => `Die Einladung gilt noch ${plural("de", n, { one: "Tag", other: "Tage" })}.`,
    failed: "Das hat nicht geklappt. Prüfen Sie Ihr Internet und versuchen Sie es erneut.",
    loading: "Einladung wird geöffnet",
    loadingText: "Das dauert ein paar Sekunden.",
    outcomes: {
      done: { title: "Sie sind jetzt *Verwalter*.", text: (p) => `„${p}“ steht schon in Ihrer Objektliste.` },
      already: { title: "Sie sind bereits *Verwalter*.", text: (p) => `Sie haben diese Einladung schon angenommen. „${p}“ steht in Ihrer Objektliste.` },
      own: { title: "Das ist Ihr *Objekt*.", text: (p) => `Die Einladung ist für einen Verwalter, und „${p}“ gehört Ihnen. Senden Sie den Link der Person, die Ihnen helfen soll.` },
      expired: { title: "Die Einladung ist *abgelaufen*.", text: () => "Der Link gilt 7 Tage, und die sind vorbei.", hint: "Bitten Sie den Eigentümer um einen neuen." },
      revoked: { title: "Die Einladung wurde *zurückgezogen*.", text: () => "Der Eigentümer hat diesen Link geschlossen.", hint: "Falls das ein Irrtum ist, bitten Sie um einen neuen." },
      used: { title: "Der Link wurde schon *benutzt*.", text: () => "Er gilt einmal, und die Einladung wurde mit einem anderen Konto angenommen.", hint: "Waren Sie das? Wechseln Sie unten das Konto. Sonst bitten Sie um einen neuen Link." },
      lost: { title: "Einladung *nicht gefunden*.", text: () => "Vielleicht wurde der Link nicht vollständig kopiert.", hint: "Öffnen Sie ihn noch einmal aus der Nachricht oder bitten Sie um einen neuen." },
      broken: { title: "Die Einladung *öffnet sich nicht*.", text: () => "Prüfen Sie Ihr Internet und versuchen Sie es erneut." },
    },
    openProperty: "Objekt öffnen",
    openPanel: "Dashboard öffnen",
    retry: "Erneut versuchen",
    copyLink: "Link kopieren",
    copied: "Kopiert",
    signedInAs: "Angemeldet als",
    switchAccount: "Wechseln",
  },
  fr: {
    title: "On vous confie les *clés*.",
    invites: "vous invite à gérer",
    can: "Ce que vous pourrez faire",
    abilities: {
      calendar: ["Calendrier", "Voir toutes les nuits du logement et bloquer celles qui sont libres."],
      bookings: ["Réservations", "Ajouter des réservations, modifier les dates et les voyageurs."],
      sync: ["Synchro", "Connecter et actualiser les calendriers Airbnb, Booking.com et autres."],
      cleaning: ["Ménage", "Planifier les ménages et cocher ceux qui sont faits."],
    },
    ownerOnly: "Seul le propriétaire peut supprimer le logement et inviter d'autres gestionnaires.",
    accept: "Accepter l'invitation",
    accepting: "Ouverture de la porte",
    later: "Pas maintenant",
    daysLeft: (n) => `L'invitation est encore valable ${plural("fr", n, { one: "jour", other: "jours" })}.`,
    failed: "Cela n'a pas fonctionné. Vérifiez votre connexion et réessayez.",
    loading: "Ouverture de l'invitation",
    loadingText: "Cela prend quelques secondes.",
    outcomes: {
      done: { title: "Vous êtes *gestionnaire*.", text: (p) => `« ${p} » figure déjà dans votre liste de logements.` },
      already: { title: "Vous êtes déjà *gestionnaire*.", text: (p) => `Vous avez déjà accepté cette invitation. « ${p} » figure dans votre liste de logements.` },
      own: { title: "C'est votre *logement*.", text: (p) => `L'invitation s'adresse à un gestionnaire, et « ${p} » vous appartient. Envoyez le lien à la personne qui vous aidera.` },
      expired: { title: "L'invitation a *expiré*.", text: () => "Le lien fonctionne 7 jours, et ils sont écoulés.", hint: "Demandez-en un nouveau au propriétaire." },
      revoked: { title: "L'invitation a été *annulée*.", text: () => "Le propriétaire a fermé ce lien.", hint: "Si c'est une erreur, demandez-en un nouveau." },
      used: { title: "Le lien a déjà *servi*.", text: () => "Il fonctionne une seule fois, et l'invitation a été acceptée depuis un autre compte.", hint: "C'était vous ? Changez de compte ci-dessous. Sinon, demandez un nouveau lien." },
      lost: { title: "Invitation *introuvable*.", text: () => "Le lien n'a peut-être pas été copié en entier.", hint: "Rouvrez-le depuis le message ou demandez-en un nouveau." },
      broken: { title: "L'invitation *ne s'ouvre pas*.", text: () => "Vérifiez votre connexion et réessayez." },
    },
    openProperty: "Ouvrir le logement",
    openPanel: "Ouvrir le tableau de bord",
    retry: "Réessayer",
    copyLink: "Copier le lien",
    copied: "Copié",
    signedInAs: "Connecté en tant que",
    switchAccount: "Changer",
  },
  es: {
    title: "Le dan las *llaves*.",
    invites: "le invita a gestionar",
    can: "Qué podrá hacer",
    abilities: {
      calendar: ["Calendario", "Ver todas las noches del alojamiento y cerrar las libres."],
      bookings: ["Reservas", "Añadir reservas, cambiar fechas y datos de los huéspedes."],
      sync: ["Sincronización", "Conectar y actualizar calendarios de Airbnb, Booking.com y otras plataformas."],
      cleaning: ["Limpieza", "Planificar limpiezas y marcar las terminadas."],
    },
    ownerOnly: "Solo el propietario puede eliminar el alojamiento e invitar a otros gestores.",
    accept: "Aceptar la invitación",
    accepting: "Abriendo la puerta",
    later: "Ahora no",
    daysLeft: (n) => `A la invitación le quedan ${plural("es", n, { one: "día", other: "días" })}.`,
    failed: "No se ha podido aceptar. Compruebe su internet e inténtelo de nuevo.",
    loading: "Abriendo la invitación",
    loadingText: "Tardará un par de segundos.",
    outcomes: {
      done: { title: "Ahora es *gestor*.", text: (p) => `«${p}» ya está en su lista de alojamientos.` },
      already: { title: "Ya es *gestor*.", text: (p) => `Aceptó esta invitación antes. «${p}» está en su lista de alojamientos.` },
      own: { title: "Es su *alojamiento*.", text: (p) => `La invitación es para un gestor, y «${p}» es suyo. Envíe el enlace a quien le vaya a ayudar.` },
      expired: { title: "La invitación ha *caducado*.", text: () => "El enlace funciona 7 días, y ya han pasado.", hint: "Pida uno nuevo al propietario." },
      revoked: { title: "Han *anulado* la invitación.", text: () => "El propietario ha cerrado este enlace.", hint: "Si es un error, pídale uno nuevo." },
      used: { title: "El enlace ya se ha *usado*.", text: () => "Funciona una sola vez, y la invitación se aceptó desde otra cuenta.", hint: "¿Fue usted? Cambie de cuenta abajo. Si no, pida un enlace nuevo." },
      lost: { title: "No hay tal *invitación*.", text: () => "Quizá el enlace no se copió entero.", hint: "Ábralo otra vez desde el mensaje o pida uno nuevo." },
      broken: { title: "La invitación *no se abre*.", text: () => "Compruebe su internet e inténtelo de nuevo." },
    },
    openProperty: "Abrir el alojamiento",
    openPanel: "Abrir el panel",
    retry: "Intentar de nuevo",
    copyLink: "Copiar el enlace",
    copied: "Copiado",
    signedInAs: "Ha entrado como",
    switchAccount: "Cambiar",
  },
};
