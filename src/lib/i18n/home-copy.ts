import type { Locale } from "./translations";

type Pair = [title: string, body: string];
type Colour = "a" | "b" | "v" | "w";

/** "*word*" carries the hand-drawn line, "**word**" is bold, "\n" breaks the line on a wide screen. */
export interface HomeCopy {
  hero: {
    eyebrow: string; title: string; lead: string; leadShort: string; start: string; note: string; noteShort: string;
    live: string; taken: string; booked: string; and: string; closed: string; show: string; more: string; clear: string;
  };
  works: { before: string; after: string };
  how: { eyebrow: string; title: string; titleShort: string; steps: [Pair, Pair, Pair]; short: [Pair, Pair, Pair]; link: string };
  features: {
    eyebrow: string; title: [string, string]; label: string; broom: string;
    properties: Pair; cleaning: Pair; templates: Pair; search: Pair; access: Pair;
  };
  template: { message: [hello: string, wait: string, end: string]; wifi: string; guests: [name: string, day: string, wifi: string][] };
  search: { label: string; placeholder: string; none: string; query: string; people: [name: string, place: string, colour: Colour][] };
  roles: { label: string; owner: string; manager: string; cleaner: string };
  trust: {
    days: string; cookies: [label: string, kind: "a" | "b" | "v" | "x"][];
    code: { title: string; legend: string; body: string; link: string };
    data: { title: string; body: string; link: string };
  };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  end: { title: string; accent: string; lead: string; more: string; source: string };
}

