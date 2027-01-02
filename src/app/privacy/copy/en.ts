import type { LegalCopy } from "@/components/legal/types";

export const en: LegalCopy = {
  headline: "Your *data*",
  metaTitle: "Privacy policy",
  intro: "The privacy policy in plain words: what RentTools stores, why, and how to delete it.",
  short: [
    "Only what the service needs is stored: your account, properties, bookings and the guest details you added.",
    "No advertising and no tracking. Your data is never sold.",
    "You can download your data and delete your account yourself, in your profile.",
  ],
  sections: [
    {
      title: "What is stored",
      blocks: [
        { heading: "About you", text: "Your email or sign-in name, the date you registered and the date you last signed in. Your password is stored in a form nobody can read. If you sign in with Google, your Google account number too." },
        { heading: "About your properties", text: "Properties, calendar links, bookings, cleanings, message templates and notes. Cleaners' names and phone numbers, if you added them." },
        { heading: "About your guests", text: "Name, phone number, answers to the guest form and passport details, if you entered them." },
        { heading: "To keep the site running", text: "A request log with IP addresses, error reports and the history of changes in your account." },
      ],
    },
    {
      title: "Your guests' data",
      blocks: [
        "You decide what to ask a guest. By law you are also responsible for that data: you need the right to collect it and you need to inform the guest. RentTools only stores it on your instructions.",
        "It is visible to you and to the managers you invited. It is not deleted automatically: it stays until you delete it.",
        "If you upload a photo of a passport, Google Gemini reads it once to fill in the fields. The photo itself is not kept.",
        "Are you a guest who wants your data deleted? Write to your host. If they don't reply, write to me.",
      ],
    },
    {
      title: "Who receives the data",
      blocks: [
        {
          table: [
            ["Who", "Why", "What they receive"],
            ["Hetzner", "The server the site runs on", "Everything RentTools stores"],
            ["Cloudflare", "Protects the site and loads it faster", "IP address and requests to the site"],
            ["Google", "Sign-in with Google and passport reading", "Your email when you sign in, a passport photo if you uploaded one"],
            ["Resend", "Emails with a code", "Your email and the code in the message"],
            ["Sentry", "Error reports", "A description of the error, without your data"],
            ["Airbnb, Booking.com, Vrbo", "The shared calendar", "Busy dates, without guest names"],
          ],
        },
        "Nobody else. Public authorities receive data only if the law requires it.",
        "Some of these companies are in the United States. Data is transferred there under the rules the European Union has set for this.",
      ],
    },
    {
      title: "How long it is kept",
      blocks: [
        {
          table: [
            ["What", "How long"],
            ["Account, properties, bookings and guests", "Until you delete them"],
            ["The same in backups", "Up to 6 months"],
            ["Request log", "Up to 30 days"],
            ["Error reports", "Up to 90 days"],
          ],
        },
      ],
    },
    {
      title: "Cookies",
      blocks: [
        "Only those the site cannot work without. There are no advertising or tracking cookies, so there is no consent window either.",
        {
          table: [
            ["What it remembers", "How long"],
            ["That you are signed in", "7 days"],
            ["Language and theme", "1 year"],
            ["Calendars you added before signing up", "14 days"],
            ["Sign-in with Google while it is in progress", "10 minutes"],
          ],
        },
      ],
    },
    {
      title: "Your rights",
      blocks: [
        "**Download.** Your profile has a “Download my data” button.",
        "**Correct.** You can change your data right in the dashboard. If something can't be changed, write to me.",
        "**Delete.** Your profile has a “Delete account” button. The data disappears at once, and from backups within 6 months.",
        "**Object or restrict.** Write to [support@renttools.io](mailto:support@renttools.io), and I will reply within 30 days.",
        "**Complain.** You can contact the data protection authority of your country. [List for the European Union](https://edpb.europa.eu/about-edpb/about-edpb/members_en).",
        "profile-link",
      ],
    },
    {
      title: "Why this is lawful",
      blocks: [
        "The European data protection law (GDPR) asks me to name the legal basis.",
        {
          list: [
            "**Contract.** The service cannot work without an account, bookings and calendars.",
            "**Legitimate interest.** Logs, error reports and backups are needed to keep the site safe.",
            "**Legal obligation.** If the authorities send a binding request.",
          ],
        },
        "Nobody makes automated decisions about you.",
      ],
    },
    {
      title: "How the data is protected",
      blocks: [
        "The connection to the site is encrypted. Guessing a password by trial and error won't work: after several mistakes sign-in is locked for a while. There are backups.",
        "No protection is complete. If data leaks, I will write at once to everyone affected.",
      ],
    },
    {
      title: "Who is responsible",
      blocks: [
        "I, Ilya Asminkin, build RentTools alone and without a company. By law I am also responsible for the data on renttools.io. Email for any question: [support@renttools.io](mailto:support@renttools.io).",
        "If you run RentTools on your own server, you are responsible for the data there.",
        "The service is for people aged 16 and over. If a child's data has ended up here, write to me and I will delete it.",
        "When the rules change, the date at the top changes, and I announce important changes in the dashboard. Earlier versions are [on GitHub](https://github.com/Gribadan/RentTools.io).",
      ],
    },
  ],
};
