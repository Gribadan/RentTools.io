import type { ReplyIssue } from "@/lib/guest-form";
import type { Locale } from "./translations";

type Lines = { title: string; text: string; hint: string };

export interface GuestReplyCopy {
  title: string;
  header: { home: string; language: string; dark: string; light: string };
  hello: (name: string) => string;
  helloShort: (name: string) => string;
  nights: Record<string, string>;
  arrival: { question: string; note: (date: string, time: string) => string; window: string };
  departure: { question: string; note: (date: string, time: string) => string; window: string };
  otherTime: string;
  unknown: string;
  unknownRecap: string;
  ask: string;
  asked: string;
  untitled: string;
  optional: string;
  many: string;
  yes: string;
  no: string;
  datePlaceholder: string;
  timePlaceholder: string;
  listPlaceholder: string;
  listEmpty: string;
  more: (count: number) => string;
  less: string;
  progress: string;
  ready: string;
  issues: Record<ReplyIssue, string>;
  alerts: { fix: string; check: string; fail: string; limit: string };
  saving: string;
  saved: string;
  lost: string;
  send: string;
  sendChanges: string;
  sending: string;
  edit: string;
  privacy: string;
  policy: string;
  powered: string;
  done: (date: string) => Lines;
  already: (date: string) => Lines;
  dead: Lines;
  off: Lines;
  broken: Lines;
}

const named = (name: string, text: string) => (name ? `${name}, ${text}` : text[0].toUpperCase() + text.slice(1));

const ru: GuestReplyCopy = {
  title: "Когда вас ждать?",
  header: { home: "RentTools, главная", language: "Язык", dark: "Включить тёмную тему", light: "Включить светлую тему" },
  hello: (name) => named(name, "ответьте, пожалуйста, до приезда."),
  helloShort: (name) => named(name, "ответьте до приезда, это займёт минуту."),
  nights: { one: "ночь", few: "ночи", many: "ночей", other: "ночи" },
  arrival: { question: "Во сколько приедете?", note: (date, time) => `${date}, заезд с ${time}`, window: "Приезд" },
  departure: { question: "Во сколько уедете?", note: (date, time) => `${date}, выезд до ${time}`, window: "Отъезд" },
  otherTime: "Другое время",
  unknown: "Пока не знаю",
  unknownRecap: "пока не знаете",
  ask: "Вопросы хозяина",
  asked: "Вопросы",
  untitled: "Вопрос",
  optional: "необязательно",
  many: "можно несколько",
  yes: "Да",
  no: "Нет",
  datePlaceholder: "ДД.ММ.ГГГГ",
  timePlaceholder: "ЧЧ:ММ",
  listPlaceholder: "Выберите или начните писать",
  listEmpty: "Такого варианта нет",
  more: (count) => `Показать ещё ${count}`,
  less: "Свернуть",
  progress: "Ответите, и в окне загорится свет.",
  ready: "Все окна светятся. Можно отправлять.",
  issues: {
    time: "Выберите время или «Пока не знаю»",
    clock: "Время от 00:00 до 23:59",
    pick: "Выберите вариант",
    many: "Выберите хотя бы один вариант",
    text: "Напишите ответ",
    list: "Выберите вариант из списка",
    email: "Проверьте адрес. Пример: anna@example.com",
    phone: "Впишите номер с кодом страны. Пример: +49\u00a030\u00a01234567",
    number: "Впишите число",
    date: "Такой даты нет. Пример: 08.01.2027",
  },
  alerts: {
    fix: "Остались вопросы без ответа, они отмечены красным.",
    check: "Проверьте ответы, отмеченные красным.",
    fail: "Не отправилось. Проверьте интернет и нажмите ещё раз. Ответы на месте.",
    limit: "Слишком много попыток подряд. Попробуйте через 15 минут, ответы на месте.",
  },
  saving: "Сохраняем",
  saved: "Сохранено",
  lost: "Не сохранилось. Проверьте интернет.",
  send: "Отправить хозяину",
  sendChanges: "Отправить изменения",
  sending: "Отправляем",
  edit: "Поправить ответы",
  privacy: "Ответы видят только хозяин и его менеджер.",
  policy: "Политика конфиденциальности",
  powered: "Анкета работает на RentTools",
  done: (date) => ({ title: `Спасибо! Ждём\u00a0вас *${date}.*`, text: "Ответы у хозяина.", hint: "Планы поменялись? Откройте эту же ссылку и поправьте." }),
  already: (date) => ({ title: "Ваши ответы *у хозяина.*", text: `Вы отправили их ${date}.`, hint: "Планы поменялись? Поправьте, хозяин увидит изменения." }),
  dead: { title: "Ссылка больше *не работает.*", text: "Напишите хозяину и попросите новую.", hint: "" },
  off: { title: "Анкета пока *не открывается.*", text: "Ничего не потерялось. Попробуйте открыть ссылку чуть позже.", hint: "Не помогло? Напишите хозяину." },
  broken: { title: "Ответы сейчас *не открываются.*", text: "Они не потерялись, но показать их не получается. Напишите хозяину.", hint: "" },
};

