// ============================================================================
//  How to update this file
// ============================================================================
//
//  The /changelog page is rendered straight from this array. To add a new
//  release entry, prepend (NOT append — newest goes first) a new object to
//  the CHANGELOG export below. Keep the file short, the entries shorter, and
//  the language user-facing.
//
//  ── What belongs here ──────────────────────────────────────────────────────
//
//   - New user-facing capabilities ("added")
//   - Meaningful UX or behaviour improvements ("improved")
//   - Bug fixes a real user could have noticed ("fixed")
//
//  ── What does NOT belong here ──────────────────────────────────────────────
//
//   - Internal refactors, code cleanups, dependency bumps
//   - Type-only or build-pipeline changes
//   - Anything purely cosmetic that nobody would notice
//   - Implementation detail ("rewrote the calendar in a new framework")
//   - New blog posts (they have their own /blog index)
//   - Marketing copy edits
//
//  ── Writing rules ──────────────────────────────────────────────────────────
//
//   0. Every text exists in all five languages. Plain words, no jargon
//      ("feed", "sync", "export"): write what the host sees.
//   1. ONE sentence per change, two at most. Aim for 12 words; never
//      exceed ~30.
//   2. Start with the user-facing verb-phrase, not the file or area:
//        - GOOD: "Pre-arrival form now auto-saves as you type."
//        - BAD:  "Refactored guest-form-page.tsx to debounce PUT requests."
//   3. Lead with the user benefit; mention the surface in passing if needed.
//   4. No commit SHAs, ticket IDs, file paths, function names, or jargon.
//   5. Past-tense or present-tense both fine; be consistent within a date.
//   6. Don't promote tiny things to "added" if they're really "improved".
//   7. If you ship 10 small fixes in a day, group them. Two well-chosen lines
//      beat ten bullet-pointed nits — users skim.
//
//  ── Grouping ───────────────────────────────────────────────────────────────
//
//   - One ChangelogEntry per release-day (deploy date). Multiple commits on
//     the same date roll up into the same entry.
//   - `lead` is the change that matters most that day: a short title without
//     a full stop, plus one or two sentences when the title is not enough.
//   - The other changes go to `changes`, added → improved → fixed. The page
//     shows them in the order written here.
//
//  ── Date format ────────────────────────────────────────────────────────────
//
//   - `date: "YYYY-MM-DD"` — the date the change reached production. The page
//     writes it out in the reader's language and uses it as the link address.
//
//  ── When NOT to add an entry ───────────────────────────────────────────────
//
//   - If everything you shipped today is in the "does not belong" list above.
//   - That's a fine outcome — the changelog isn't a commit log. Empty days
//     are normal; nobody is judging you for shipping refactors.
//
// ============================================================================

import type { Locale } from "@/lib/i18n/translations";

export type ChangelogKind = "added" | "improved" | "fixed";

type Translated = Record<Locale, string>;

export interface ChangelogChange {
  kind: ChangelogKind;
  text: Translated;
}

export interface ChangelogEntry {
  /** ISO date the change reached production. */
  date: string;
  /** The most important change of the day. */
  lead: { kind: ChangelogKind; title: Translated; text?: Translated };
  changes: ChangelogChange[];
}

