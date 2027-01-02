import type { LegalCopy } from "@/components/legal/types";

export const de: LegalCopy = {
  headline: "Ihre *Daten*",
  metaTitle: "Datenschutzerklärung",
  intro: "Die Datenschutzerklärung in einfachen Worten: was RentTools speichert, wozu und wie Sie es löschen.",
  short: [
    "Gespeichert wird nur, was für den Dienst nötig ist: Konto, Unterkünfte, Buchungen und die Gästedaten, die Sie eingetragen haben.",
    "Keine Werbung, kein Tracking. Ihre Daten werden nie verkauft.",
    "Daten herunterladen und Konto löschen können Sie selbst, in Ihrem Profil.",
  ],
  sections: [
    {
      title: "Was gespeichert wird",
      blocks: [
        { heading: "Über Sie", text: "E-Mail-Adresse oder Benutzername, Datum der Registrierung und der letzten Anmeldung. Ihr Passwort wird so gespeichert, dass es niemand lesen kann. Wenn Sie sich mit Google anmelden, außerdem die Nummer Ihres Google-Kontos." },
        { heading: "Über Ihre Unterkünfte", text: "Unterkünfte, Kalenderlinks, Buchungen, Reinigungen, Nachrichtenvorlagen und Notizen. Namen und Telefonnummern der Reinigungskräfte, falls Sie sie eingetragen haben." },
        { heading: "Über Ihre Gäste", text: "Name, Telefonnummer, Antworten im Gästeformular und Passdaten, falls Sie sie eingetragen haben." },
        { heading: "Damit die Seite funktioniert", text: "Ein Protokoll der Anfragen mit IP-Adresse, Fehlermeldungen und der Verlauf der Änderungen in Ihrem Konto." },
      ],
    },
    {
      title: "Daten Ihrer Gäste",
      blocks: [
        "Was Sie einen Gast fragen, entscheiden Sie. Nach dem Gesetz sind Sie auch für diese Daten verantwortlich: Sie müssen sie erheben dürfen und den Gast informieren. RentTools speichert sie nur in Ihrem Auftrag.",
        "Sehen können sie Sie und die Manager, die Sie eingeladen haben. Von selbst werden sie nicht gelöscht: Sie bleiben gespeichert, bis Sie sie löschen.",
        "Wenn Sie ein Passfoto hochladen, liest Google Gemini es einmal aus, um die Felder auszufüllen. Das Foto selbst wird nicht gespeichert.",
        "Sie sind Gast und möchten Ihre Daten löschen lassen? Schreiben Sie Ihrem Gastgeber. Wenn er nicht antwortet, schreiben Sie mir.",
      ],
    },
    {
      title: "Wer die Daten erhält",
      blocks: [
        {
          table: [
            ["Wer", "Wozu", "Was"],
            ["Hetzner", "Server, auf dem die Seite läuft", "Alles, was RentTools speichert"],
            ["Cloudflare", "Schutz der Seite und schnelles Laden", "IP-Adresse und Anfragen an die Seite"],
            ["Google", "Anmeldung mit Google und Auslesen des Passes", "Ihre E-Mail-Adresse bei der Anmeldung, das Passfoto, falls Sie eines hochgeladen haben"],
            ["Resend", "E-Mails mit Code", "E-Mail-Adresse und Code aus der Nachricht"],
            ["Sentry", "Fehlermeldungen", "Beschreibung des Fehlers, ohne Ihre Daten"],
            ["Airbnb, Booking.com, Vrbo", "Gemeinsamer Kalender", "Belegte Tage, ohne Namen der Gäste"],
          ],
        },
        "Sonst niemand. Behörden erhalten Daten nur, wenn das Gesetz es verlangt.",
        "Ein Teil dieser Unternehmen sitzt in den USA. Die Daten werden nach den Regeln dorthin übermittelt, die die Europäische Union dafür festgelegt hat.",
      ],
    },
    {
      title: "Wie lange gespeichert wird",
      blocks: [
        {
          table: [
            ["Was", "Dauer"],
            ["Konto, Unterkünfte, Buchungen und Gäste", "Bis Sie sie löschen"],
            ["Dasselbe in Sicherungskopien", "Bis zu 6 Monate"],
            ["Protokoll der Anfragen", "Bis zu 30 Tage"],
            ["Fehlermeldungen", "Bis zu 90 Tage"],
          ],
        },
      ],
    },
    {
      title: "Cookies",
      blocks: [
        "Nur die, ohne die die Seite nicht funktioniert. Werbe- und Tracking-Cookies gibt es nicht, deshalb gibt es auch kein Einwilligungsfenster.",
        {
          table: [
            ["Was gemerkt wird", "Dauer"],
            ["Dass Sie angemeldet sind", "7 Tage"],
            ["Sprache und Design", "1 Jahr"],
            ["Kalender, die Sie vor der Registrierung hinzugefügt haben", "14 Tage"],
            ["Anmeldung mit Google, solange sie läuft", "10 Minuten"],
          ],
        },
      ],
    },
    {
      title: "Ihre Rechte",
      blocks: [
        "**Herunterladen.** In Ihrem Profil gibt es die Schaltfläche „Meine Daten herunterladen“.",
        "**Berichtigen.** Ihre Daten ändern Sie direkt im Dashboard. Wenn sich etwas nicht ändern lässt, schreiben Sie mir.",
        "**Löschen.** In Ihrem Profil gibt es die Schaltfläche „Konto löschen“. Die Daten verschwinden sofort, aus den Sicherungskopien innerhalb von 6 Monaten.",
        "**Widersprechen oder einschränken.** Schreiben Sie an [support@renttools.io](mailto:support@renttools.io), ich antworte innerhalb von 30 Tagen.",
        "**Sich beschweren.** Sie können sich an die Datenschutzbehörde Ihres Landes wenden. [Liste für die Europäische Union](https://edpb.europa.eu/about-edpb/about-edpb/members_en).",
        "profile-link",
      ],
    },
    {
      title: "Warum das rechtmäßig ist",
      blocks: [
        "Das europäische Datenschutzgesetz (DSGVO) verlangt, die Rechtsgrundlage zu nennen.",
        {
          list: [
            "**Vertrag.** Ohne Konto, Buchungen und Kalender funktioniert der Dienst nicht.",
            "**Berechtigtes Interesse.** Protokolle, Fehlermeldungen und Sicherungskopien sind nötig, damit die Seite sicher bleibt.",
            "**Rechtliche Verpflichtung.** Wenn eine verbindliche Anfrage von Behörden kommt.",
          ],
        },
        "Automatisierte Entscheidungen über Sie gibt es nicht.",
      ],
    },
    {
      title: "Wie die Daten geschützt sind",
      blocks: [
        "Die Verbindung zur Seite ist verschlüsselt. Ein Passwort durch Ausprobieren zu erraten, gelingt nicht: Nach mehreren Fehlversuchen ist die Anmeldung eine Zeit lang gesperrt. Es gibt Sicherungskopien.",
        "Vollständigen Schutz gibt es nicht. Wenn Daten nach außen gelangen, schreibe ich sofort allen Betroffenen.",
      ],
    },
    {
      title: "Wer verantwortlich ist",
      blocks: [
        "RentTools entwickle ich, Ilya Asminkin, allein und ohne Firma. Nach dem Gesetz bin auch ich für die Daten auf renttools.io verantwortlich. E-Mail-Adresse für alle Fragen: [support@renttools.io](mailto:support@renttools.io).",
        "Wenn Sie RentTools auf Ihrem eigenen Server betreiben, sind Sie dort für die Daten verantwortlich.",
        "Der Dienst ist für Personen ab 16 Jahren. Wenn hier Daten eines Kindes gelandet sind, schreiben Sie mir, und ich lösche sie.",
        "Wenn sich die Regeln ändern, ändert sich das Datum oben, und über Wichtiges informiere ich im Dashboard. Frühere Fassungen liegen [auf GitHub](https://github.com/Gribadan/RentTools.io).",
      ],
    },
  ],
};