const en: GuestReplyCopy = {
  title: "When should we expect you?",
  header: { home: "RentTools, home page", language: "Language", dark: "Switch to dark theme", light: "Switch to light theme" },
  hello: (name) => named(name, "please answer before you arrive."),
  helloShort: (name) => named(name, "please answer before you arrive. It takes a minute."),
  nights: { one: "night", other: "nights" },
  arrival: { question: "What time will you arrive?", note: (date, time) => `${date}, check-in from ${time}`, window: "Arrival" },
  departure: { question: "What time will you leave?", note: (date, time) => `${date}, check-out by ${time}`, window: "Departure" },
  otherTime: "Another time",
  unknown: "Not sure yet",
  unknownRecap: "not sure yet",
  ask: "Questions from the host",
  asked: "Questions",
  untitled: "Question",
  optional: "optional",
  many: "choose any",
  yes: "Yes",
  no: "No",
  datePlaceholder: "DD.MM.YYYY",
  timePlaceholder: "HH:MM",
  listPlaceholder: "Choose or start typing",
  listEmpty: "No such option",
  more: (count) => `Show ${count} more`,
  less: "Show less",
  progress: "Answer, and a light comes on in the window.",
  ready: "Every window is lit. Ready to send.",
  issues: {
    time: "Choose a time or “Not sure yet”",
    clock: "A time from 00:00 to 23:59",
    pick: "Choose one",
    many: "Choose at least one",
    text: "Write an answer",
    list: "Choose an option from the list",
    email: "Check the address. Example: anna@example.com",
    phone: "Enter the number with the country code. Example: +49\u00a030\u00a01234567",
    number: "Enter a number",
    date: "No such date. Example: 08.01.2027",
  },
  alerts: {
    fix: "Some questions still need an answer. They are marked in red.",
    check: "Check the answers marked in red.",
    fail: "Not sent. Check your connection and try again. Your answers are safe.",
    limit: "Too many attempts in a row. Try again in 15 minutes, your answers are safe.",
  },
  saving: "Saving",
  saved: "Saved",
  lost: "Not saved. Check your connection.",
  send: "Send to the host",
  sendChanges: "Send the changes",
  sending: "Sending",
  edit: "Change my answers",
  privacy: "Only the host and their manager can see your answers.",
  policy: "Privacy policy",
  powered: "Powered by RentTools",
  done: (date) => ({ title: `Thank you! See you on *${date}.*`, text: "The host has your answers.", hint: "Plans changed? Open the same link and update them." }),
  already: (date) => ({ title: "The host has *your answers.*", text: `You sent them on ${date}.`, hint: "Plans changed? Update them and the host will see it." }),
  dead: { title: "This link *no longer works.*", text: "Write to the host and ask for a new one.", hint: "" },
  off: { title: "The form is *not available.*", text: "Nothing is lost. Try the link again a little later.", hint: "Still not working? Write to the host." },
  broken: { title: "Your answers *cannot be opened.*", text: "They are not lost, but we cannot show them right now. Please write to the host.", hint: "" },
};