// Newest first. The renderer never sorts — order here is order shown.
export const CHANGELOG: ChangelogEntry[] = [
  {
    date: "2027-01-03",
    lead: {
      kind: "improved",
      title: {
        en: "The guest form is short now",
        ru: "Анкета гостя стала короткой",
        de: "Das Gästeformular ist jetzt kurz",
        fr: "Le formulaire du voyageur est devenu court",
        es: "El formulario del huésped ahora es corto",
      },
      text: {
        en: "Guests give their arrival and departure times and answer your questions. It no longer asks for passport details, and answers can be corrected through the same link.",
        ru: "Гость называет время приезда и отъезда и отвечает на ваши вопросы. Паспортные данные она больше не спрашивает, а ответы можно поправить по той же ссылке.",
        de: "Gäste nennen An- und Abreisezeit und beantworten Ihre Fragen. Passdaten werden nicht mehr abgefragt, und Antworten lassen sich über denselben Link ändern.",
        fr: "Le voyageur indique ses heures d’arrivée et de départ et répond à vos questions. Le passeport n’est plus demandé, et les réponses se corrigent avec le même lien.",
        es: "El huésped indica sus horas de llegada y salida y responde a sus preguntas. Ya no pide datos del pasaporte, y las respuestas se corrigen con el mismo enlace.",
      },
    },
    changes: [
      {
        kind: "added",
        text: {
          en: "Search the blog by word or pick one of eight topics.",
          ru: "В блоге появились поиск и восемь тем.",
          de: "Der Blog hat jetzt eine Suche und acht Themen.",
          fr: "Le blog a maintenant une recherche et huit thèmes.",
          es: "El blog ahora tiene búsqueda y ocho temas.",
        },
      },
      {
        kind: "improved",
        text: {
          en: "When you connect a calendar, you see where to find its link and where to paste ours.",
          ru: "При подключении календаря видно, где взять ссылку на площадке и куда вставить нашу.",
          de: "Beim Verbinden eines Kalenders sehen Sie, wo sein Link steht und wohin unserer gehört.",
          fr: "En connectant un calendrier, vous voyez où trouver son lien et où coller le nôtre.",
          es: "Al conectar un calendario, se ve dónde está su enlace y dónde pegar el nuestro.",
        },
      },
      {
        kind: "improved",
        text: {
          en: "The home page, sign-in and blog have a new look and are easier to use on a phone.",
          ru: "Главная, вход и блог выглядят по-новому, и на телефоне ими удобнее пользоваться.",
          de: "Startseite, Anmeldung und Blog sehen neu aus und sind auf dem Handy bequemer.",
          fr: "L’accueil, la connexion et le blog ont un nouveau look et sont plus pratiques sur téléphone.",
          es: "La portada, el acceso y el blog tienen un nuevo aspecto y son más cómodos en el móvil.",
        },
      },
      {
        kind: "improved",
        text: {
          en: "Your data download now includes guest answers, cleaners, comments and feedback.",
          ru: "В файле с вашими данными теперь есть ответы гостей, уборщики, комментарии и отзывы.",
          de: "Ihr Datendownload enthält jetzt auch Gästeantworten, Reinigungskräfte, Kommentare und Feedback.",
          fr: "Le téléchargement de vos données contient aussi les réponses des voyageurs, les agents de ménage, les commentaires et les avis.",
          es: "La descarga de sus datos incluye también respuestas de huéspedes, personal de limpieza, comentarios y opiniones.",
        },
      },
      {
        kind: "fixed",
        text: {
          en: "Calendars you add before signing in with a password are no longer lost.",
          ru: "Календари, которые вы добавили до входа по паролю, больше не теряются.",
          de: "Kalender, die Sie vor der Anmeldung mit Passwort hinzufügen, gehen nicht mehr verloren.",
          fr: "Les calendriers ajoutés avant une connexion par mot de passe ne sont plus perdus.",
          es: "Los calendarios añadidos antes de entrar con contraseña ya no se pierden.",
        },
      },
    ],
  },
  {
    date: "2027-01-02",
    lead: {
      kind: "improved",
      title: {
        en: "See where dates came from",
        ru: "Видно, откуда пришли даты",
        de: "Woher die Tage stammen, ist jetzt sichtbar",
        fr: "On voit d’où viennent les dates",
        es: "Se ve de dónde vienen las fechas",
      },
      text: {
        en: "Dates from other calendars show their source and say where to check the booking and payment.",
        ru: "У дат из других календарей подписан источник и сказано, где проверить бронь и оплату.",
        de: "Bei Tagen aus anderen Kalendern stehen die Quelle und der Ort, an dem Sie Buchung und Zahlung prüfen.",
        fr: "Les dates venues d’autres calendriers indiquent leur source et où vérifier la réservation et le paiement.",
        es: "Las fechas de otros calendarios indican su origen y dónde comprobar la reserva y el pago.",
      },
    },
    changes: [
      {
        kind: "improved",
        text: {
          en: "Nights you added yourself are labelled “Direct”. Date warnings disappear after check-out or once you correct the dates.",
          ru: "Ночи, которые вы добавили сами, подписаны «Напрямую». Предупреждения о датах исчезают после выезда или когда вы поправили даты.",
          de: "Selbst eingetragene Nächte heißen „Direkt“. Warnungen zu Tagen verschwinden nach der Abreise oder sobald Sie die Tage korrigieren.",
          fr: "Les nuits que vous avez ajoutées portent la mention « Direct ». Les alertes de dates disparaissent après le départ ou une fois les dates corrigées.",
          es: "Las noches que añadió usted aparecen como «Directa». Los avisos de fechas desaparecen tras la salida o cuando corrige las fechas.",
        },
      },
      {
        kind: "improved",
        text: {
          en: "Booking details open in your language.",
          ru: "Карточка брони открывается на вашем языке.",
          de: "Die Buchungsdetails öffnen sich in Ihrer Sprache.",
          fr: "La fiche de réservation s’ouvre dans votre langue.",
          es: "La ficha de la reserva se abre en su idioma.",
        },
      },
      {
        kind: "fixed",
        text: {
          en: "Pages open even if your browser does not allow the theme to be remembered.",
          ru: "Страницы открываются, даже если браузер запрещает запоминать тему.",
          de: "Seiten öffnen sich auch dann, wenn der Browser das Design nicht speichern darf.",
          fr: "Les pages s’ouvrent même si le navigateur interdit de mémoriser le thème.",
          es: "Las páginas se abren aunque el navegador no permita recordar el tema.",
        },
      },
    ],
  },
  {
    date: "2026-11-12",
    lead: {
      kind: "fixed",
      title: {
        en: "Past bookings no longer vanish",
        ru: "Прошедшие брони не пропадают",
        de: "Vergangene Buchungen verschwinden nicht mehr",
        fr: "Les réservations passées ne disparaissent plus",
        es: "Las reservas pasadas ya no desaparecen",
      },
      text: {
        en: "On check-out day the platforms stop sending the booking. It now stays in your calendar anyway.",
        ru: "В день выезда площадки перестают передавать бронь. Теперь она всё равно остаётся в календаре.",
        de: "Am Abreisetag übermitteln die Plattformen die Buchung nicht mehr. Im Kalender bleibt sie jetzt trotzdem.",
        fr: "Le jour du départ, les plateformes cessent de transmettre la réservation. Elle reste désormais dans le calendrier.",
        es: "El día de salida las plataformas dejan de enviar la reserva. Ahora permanece en el calendario.",
      },
    },
    changes: [
      {
        kind: "fixed",
        text: {
          en: "Calendars open more reliably while an update is running.",
          ru: "Календари надёжнее открываются, пока идёт обновление.",
          de: "Kalender öffnen sich zuverlässiger, während eine Aktualisierung läuft.",
          fr: "Les calendriers s’ouvrent plus sûrement pendant une mise à jour.",
          es: "Los calendarios se abren mejor mientras se actualizan.",
        },
      },
    ],
  },
  {
    date: "2026-10-30",
    lead: {
      kind: "fixed",
      title: {
        en: "Check-out days show in the shared calendar",
        ru: "В общем календаре виден день выезда",
        de: "Abreisetage sind im Gesamtkalender sichtbar",
        fr: "Le jour du départ est visible dans le calendrier commun",
        es: "El día de salida se ve en el calendario común",
      },
    },
    changes: [],
  },
  {
    date: "2026-10-22",
    lead: {
      kind: "added",
      title: {
        en: "All properties in one calendar",
        ru: "Все объекты в одном календаре",
        de: "Alle Unterkünfte in einem Kalender",
        fr: "Tous les logements dans un seul calendrier",
        es: "Todos los alojamientos en un solo calendario",
      },
      text: {
        en: "Bookings and cleaning time for every property on one screen, a whole month at once.",
        ru: "Брони и время на уборку по всем объектам видны на одном экране, сразу за месяц.",
        de: "Buchungen und Reinigungszeiten aller Unterkünfte auf einem Bildschirm, gleich für den ganzen Monat.",
        fr: "Réservations et temps de ménage de tous les logements sur un seul écran, pour tout le mois.",
        es: "Las reservas y el tiempo de limpieza de todos los alojamientos en una pantalla, el mes entero.",
      },
    },
    changes: [
      {
        kind: "fixed",
        text: {
          en: "Warnings tell dates closed by a platform from real double bookings. Direct bookings count too.",
          ru: "Предупреждения отличают даты, закрытые площадкой, от настоящих двойных броней. Прямые брони тоже учитываются.",
          de: "Warnungen unterscheiden von der Plattform gesperrte Tage von echten Doppelbuchungen. Direktbuchungen zählen mit.",
          fr: "Les alertes distinguent les dates bloquées par une plateforme des vraies doubles réservations. Les réservations directes comptent aussi.",
          es: "Los avisos distinguen las fechas cerradas por una plataforma de las reservas dobles reales. Las reservas directas también cuentan.",
        },
      },
    ],
  },
  {
    date: "2026-06-13",
    lead: {
      kind: "fixed",
      title: {
        en: "A cancelled booking disappears by itself",
        ru: "Отменённая бронь исчезает сама",
        de: "Stornierte Buchungen verschwinden von selbst",
        fr: "Une réservation annulée disparaît d’elle-même",
        es: "La reserva cancelada desaparece sola",
      },
      text: {
        en: "When a booking is cancelled on the platform, it leaves your calendar at the next update. Even if you had already added the guest's name.",
        ru: "Бронь отменили на площадке, и при следующем обновлении она уходит из календаря. Даже если вы уже подписали её именем гостя.",
        de: "Wird eine Buchung auf der Plattform storniert, verschwindet sie bei der nächsten Aktualisierung aus dem Kalender. Auch wenn Sie schon den Namen des Gastes eingetragen hatten.",
        fr: "Annulée sur la plateforme, la réservation quitte le calendrier à la mise à jour suivante. Même si vous y aviez déjà mis le nom du voyageur.",
        es: "Si se cancela en la plataforma, la reserva sale del calendario en la siguiente actualización. Aunque ya le hubiera puesto el nombre del huésped.",
      },
    },
    changes: [],
  },
  {
    date: "2026-05-25",
    lead: {
      kind: "added",
      title: {
        en: "Message a guest in one click",
        ru: "Написать гостю в один клик",
        de: "Gästen mit einem Klick schreiben",
        fr: "Écrire au voyageur en un clic",
        es: "Escribir al huésped con un clic",
      },
      text: {
        en: "Save the guest's phone number in the booking and open a WhatsApp or Telegram chat right from there.",
        ru: "Сохраните телефон гостя в брони и открывайте чат в WhatsApp или Telegram прямо оттуда.",
        de: "Speichern Sie die Telefonnummer in der Buchung und öffnen Sie WhatsApp oder Telegram direkt von dort.",
        fr: "Enregistrez le téléphone du voyageur dans la réservation et ouvrez la discussion WhatsApp ou Telegram depuis là.",
        es: "Guarde el teléfono del huésped en la reserva y abra el chat de WhatsApp o Telegram desde allí.",
      },
    },
    changes: [
      {
        kind: "added",
        text: {
          en: "The guest form says up front who sees the answers, where they are stored and what rights the guest has.",
          ru: "В анкете гостя сразу сказано, кто видит ответы, где они хранятся и какие у гостя права.",
          de: "Im Gästeformular steht gleich, wer die Antworten sieht, wo sie gespeichert werden und welche Rechte der Gast hat.",
          fr: "Le formulaire indique d’emblée qui voit les réponses, où elles sont conservées et quels sont les droits du voyageur.",
          es: "El formulario dice desde el principio quién ve las respuestas, dónde se guardan y qué derechos tiene el huésped.",
        },
      },
      {
        kind: "improved",
        text: {
          en: "The form editor saves changes by itself, the “Save” button is no longer needed.",
          ru: "Редактор анкеты сохраняет изменения сам, кнопка «Сохранить» больше не нужна.",
          de: "Der Formulareditor speichert Änderungen selbst, die Schaltfläche „Speichern“ ist nicht mehr nötig.",
          fr: "L’éditeur du formulaire enregistre tout seul, le bouton « Enregistrer » n’est plus nécessaire.",
          es: "El editor del formulario guarda los cambios solo, ya no hace falta el botón «Guardar».",
        },
      },
      {
        kind: "improved",
        text: {
          en: "Group chat names are easier to read: the parts are separated by a dash instead of a bar.",
          ru: "Названия групповых чатов стало проще читать: части разделены дефисом, а не чертой.",
          de: "Namen von Gruppenchats sind leichter lesbar: Zwischen den Teilen steht ein Bindestrich statt eines Strichs.",
          fr: "Les noms des discussions de groupe se lisent mieux : un tiret sépare les parties au lieu d’une barre.",
          es: "Los nombres de los chats de grupo se leen mejor: las partes van separadas por un guion y no por una barra.",
        },
      },
    ],
  },
  {
    date: "2026-05-23",
    lead: {
      kind: "added",
      title: {
        en: "The guest form in five languages",
        ru: "Анкета гостя на пяти языках",
        de: "Gästeformular in fünf Sprachen",
        fr: "Le formulaire du voyageur en cinq langues",
        es: "El formulario del huésped en cinco idiomas",
      },
      text: {
        en: "Translate the questions once, and guests choose their language. Anything left untranslated stays in English.",
        ru: "Переведите вопросы один раз, и гость сам выберет язык. Что не переведено, останется на английском.",
        de: "Übersetzen Sie die Fragen einmal, und der Gast wählt seine Sprache. Was nicht übersetzt ist, bleibt auf Englisch.",
        fr: "Traduisez les questions une fois, et le voyageur choisit sa langue. Ce qui n’est pas traduit reste en anglais.",
        es: "Traduzca las preguntas una vez y el huésped elegirá su idioma. Lo que no esté traducido seguirá en inglés.",
      },
    },
    changes: [
      {
        kind: "added",
        text: {
          en: "On a phone you can switch property at the top of Cleaning and Reports.",
          ru: "На телефоне объект можно сменить вверху страниц «Уборка» и «Отчёты».",
          de: "Auf dem Smartphone wechseln Sie die Unterkunft oben auf den Seiten „Reinigung“ und „Berichte“.",
          fr: "Sur téléphone, on change de logement en haut des pages « Ménage » et « Rapports ».",
          es: "En el móvil se puede cambiar de alojamiento arriba, en «Limpieza» e «Informes».",
        },
      },
      {
        kind: "added",
        text: {
          en: "The form editor offers ready-made questions that hosts ask most often.",
          ru: "В редакторе анкеты есть готовые вопросы, которые хозяева задают чаще всего.",
          de: "Der Formulareditor bietet fertige Fragen, die Gastgeber am häufigsten stellen.",
          fr: "L’éditeur du formulaire propose les questions que les hôtes posent le plus souvent.",
          es: "El editor del formulario ofrece las preguntas que más hacen los anfitriones.",
        },
      },
      {
        kind: "added",
        text: {
          en: "Signed in with Google? You can now set a password. You need it, for example, to delete the account.",
          ru: "Вошли через Google? Теперь можно задать пароль. Он нужен, например, чтобы удалить аккаунт.",
          de: "Mit Google angemeldet? Jetzt können Sie ein Passwort festlegen. Sie brauchen es zum Beispiel, um das Konto zu löschen.",
          fr: "Connecté avec Google ? Vous pouvez désormais définir un mot de passe. Il sert par exemple à supprimer le compte.",
          es: "¿Entró con Google? Ahora puede establecer una contraseña. Hace falta, por ejemplo, para eliminar la cuenta.",
        },
      },
      {
        kind: "added",
        text: {
          en: "A link for advertising and partnerships has appeared at the bottom of the site.",
          ru: "Внизу сайта появилась ссылка для рекламы и сотрудничества.",
          de: "Unten auf der Seite gibt es jetzt einen Link für Werbung und Zusammenarbeit.",
          fr: "Un lien pour la publicité et les partenariats est apparu en bas du site.",
          es: "Al pie del sitio hay un enlace para publicidad y colaboración.",
        },
      },
      {
        kind: "fixed",
        text: {
          en: "iPhone no longer zooms the page when you tap a field.",
          ru: "iPhone больше не увеличивает страницу, когда вы нажимаете на поле.",
          de: "Das iPhone vergrößert die Seite nicht mehr, wenn Sie auf ein Feld tippen.",
          fr: "L’iPhone n’agrandit plus la page quand vous touchez un champ.",
          es: "El iPhone ya no amplía la página al tocar un campo.",
        },
      },
      {
        kind: "fixed",
        text: {
          en: "Form fields and long blog titles no longer run off the phone screen.",
          ru: "Поля анкеты и длинные заголовки блога не вылезают за край экрана телефона.",
          de: "Formularfelder und lange Blogtitel ragen auf dem Smartphone nicht mehr über den Rand.",
          fr: "Les champs du formulaire et les longs titres du blog ne débordent plus de l’écran du téléphone.",
          es: "Los campos del formulario y los títulos largos del blog ya no se salen de la pantalla del móvil.",
        },
      },
      {
        kind: "fixed",
        text: {
          en: "The button that copies the form link works on a phone.",
          ru: "Кнопка, которая копирует ссылку на анкету, работает на телефоне.",
          de: "Die Schaltfläche zum Kopieren des Formularlinks funktioniert auf dem Smartphone.",
          fr: "Le bouton qui copie le lien du formulaire fonctionne sur téléphone.",
          es: "El botón que copia el enlace del formulario funciona en el móvil.",
        },
      },
    ],
  },
  {
    date: "2026-05-22",
    lead: {
      kind: "added",
      title: {
        en: "The form editor has its own page",
        ru: "У редактора анкеты своя страница",
        de: "Der Formulareditor hat eine eigene Seite",
        fr: "L’éditeur du formulaire a sa propre page",
        es: "El editor del formulario tiene su propia página",
      },
      text: {
        en: "You write the questions and see at once how they will look to the guest.",
        ru: "Составляете вопросы и сразу видите, как их увидит гость.",
        de: "Sie stellen Fragen zusammen und sehen sofort, wie der Gast sie sieht.",
        fr: "Vous composez les questions et voyez aussitôt ce que verra le voyageur.",
        es: "Prepara las preguntas y ve enseguida cómo las verá el huésped.",
      },
    },
    changes: [
      {
        kind: "added",
        text: {
          en: "Sign-up and password reset with a code from an email.",
          ru: "Регистрация и сброс пароля с кодом из письма.",
          de: "Registrierung und neues Passwort mit einem Code aus der E-Mail.",
          fr: "Inscription et nouveau mot de passe avec un code reçu par e-mail.",
          es: "Registro y cambio de contraseña con un código del correo.",
        },
      },
      {
        kind: "added",
        text: {
          en: "You can rename a property right in the dashboard.",
          ru: "Объект можно переименовать прямо в панели.",
          de: "Unterkünfte lassen sich direkt im Dashboard umbenennen.",
          fr: "Un logement se renomme directement dans votre espace.",
          es: "Puede cambiar el nombre del alojamiento en el panel.",
        },
      },
      {
        kind: "added",
        text: {
          en: "You can edit the group chat name in the booking and copy it with one button.",
          ru: "Название группового чата можно поправить в брони и скопировать одной кнопкой.",
          de: "Den Namen des Gruppenchats können Sie in der Buchung ändern und mit einer Schaltfläche kopieren.",
          fr: "Le nom de la discussion de groupe se modifie dans la réservation et se copie d’un bouton.",
          es: "El nombre del chat de grupo se edita en la reserva y se copia con un botón.",
        },
      },
      {
        kind: "added",
        text: {
          en: "status.renttools.io shows whether the site is working and when it had outages.",
          ru: "На status.renttools.io видно, работает ли сайт и когда были сбои.",
          de: "Auf status.renttools.io sehen Sie, ob die Seite läuft und wann es Störungen gab.",
          fr: "status.renttools.io indique si le site fonctionne et quand il y a eu des pannes.",
          es: "En status.renttools.io se ve si el sitio funciona y cuándo hubo fallos.",
        },
      },
      {
        kind: "improved",
        text: {
          en: "The dashboard, bookings and calendar settings use the full width of the screen.",
          ru: "Панель, брони и настройки календарей занимают всю ширину экрана.",
          de: "Dashboard, Buchungen und Kalendereinstellungen nutzen die ganze Breite des Bildschirms.",
          fr: "L’espace, les réservations et les réglages des calendriers occupent toute la largeur de l’écran.",
          es: "El panel, las reservas y los ajustes de calendarios ocupan todo el ancho de la pantalla.",
        },
      },
      {
        kind: "improved",
        text: {
          en: "The feedback form is available in five languages.",
          ru: "Форму отзыва перевели на пять языков.",
          de: "Das Feedback-Formular gibt es in fünf Sprachen.",
          fr: "Le formulaire d’avis est traduit en cinq langues.",
          es: "El formulario de comentarios está en cinco idiomas.",
        },
      },
      {
        kind: "improved",
        text: {
          en: "A password can have 8 characters instead of 12. The language of the sign-in page changes at once.",
          ru: "Пароль может быть от 8 символов, раньше был от 12. Язык на странице входа меняется сразу.",
          de: "Ein Passwort braucht nur noch 8 statt 12 Zeichen. Die Sprache der Anmeldeseite wechselt sofort.",
          fr: "Un mot de passe de 8 caractères suffit, contre 12 auparavant. La langue de la page de connexion change aussitôt.",
          es: "La contraseña puede tener 8 caracteres, antes eran 12. El idioma de la página de acceso cambia al momento.",
        },
      },
      {
        kind: "fixed",
        text: {
          en: "The “Update now” button asks for confirmation, so you don't press it by accident.",
          ru: "Кнопка «Обновить сейчас» просит подтверждения, чтобы не нажать её случайно.",
          de: "Die Schaltfläche „Jetzt aktualisieren“ fragt nach, damit Sie sie nicht versehentlich auslösen.",
          fr: "Le bouton « Mettre à jour » demande confirmation, pour éviter un clic accidentel.",
          es: "El botón «Actualizar ahora» pide confirmación para no pulsarlo por error.",
        },
      },
      {
        kind: "fixed",
        text: {
          en: "Bookings from other calendars are no longer drawn with stripes.",
          ru: "Брони из других календарей больше не рисуются полосатыми.",
          de: "Buchungen aus anderen Kalendern werden nicht mehr gestreift dargestellt.",
          fr: "Les réservations venues d’autres calendriers ne sont plus affichées en rayures.",
          es: "Las reservas de otros calendarios ya no se dibujan a rayas.",
        },
      },
    ],
  },
];