export const HOME_COPY: Record<Locale, HomeCopy> = {
  en: {
    hero: {
      eyebrow: "Open source · Free forever",
      title: "Stop juggling\n*calendars*.",
      lead: "We sync calendars between **Airbnb, Booking.com, Vrbo** and anything that exports iCal. Every platform sees the others' bookings, and **double bookings disappear**.",
      leadShort: "We connect **Airbnb, Booking.com, Vrbo** and anything that exports iCal. **Double bookings disappear.**",
      start: "Start — free forever",
      note: "No card. Try it first, sign up later.",
      noteShort: "No card and no sign-up to start.",
      live: "This schedule is live: click a free night.",
      taken: "These nights are already taken by a {own} booking.",
      booked: "Booked on {own}. {rest} closed these nights.",
      and: " and ",
      closed: "closed",
      show: "Show me", more: "Another booking", clear: "Clear",
    },
    works: { before: "Works with", after: "and any platform with iCal" },
    how: {
      eyebrow: "How it works",
      title: "Three steps. Most hosts need seven minutes.",
      titleShort: "Three steps, seven minutes.",
      steps: [
        ["Copy the iCal links", "Every platform has its own calendar and knows nothing about the others. Paste their links into the form."],
        ["We bring them together", "Bookings from other platforms, nights you block yourself and cleaning days go into one shared feed. We update it every 10 minutes."],
        ["Give our link back", "The platforms pick it up within a few hours and close the nights sold elsewhere."],
      ],
      short: [
        ["Paste the iCal links", "from your platforms"],
        ["We bring them into one calendar", "and update it every 10 minutes"],
        ["Give our link back to the platforms", "and nights sold elsewhere close by themselves"],
      ],
      link: "Try it without signing up",
    },
    features: {
      eyebrow: "Built for the pain, not for the pitch",
      title: ["Everything a host needs.", "Nothing extra."],
      label: "Features",
      broom: "cleaning",
      properties: ["Many properties, one dashboard", "As many properties as you like on one canvas. You see who is arriving, what is empty and what overlaps."],
      cleaning: ["Cleaning fits between guests", "Buffer days that the platforms themselves cannot do."],
      templates: ["Message templates", "The guest's name, the arrival date and the Wi‑Fi password fill themselves in."],
      search: ["Quick guest search", "Any guest across all your properties at once."],
      access: ["Everyone sees only their part", "A manager sees their own properties, a cleaner sees only the cleanings."],
    },
    template: {
      message: ["Hello,", "We look forward to seeing you on", "."],
      wifi: "Wi-Fi:",
      guests: [["Emma!", "January 16", "sea-breeze"], ["Noah!", "March 3", "apple-garden"], ["Alice!", "April 28", "warm-house"]],
    },
    search: {
      label: "Try the guest search", placeholder: "Guest name", none: "No one found", query: "Irene",
      people: [["Irene W.", "House with a garden", "b"], ["Irene S.", "Studio by the sea", "a"], ["Noah A.", "Studio by the sea", "v"], ["Alice K.", "Rooftop loft", "w"], ["Emma M.", "House with a garden", "a"], ["Mark L.", "Rooftop loft", "b"]],
    },
    roles: { label: "Whose view to show", owner: "Owner", manager: "Manager", cleaner: "Cleaner" },
    trust: {
      days: "Days when the code changed over half a year",
      cookies: [["sign-in", "a"], ["analytics", "x"], ["theme", "b"], ["trackers", "x"], ["language", "v"], ["ads", "x"]],
      code: { title: "Open source", legend: "Every coloured square is a day when the code changed.", body: "MIT licence: read it, open issues, run it on your own server.", link: "View on GitHub" },
      data: { title: "GDPR compliant", body: "Essential cookies only: sign-in, theme and language. No analytics, no third-party trackers. Delete your account and the data goes with it.", link: "Privacy policy" },
    },
    faq: {
      eyebrow: "What hosts ask first",
      title: "The main questions from hosts.",
      items: [
        { q: "Does this really protect me from double bookings?", a: "It cuts the risk sharply: not to zero, but close. We fetch each platform's iCal every 10 minutes and pass it on to the others. The platforms reread other feeds on their side every 2\u2060–\u206012 hours. A real-time API would be faster, but it is only open to certified property management systems, and those charge $100\u2060–\u2060300 a month." },
        { q: "Is it really free?", a: "Yes. Use our version for free, with a reasonable limit on requests per account. The source is under the MIT licence: clone it, run it on a $4 server and owe nothing to anyone." },
        { q: "Do I have to run it on my own server?", a: "No. Sign up and use our version. If you want full control over your data, export everything and run it on your own server." },
        { q: "Where does guest data live?", a: "In one database file on our server. If you upload a passport photo, Google Gemini reads it once to fill in the fields. The other services we use are listed in the privacy policy. Delete your account and the data is gone." },
      ],
    },
    end: { title: "Made by a host.", accent: "For hosts.", lead: "No paid plans. No upsells. No tracking.", more: "We pay for the hosting ourselves, so you can look after guests instead of browser tabs.", source: "See the source" },
  },
  ru: {
    hero: {
      eyebrow: "Открытый код · Бесплатно навсегда",
      title: "Хватит метаться между\n*календарями*.",
      lead: "Синхронизируем календари между **Airbnb, Booking.com, Vrbo** и всем, что отдаёт iCal. Каждая платформа видит чужие брони — **двойные бронирования исчезают**.",
      leadShort: "Связываем **Airbnb, Booking.com, Vrbo** и всё, что отдаёт iCal. **Двойные бронирования исчезают.**",
      start: "Начать — бесплатно навсегда",
      note: "Без карты. Сначала пробуете — потом регистрируетесь.",
      noteShort: "Без карты и без регистрации на старте.",
      live: "Расписание живое: нажмите на свободную ночь.",
      taken: "Эти ночи уже закрыты: бронь с {own}.",
      booked: "Бронь с {own}. На {rest} эти ночи закрылись.",
      and: " и ",
      closed: "закрыто",
      show: "Показать", more: "Ещё бронь", clear: "Очистить",
    },
    works: { before: "Работает с", after: "и с любой платформой с iCal" },
    how: {
      eyebrow: "Как это работает",
      title: "Три шага. У большинства уходит семь минут.",
      titleShort: "Три шага, семь минут.",
      steps: [
        ["Скопируйте iCal-ссылки", "У каждой платформы свой календарь, и друг про друга они не знают. Вставьте их ссылки в форму."],
        ["Мы соберём их в один", "Чужие брони, ваши ручные блокировки и дни на уборку сходятся в общий фид. Обновляем каждые 10 минут."],
        ["Верните нашу ссылку обратно", "Платформы подтянут её за несколько часов и закроют у себя ночи, проданные в другом месте."],
      ],
      short: [
        ["Вставьте iCal-ссылки", "своих площадок"],
        ["Мы соберём их в один календарь", "и обновляем каждые 10 минут"],
        ["Верните нашу ссылку площадкам", "чужие ночи закроются сами"],
      ],
      link: "Попробовать без регистрации",
    },
    features: {
      eyebrow: "Сделано под боль, а не под презентацию",
      title: ["Всё, что нужно хосту.", "Ничего лишнего."],
      label: "Возможности",
      broom: "уборка",
      properties: ["Несколько объектов — одна панель", "Сколько угодно объектов на одном полотне. Видно, кто заезжает, где пусто и что с чем пересекается."],
      cleaning: ["Уборка встаёт между гостями", "Буферные дни, которых сами платформы не умеют."],
      templates: ["Шаблоны сообщений", "Имя гостя, дата заезда и пароль от Wi‑Fi подставятся сами."],
      search: ["Быстрый поиск гостей", "Любой гость по всем объектам сразу."],
      access: ["Каждый видит только своё", "Менеджер видит свои объекты, уборщик — только уборки."],
    },
    template: {
      message: ["Здравствуйте,", "Ждём вас", ""],
      wifi: "Wi-Fi:",
      guests: [["Ева!", "16 января", "morskoy-veter"], ["Тимур!", "3 марта", "yablonevy-sad"], ["Алиса!", "28 апреля", "teply-dom"]],
    },
    search: {
      label: "Попробуйте поиск гостя", placeholder: "Имя гостя", none: "Никого не нашли", query: "Ирина",
      people: [["Ирина В.", "Дом с садом", "b"], ["Ирина С.", "Студия у моря", "a"], ["Тимур А.", "Студия у моря", "v"], ["Алиса К.", "Лофт на крыше", "w"], ["Ева М.", "Дом с садом", "a"], ["Марк Л.", "Лофт на крыше", "b"]],
    },
    roles: { label: "Чьими глазами смотреть", owner: "Владелец", manager: "Менеджер", cleaner: "Уборщик" },
    trust: {
      days: "Дни, когда менялся код, за полгода",
      cookies: [["вход", "a"], ["аналитика", "x"], ["тема", "b"], ["трекеры", "x"], ["язык", "v"], ["реклама", "x"]],
      code: { title: "Открытый код", legend: "Каждая цветная клетка — день, когда мы меняли код.", body: "Лицензия MIT: читайте, заводите issue, разворачивайте у себя.", link: "Посмотреть на GitHub" },
      data: { title: "Соответствует GDPR", body: "Cookie только служебные: вход, тема и язык. Без аналитики и сторонних трекеров. Удалили аккаунт — данные пропали вместе с ним.", link: "Политика конфиденциальности" },
    },
    faq: {
      eyebrow: "Что спрашивают первым",
      title: "Главные вопросы хостов.",
      items: [
        { q: "Это действительно защищает от двойных бронирований?", a: "Снижает риск резко — не до нуля, но почти. iCal каждой платформы мы забираем каждые 10 минут и отдаём остальным. Сами платформы перечитывают чужие фиды у себя раз в 2\u2060–\u206012 часов. API в реальном времени было бы быстрее, но его дают только сертифицированным PMS, а те берут $100\u2060–\u2060300 в месяц." },
        { q: "И это правда бесплатно?", a: "Да. Нашей версией пользуйтесь бесплатно — с разумным лимитом запросов на аккаунт. Исходники под MIT: клонируете, поднимаете на $4 дроплете — и никому ничего не должны." },
        { q: "А нужно разворачивать у себя на сервере?", a: "Нет. Регистрируетесь — и пользуетесь нашей версией. Захотите полный контроль над данными — выгружаете всё и ставите на свой сервер." },
        { q: "Где живут данные гостей?", a: "В одном файле базы на нашем сервере. Если вы загрузите фото паспорта, его один раз прочитает Google Gemini, чтобы заполнить поля. Остальные сервисы перечислены в политике конфиденциальности. Удалите аккаунт — и данных нет." },
      ],
    },
    end: { title: "Сделано хостом.", accent: "Для хостов.", lead: "Без платных тарифов. Без допродаж. Без слежки.", more: "Хостинг платим сами — чтобы вы занимались гостями, а не вкладками браузера.", source: "Посмотреть исходники" },
  },
  de: {
    hero: {
      eyebrow: "Open Source · Dauerhaft kostenlos",
      title: "Schluss mit dem Springen zwischen\n*Kalendern*.",
      lead: "Wir gleichen Kalender zwischen **Airbnb, Booking.com, Vrbo** und allem ab, was iCal ausgibt. Jede Plattform sieht die Buchungen der anderen, und **Doppelbuchungen verschwinden**.",
      leadShort: "Wir verbinden **Airbnb, Booking.com, Vrbo** und alles, was iCal ausgibt. **Doppelbuchungen verschwinden.**",
      start: "Kostenlos starten",
      note: "Ohne Karte. Erst ausprobieren, dann registrieren.",
      noteShort: "Ohne Karte und ohne Registrierung.",
      live: "Der Plan ist echt: Klicken Sie auf eine freie Nacht.",
      taken: "Diese Nächte sind schon belegt: Buchung über {own}.",
      booked: "Buchung über {own}. Bei {rest} sind diese Nächte jetzt gesperrt.",
      and: " und ",
      closed: "gesperrt",
      show: "Zeigen", more: "Noch eine Buchung", clear: "Leeren",
    },
    works: { before: "Funktioniert mit", after: "und jeder Plattform mit iCal" },
    how: {
      eyebrow: "So funktioniert es",
      title: "Drei Schritte. Die meisten brauchen sieben Minuten.",
      titleShort: "Drei Schritte, sieben Minuten.",
      steps: [
        ["iCal-Links kopieren", "Jede Plattform hat ihren eigenen Kalender und weiß nichts von den anderen. Fügen Sie die Links in das Formular ein."],
        ["Wir führen sie zusammen", "Fremde Buchungen, von Ihnen gesperrte Nächte und Reinigungstage landen in einem gemeinsamen Feed. Wir aktualisieren ihn alle 10 Minuten."],
        ["Unseren Link zurückgeben", "Die Plattformen holen ihn innerhalb weniger Stunden ab und sperren Nächte, die anderswo verkauft wurden."],
      ],
      short: [
        ["iCal-Links einfügen", "von Ihren Plattformen"],
        ["Wir machen daraus einen Kalender", "und aktualisieren ihn alle 10 Minuten"],
        ["Unseren Link an die Plattformen geben", "anderswo verkaufte Nächte sperren sich selbst"],
      ],
      link: "Ohne Registrierung ausprobieren",
    },
    features: {
      eyebrow: "Für echte Probleme, nicht für Präsentationen",
      title: ["Alles, was Gastgeber brauchen.", "Nichts darüber hinaus."],
      label: "Funktionen",
      broom: "Reinigung",
      properties: ["Viele Unterkünfte, eine Übersicht", "Beliebig viele Unterkünfte auf einer Fläche. Sie sehen, wer anreist, was frei ist und was sich überschneidet."],
      cleaning: ["Die Reinigung passt zwischen die Gäste", "Puffertage, die die Plattformen selbst nicht können."],
      templates: ["Nachrichtenvorlagen", "Name, Anreisetag und WLAN-Passwort füllen sich von selbst aus."],
      search: ["Schnelle Gästesuche", "Jeder Gast, über alle Unterkünfte hinweg."],
      access: ["Jeder sieht nur seinen Teil", "Verwalter sehen ihre Unterkünfte, Reinigungskräfte nur die Reinigungen."],
    },
    template: {
      message: ["Guten Tag,", "Wir erwarten Sie am", "."],
      wifi: "WLAN:",
      guests: [["Emma!", "16. Januar", "meeresbrise"], ["Jonas!", "3. März", "apfelgarten"], ["Alice!", "28. April", "warmes-haus"]],
    },
    search: {
      label: "Gästesuche ausprobieren", placeholder: "Name des Gastes", none: "Niemand gefunden", query: "Irene",
      people: [["Irene W.", "Haus mit Garten", "b"], ["Irene S.", "Studio am Meer", "a"], ["Jonas A.", "Studio am Meer", "v"], ["Alice K.", "Loft auf dem Dach", "w"], ["Emma M.", "Haus mit Garten", "a"], ["Mark L.", "Loft auf dem Dach", "b"]],
    },
    roles: { label: "Aus wessen Sicht", owner: "Inhaber", manager: "Verwalter", cleaner: "Reinigung" },
    trust: {
      days: "Tage, an denen sich der Code geändert hat, über ein halbes Jahr",
      cookies: [["Anmeldung", "a"], ["Analyse", "x"], ["Design", "b"], ["Tracker", "x"], ["Sprache", "v"], ["Werbung", "x"]],
      code: { title: "Open Source", legend: "Jedes farbige Kästchen ist ein Tag, an dem wir den Code geändert haben.", body: "MIT-Lizenz: lesen, Issues anlegen, selbst betreiben.", link: "Auf GitHub ansehen" },
      data: { title: "DSGVO-konform", body: "Nur notwendige Cookies: Anmeldung, Design und Sprache. Keine Analyse, keine fremden Tracker. Löschen Sie Ihr Konto, verschwinden auch die Daten.", link: "Datenschutzerklärung" },
    },
    faq: {
      eyebrow: "Was zuerst gefragt wird",
      title: "Die wichtigsten Fragen von Gastgebern.",
      items: [
        { q: "Schützt das wirklich vor Doppelbuchungen?", a: "Es senkt das Risiko stark: nicht auf null, aber fast. Wir holen das iCal jeder Plattform alle 10 Minuten ab und geben es an die anderen weiter. Die Plattformen selbst lesen fremde Feeds alle 2\u2060–\u206012 Stunden neu ein. Eine Echtzeit-API wäre schneller, aber die bekommen nur zertifizierte Verwaltungssysteme, und die verlangen 100\u2060–\u2060300 $ im Monat." },
        { q: "Ist das wirklich kostenlos?", a: "Ja. Unsere Version nutzen Sie kostenlos, mit einer vernünftigen Grenze für Anfragen pro Konto. Der Quellcode steht unter der MIT-Lizenz: klonen, auf einem Server für 4 $ starten, und Sie schulden niemandem etwas." },
        { q: "Muss ich es auf einem eigenen Server betreiben?", a: "Nein. Registrieren Sie sich und nutzen Sie unsere Version. Wenn Sie die volle Kontrolle über Ihre Daten möchten, exportieren Sie alles und betreiben es auf Ihrem eigenen Server." },
        { q: "Wo liegen die Daten der Gäste?", a: "In einer Datenbankdatei auf unserem Server. Wenn Sie ein Passfoto hochladen, liest Google Gemini es einmal, um die Felder auszufüllen. Die übrigen Dienste stehen in der Datenschutzerklärung. Löschen Sie Ihr Konto, und die Daten sind weg." },
      ],
    },
    end: { title: "Von einem Gastgeber gemacht.", accent: "Für Gastgeber.", lead: "Keine Bezahltarife. Keine Zusatzverkäufe. Kein Tracking.", more: "Das Hosting zahlen wir selbst, damit Sie sich um Gäste kümmern und nicht um Browser-Tabs.", source: "Quellcode ansehen" },
  },
  fr: {
    hero: {
      eyebrow: "Open source · Gratuit pour toujours",
      title: "Arrêtez de jongler entre les\n*calendriers*.",
      lead: "Nous synchronisons les calendriers entre **Airbnb, Booking.com, Vrbo** et tout ce qui exporte en iCal. Chaque plateforme voit les réservations des autres, et **les doubles réservations disparaissent**.",
      leadShort: "Nous relions **Airbnb, Booking.com, Vrbo** et tout ce qui exporte en iCal. **Les doubles réservations disparaissent.**",
      start: "Commencer gratuitement",
      note: "Sans carte. Essayez d'abord, inscrivez-vous ensuite.",
      noteShort: "Sans carte ni inscription au départ.",
      live: "Ce planning est vivant : cliquez sur une nuit libre.",
      taken: "Ces nuits sont déjà prises : réservation {own}.",
      booked: "Réservation {own}. {rest} ont fermé ces nuits.",
      and: " et ",
      closed: "fermé",
      show: "Montrer", more: "Encore une", clear: "Effacer",
    },
    works: { before: "Compatible avec", after: "et toute plateforme avec iCal" },
    how: {
      eyebrow: "Comment ça marche",
      title: "Trois étapes. Sept minutes pour la plupart des hôtes.",
      titleShort: "Trois étapes, sept minutes.",
      steps: [
        ["Copiez les liens iCal", "Chaque plateforme a son propre calendrier et ignore les autres. Collez leurs liens dans le formulaire."],
        ["Nous les réunissons", "Réservations des autres plateformes, nuits que vous bloquez et jours de ménage vont dans un flux commun. Nous l'actualisons toutes les 10 minutes."],
        ["Rendez-leur notre lien", "Les plateformes le récupèrent en quelques heures et ferment les nuits vendues ailleurs."],
      ],
      short: [
        ["Collez les liens iCal", "de vos plateformes"],
        ["Nous en faisons un seul calendrier", "actualisé toutes les 10 minutes"],
        ["Rendez notre lien aux plateformes", "les nuits vendues ailleurs se ferment seules"],
      ],
      link: "Essayer sans inscription",
    },
    features: {
      eyebrow: "Conçu pour les vrais soucis, pas pour la démo",
      title: ["Tout ce qu'il faut à un hôte.", "Rien de plus."],
      label: "Fonctions",
      broom: "ménage",
      properties: ["Plusieurs logements, un seul écran", "Autant de logements que vous voulez sur une même vue. Vous voyez qui arrive, ce qui est libre et ce qui se chevauche."],
      cleaning: ["Le ménage se glisse entre les voyageurs", "Des jours tampons que les plateformes ne savent pas faire."],
      templates: ["Modèles de messages", "Le nom, la date d'arrivée et le mot de passe Wi‑Fi se remplissent tout seuls."],
      search: ["Recherche rapide", "N'importe quel voyageur, dans tous vos logements à la fois."],
      access: ["Chacun ne voit que sa partie", "Le gestionnaire voit ses logements, l'agent de ménage seulement les ménages."],
    },
    template: {
      message: ["Bonjour,", "Nous vous attendons le", "."],
      wifi: "Wi-Fi :",
      guests: [["Emma !", "16 janvier", "brise-marine"], ["Hugo !", "3 mars", "jardin-pommiers"], ["Alice !", "28 avril", "maison-douce"]],
    },
    search: {
      label: "Essayez la recherche", placeholder: "Nom du voyageur", none: "Personne trouvé", query: "Irène",
      people: [["Irène V.", "Maison avec jardin", "b"], ["Irène S.", "Studio en bord de mer", "a"], ["Hugo A.", "Studio en bord de mer", "v"], ["Alice K.", "Loft sur le toit", "w"], ["Emma M.", "Maison avec jardin", "a"], ["Marc L.", "Loft sur le toit", "b"]],
    },
    roles: { label: "Voir avec les yeux de", owner: "Propriétaire", manager: "Gestionnaire", cleaner: "Ménage" },
    trust: {
      days: "Jours où le code a changé, sur six mois",
      cookies: [["connexion", "a"], ["statistiques", "x"], ["thème", "b"], ["traceurs", "x"], ["langue", "v"], ["publicité", "x"]],
      code: { title: "Open source", legend: "Chaque case colorée est un jour où nous avons modifié le code.", body: "Licence MIT : lisez, ouvrez des issues, hébergez-le chez vous.", link: "Voir sur GitHub" },
      data: { title: "Conforme au RGPD", body: "Uniquement des cookies indispensables : connexion, thème et langue. Ni statistiques, ni traceurs tiers. Supprimez votre compte et les données partent avec lui.", link: "Politique de confidentialité" },
    },
    faq: {
      eyebrow: "Ce qu'on demande en premier",
      title: "Les principales questions des hôtes.",
      items: [
        { q: "Est-ce que cela protège vraiment des doubles réservations ?", a: "Le risque baisse fortement : pas jusqu'à zéro, mais presque. Nous récupérons l'iCal de chaque plateforme toutes les 10 minutes et le transmettons aux autres. Les plateformes, elles, relisent les flux externes toutes les 2 à 12 heures. Une API en temps réel serait plus rapide, mais elle est réservée aux logiciels certifiés, qui coûtent 100 à 300 $ par mois." },
        { q: "C'est vraiment gratuit ?", a: "Oui. Notre version est gratuite, avec une limite raisonnable de requêtes par compte. Le code est sous licence MIT : clonez-le, lancez-le sur un serveur à 4 $ et vous ne devez rien à personne." },
        { q: "Faut-il l'installer sur son propre serveur ?", a: "Non. Inscrivez-vous et utilisez notre version. Si vous voulez la maîtrise totale de vos données, exportez tout et installez-le sur votre serveur." },
        { q: "Où sont les données des voyageurs ?", a: "Dans un seul fichier de base de données sur notre serveur. Si vous envoyez une photo de passeport, Google Gemini la lit une seule fois pour remplir les champs. Les autres services sont indiqués dans la politique de confidentialité. Supprimez votre compte et il n'y a plus de données." },
      ],
    },
    end: { title: "Fait par un hôte.", accent: "Pour les hôtes.", lead: "Pas d'offre payante. Pas de vente forcée. Pas de suivi.", more: "Nous payons l'hébergement nous-mêmes, pour que vous vous occupiez des voyageurs et non des onglets.", source: "Voir le code" },
  },
  es: {
    hero: {
      eyebrow: "Código abierto · Gratis para siempre",
      title: "Deje de saltar entre\n*calendarios*.",
      lead: "Sincronizamos calendarios entre **Airbnb, Booking.com, Vrbo** y todo lo que exporte iCal. Cada plataforma ve las reservas de las demás y **las reservas dobles desaparecen**.",
      leadShort: "Conectamos **Airbnb, Booking.com, Vrbo** y todo lo que exporte iCal. **Las reservas dobles desaparecen.**",
      start: "Empezar gratis",
      note: "Sin tarjeta. Primero pruebe, después regístrese.",
      noteShort: "Sin tarjeta ni registro para empezar.",
      live: "Este calendario está vivo: pulse una noche libre.",
      taken: "Estas noches ya están ocupadas: reserva de {own}.",
      booked: "Reserva de {own}. En {rest} estas noches se han cerrado.",
      and: " y ",
      closed: "cerrado",
      show: "Mostrar", more: "Otra reserva", clear: "Borrar",
    },
    works: { before: "Funciona con", after: "y con cualquier plataforma con iCal" },
    how: {
      eyebrow: "Cómo funciona",
      title: "Tres pasos. La mayoría tarda siete minutos.",
      titleShort: "Tres pasos, siete minutos.",
      steps: [
        ["Copie los enlaces iCal", "Cada plataforma tiene su calendario y no sabe nada de las demás. Pegue sus enlaces en el formulario."],
        ["Los reunimos en uno", "Las reservas de otras plataformas, las noches que usted bloquea y los días de limpieza van a un canal común. Lo actualizamos cada 10 minutos."],
        ["Devuélvales nuestro enlace", "Las plataformas lo recogen en unas horas y cierran las noches vendidas en otro sitio."],
      ],
      short: [
        ["Pegue los enlaces iCal", "de sus plataformas"],
        ["Los reunimos en un calendario", "y lo actualizamos cada 10 minutos"],
        ["Devuelva nuestro enlace", "las noches vendidas en otro sitio se cierran solas"],
      ],
      link: "Probar sin registrarse",
    },
    features: {
      eyebrow: "Hecho para el problema, no para la presentación",
      title: ["Todo lo que necesita un anfitrión.", "Nada de más."],
      label: "Funciones",
      broom: "limpieza",
      properties: ["Varios alojamientos, un solo panel", "Tantos alojamientos como quiera en una misma vista. Se ve quién llega, qué está libre y qué se solapa."],
      cleaning: ["La limpieza encaja entre huéspedes", "Días de margen que las plataformas no saben hacer."],
      templates: ["Plantillas de mensajes", "El nombre, la fecha de llegada y la clave del wifi se rellenan solos."],
      search: ["Búsqueda rápida de huéspedes", "Cualquier huésped en todos los alojamientos a la vez."],
      access: ["Cada uno ve solo lo suyo", "El gestor ve sus alojamientos; el personal de limpieza, solo las limpiezas."],
    },
    template: {
      message: ["Hola,", "Le esperamos el", "."],
      wifi: "Wifi:",
      guests: [["Emma.", "16 de enero", "brisa-del-mar"], ["Hugo.", "3 de marzo", "jardin-manzanos"], ["Alicia.", "28 de abril", "casa-calida"]],
    },
    search: {
      label: "Pruebe la búsqueda de huéspedes", placeholder: "Nombre del huésped", none: "No hay resultados", query: "Irene",
      people: [["Irene V.", "Casa con jardín", "b"], ["Irene S.", "Estudio junto al mar", "a"], ["Hugo A.", "Estudio junto al mar", "v"], ["Alicia K.", "Loft en la azotea", "w"], ["Emma M.", "Casa con jardín", "a"], ["Marcos L.", "Loft en la azotea", "b"]],
    },
    roles: { label: "Con qué ojos mirar", owner: "Propietario", manager: "Gestor", cleaner: "Limpieza" },
    trust: {
      days: "Días en que cambió el código durante medio año",
      cookies: [["acceso", "a"], ["analítica", "x"], ["tema", "b"], ["rastreadores", "x"], ["idioma", "v"], ["publicidad", "x"]],
      code: { title: "Código abierto", legend: "Cada casilla de color es un día en que cambiamos el código.", body: "Licencia MIT: léalo, abra incidencias, instálelo en su servidor.", link: "Ver en GitHub" },
      data: { title: "Cumple el RGPD", body: "Solo cookies necesarias: acceso, tema e idioma. Sin analítica ni rastreadores de terceros. Elimine su cuenta y los datos se van con ella.", link: "Política de privacidad" },
    },
    faq: {
      eyebrow: "Lo primero que preguntan",
      title: "Las preguntas principales de los anfitriones.",
      items: [
        { q: "¿De verdad protege de las reservas dobles?", a: "Reduce mucho el riesgo: no a cero, pero casi. Recogemos el iCal de cada plataforma cada 10 minutos y lo pasamos a las demás. Las plataformas vuelven a leer los canales ajenos cada 2\u2060–\u206012 horas. Una API en tiempo real sería más rápida, pero solo la dan a sistemas de gestión certificados, que cobran 100\u2060–\u2060300 $ al mes." },
        { q: "¿De verdad es gratis?", a: "Sí. Nuestra versión es gratuita, con un límite razonable de solicitudes por cuenta. El código tiene licencia MIT: lo clona, lo pone en un servidor de 4 $ y no le debe nada a nadie." },
        { q: "¿Hay que instalarlo en un servidor propio?", a: "No. Regístrese y use nuestra versión. Si quiere el control total de sus datos, expórtelo todo e instálelo en su servidor." },
        { q: "¿Dónde están los datos de los huéspedes?", a: "En un solo archivo de base de datos en nuestro servidor. Si sube una foto del pasaporte, Google Gemini la lee una vez para rellenar los campos. Los demás servicios figuran en la política de privacidad. Elimine su cuenta y los datos desaparecen." },
      ],
    },
    end: { title: "Hecho por un anfitrión.", accent: "Para anfitriones.", lead: "Sin planes de pago. Sin ventas añadidas. Sin rastreo.", more: "El alojamiento web lo pagamos nosotros, para que usted se ocupe de los huéspedes y no de las pestañas.", source: "Ver el código" },
  },
};