const de: GuestReplyCopy = {
  title: "Wann dürfen wir Sie erwarten?",
  header: { home: "RentTools, Startseite", language: "Sprache", dark: "Dunkles Design einschalten", light: "Helles Design einschalten" },
  hello: (name) => named(name, "bitte antworten Sie vor der Anreise."),
  helloShort: (name) => named(name, "bitte antworten Sie vor der Anreise. Es dauert nur eine Minute."),
  nights: { one: "Nacht", other: "Nächte" },
  arrival: { question: "Um wie viel Uhr kommen Sie an?", note: (date, time) => `${date}, Check-in ab ${time}`, window: "Anreise" },
  departure: { question: "Um wie viel Uhr reisen Sie ab?", note: (date, time) => `${date}, Check-out bis ${time}`, window: "Abreise" },
  otherTime: "Andere Uhrzeit",
  unknown: "Weiß ich noch nicht",
  unknownRecap: "noch offen",
  ask: "Fragen vom Gastgeber",
  asked: "Fragen",
  untitled: "Frage",
  optional: "freiwillig",
  many: "mehrere möglich",
  yes: "Ja",
  no: "Nein",
  datePlaceholder: "TT.MM.JJJJ",
  timePlaceholder: "HH:MM",
  listPlaceholder: "Auswählen oder tippen",
  listEmpty: "Diese Option gibt es nicht",
  more: (count) => `${count} weitere zeigen`,
  less: "Weniger zeigen",
  progress: "Antworten Sie, und im Fenster geht das Licht an.",
  ready: "Alle Fenster leuchten. Sie können absenden.",
  issues: {
    time: "Wählen Sie eine Uhrzeit oder „Weiß ich noch nicht“",
    clock: "Eine Uhrzeit von 00:00 bis 23:59",
    pick: "Wählen Sie eine Option",
    many: "Wählen Sie mindestens eine Option",
    text: "Schreiben Sie eine Antwort",
    list: "Wählen Sie eine Option aus der Liste",
    email: "Prüfen Sie die Adresse. Beispiel: anna@example.com",
    phone: "Geben Sie die Nummer mit Ländervorwahl ein. Beispiel: +49\u00a030\u00a01234567",
    number: "Geben Sie eine Zahl ein",
    date: "Dieses Datum gibt es nicht. Beispiel: 08.01.2027",
  },
  alerts: {
    fix: "Einige Fragen sind noch offen. Sie sind rot markiert.",
    check: "Prüfen Sie die rot markierten Antworten.",
    fail: "Nicht gesendet. Prüfen Sie die Verbindung und versuchen Sie es noch einmal. Ihre Antworten sind noch da.",
    limit: "Zu viele Versuche hintereinander. Versuchen Sie es in 15 Minuten noch einmal, Ihre Antworten sind noch da.",
  },
  saving: "Wird gespeichert",
  saved: "Gespeichert",
  lost: "Nicht gespeichert. Prüfen Sie die Verbindung.",
  send: "An den Gastgeber senden",
  sendChanges: "Änderungen senden",
  sending: "Wird gesendet",
  edit: "Antworten ändern",
  privacy: "Ihre Antworten sehen nur der Gastgeber und seine Verwaltung.",
  policy: "Datenschutzerklärung",
  powered: "Dieses Formular läuft mit RentTools",
  done: (date) => ({ title: `Danke! Bis zum *${date}*`, text: "Der Gastgeber hat Ihre Antworten.", hint: "Pläne geändert? Öffnen Sie denselben Link und passen Sie die Antworten an." }),
  already: (date) => ({ title: "Der Gastgeber hat *Ihre Antworten.*", text: `Sie haben sie am ${date} gesendet.`, hint: "Pläne geändert? Passen Sie die Antworten an, der Gastgeber sieht es." }),
  dead: { title: "Dieser Link *gilt nicht mehr.*", text: "Schreiben Sie dem Gastgeber und bitten Sie um einen neuen.", hint: "" },
  off: { title: "Das Formular ist *nicht erreichbar.*", text: "Es ist nichts verloren. Öffnen Sie den Link etwas später noch einmal.", hint: "Klappt es nicht? Schreiben Sie dem Gastgeber." },
  broken: { title: "Ihre Antworten *öffnen sich nicht.*", text: "Sie sind nicht verloren, lassen sich aber gerade nicht anzeigen. Schreiben Sie dem Gastgeber.", hint: "" },
};

const fr: GuestReplyCopy = {
  title: "Quand arrivez-vous ?",
  header: { home: "RentTools, accueil", language: "Langue", dark: "Activer le thème sombre", light: "Activer le thème clair" },
  hello: (name) => named(name, "merci de répondre avant votre arrivée."),
  helloShort: (name) => named(name, "merci de répondre avant votre arrivée. Cela prend une minute."),
  nights: { one: "nuit", many: "nuits", other: "nuits" },
  arrival: { question: "À quelle heure arrivez-vous ?", note: (date, time) => `${date}, arrivée à partir de ${time}`, window: "Arrivée" },
  departure: { question: "À quelle heure partez-vous ?", note: (date, time) => `${date}, départ avant ${time}`, window: "Départ" },
  otherTime: "Autre heure",
  unknown: "Je ne sais pas encore",
  unknownRecap: "pas encore connu",
  ask: "Les questions de l’hôte",
  asked: "Questions",
  untitled: "Question",
  optional: "facultatif",
  many: "plusieurs choix possibles",
  yes: "Oui",
  no: "Non",
  datePlaceholder: "JJ.MM.AAAA",
  timePlaceholder: "HH:MM",
  listPlaceholder: "Choisissez ou commencez à écrire",
  listEmpty: "Ce choix n’existe pas",
  more: (count) => `Afficher ${count} de plus`,
  less: "Réduire",
  progress: "Répondez, et une fenêtre s’allume.",
  ready: "Toutes les fenêtres sont allumées. Vous pouvez envoyer.",
  issues: {
    time: "Choisissez une heure ou « Je ne sais pas encore »",
    clock: "Une heure entre 00:00 et 23:59",
    pick: "Choisissez une réponse",
    many: "Choisissez au moins une réponse",
    text: "Écrivez une réponse",
    list: "Choisissez une réponse dans la liste",
    email: "Vérifiez l’adresse. Exemple : anna@example.com",
    phone: "Indiquez le numéro avec l’indicatif du pays. Exemple : +49\u00a030\u00a01234567",
    number: "Indiquez un nombre",
    date: "Cette date n’existe pas. Exemple : 08.01.2027",
  },
  alerts: {
    fix: "Il reste des questions sans réponse, elles sont marquées en rouge.",
    check: "Vérifiez les réponses marquées en rouge.",
    fail: "L’envoi a échoué. Vérifiez votre connexion et réessayez. Vos réponses sont toujours là.",
    limit: "Trop d’essais à la suite. Réessayez dans 15 minutes, vos réponses sont toujours là.",
  },
  saving: "Enregistrement",
  saved: "Enregistré",
  lost: "Non enregistré. Vérifiez votre connexion.",
  send: "Envoyer à l’hôte",
  sendChanges: "Envoyer les changements",
  sending: "Envoi en cours",
  edit: "Modifier mes réponses",
  privacy: "Seuls l’hôte et son gestionnaire voient vos réponses.",
  policy: "Politique de confidentialité",
  powered: "Ce formulaire fonctionne avec RentTools",
  done: (date) => ({ title: `Merci ! Rendez-vous le *${date}.*`, text: "L’hôte a reçu vos réponses.", hint: "Vos plans ont changé ? Ouvrez ce même lien et corrigez vos réponses." }),
  already: (date) => ({ title: "L’hôte a *vos réponses.*", text: `Vous les avez envoyées le ${date}.`, hint: "Vos plans ont changé ? Corrigez vos réponses, l’hôte le verra." }),
  dead: { title: "Ce lien *ne marche plus.*", text: "Écrivez à l’hôte pour en demander un nouveau.", hint: "" },
  off: { title: "Le formulaire *ne s’ouvre pas.*", text: "Rien n’est perdu. Rouvrez le lien un peu plus tard.", hint: "Toujours rien ? Écrivez à l’hôte." },
  broken: { title: "Vos réponses *ne s’ouvrent pas.*", text: "Elles ne sont pas perdues, mais impossible de les afficher pour le moment. Écrivez à l’hôte.", hint: "" },
};

const es: GuestReplyCopy = {
  title: "¿Cuándo le esperamos?",
  header: { home: "RentTools, inicio", language: "Idioma", dark: "Activar el tema oscuro", light: "Activar el tema claro" },
  hello: (name) => named(name, "responda antes de llegar, por favor."),
  helloShort: (name) => named(name, "responda antes de llegar, es solo un minuto."),
  nights: { one: "noche", many: "noches", other: "noches" },
  arrival: { question: "¿A qué hora llegará?", note: (date, time) => `${date}, entrada desde las ${time}`, window: "Llegada" },
  departure: { question: "¿A qué hora se irá?", note: (date, time) => `${date}, salida hasta las ${time}`, window: "Salida" },
  otherTime: "Otra hora",
  unknown: "Aún no lo sé",
  unknownRecap: "aún no lo sabe",
  ask: "Preguntas del anfitrión",
  asked: "Preguntas",
  untitled: "Pregunta",
  optional: "opcional",
  many: "puede elegir varias",
  yes: "Sí",
  no: "No",
  datePlaceholder: "DD.MM.AAAA",
  timePlaceholder: "HH:MM",
  listPlaceholder: "Elija o empiece a escribir",
  listEmpty: "No existe esa opción",
  more: (count) => `Mostrar ${count} más`,
  less: "Mostrar menos",
  progress: "Responda y se encenderá la luz en la ventana.",
  ready: "Todas las ventanas están encendidas. Ya puede enviar.",
  issues: {
    time: "Elija una hora o «Aún no lo sé»",
    clock: "Una hora de 00:00 a 23:59",
    pick: "Elija una opción",
    many: "Elija al menos una opción",
    text: "Escriba una respuesta",
    list: "Elija una opción de la lista",
    email: "Revise la dirección. Ejemplo: anna@example.com",
    phone: "Escriba el número con el prefijo del país. Ejemplo: +49\u00a030\u00a01234567",
    number: "Escriba un número",
    date: "Esa fecha no existe. Ejemplo: 08.01.2027",
  },
  alerts: {
    fix: "Quedan preguntas sin respuesta, están marcadas en rojo.",
    check: "Revise las respuestas marcadas en rojo.",
    fail: "No se ha enviado. Revise su conexión e inténtelo de nuevo. Sus respuestas siguen aquí.",
    limit: "Demasiados intentos seguidos. Inténtelo dentro de 15 minutos, sus respuestas siguen aquí.",
  },
  saving: "Guardando",
  saved: "Guardado",
  lost: "No se ha guardado. Revise su conexión.",
  send: "Enviar al anfitrión",
  sendChanges: "Enviar los cambios",
  sending: "Enviando",
  edit: "Cambiar mis respuestas",
  privacy: "Solo el anfitrión y su gestor ven sus respuestas.",
  policy: "Política de privacidad",
  powered: "Este formulario funciona con RentTools",
  done: (date) => ({ title: `¡Gracias! Le esperamos el *${date}.*`, text: "El anfitrión ya tiene sus respuestas.", hint: "¿Cambian los planes? Abra este mismo enlace y corrija las respuestas." }),
  already: (date) => ({ title: "El anfitrión tiene *sus respuestas.*", text: `Las envió el ${date}.`, hint: "¿Cambian los planes? Corrija las respuestas y el anfitrión lo verá." }),
  dead: { title: "Este enlace *ya no funciona.*", text: "Escriba al anfitrión y pídale uno nuevo.", hint: "" },
  off: { title: "El formulario *no se abre.*", text: "No se ha perdido nada. Pruebe el enlace un poco más tarde.", hint: "¿Sigue sin abrirse? Escriba al anfitrión." },
  broken: { title: "Sus respuestas *no se abren.*", text: "No se han perdido, pero ahora no se pueden mostrar. Escriba al anfitrión.", hint: "" },
};

export const GUEST_REPLY_COPY: Record<Locale, GuestReplyCopy> = { en, ru, de, fr, es };
