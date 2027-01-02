import type { LegalCopy } from "@/components/legal/types";

export const en: LegalCopy = {
  headline: "Simple *terms*",
  metaTitle: "Terms of use",
  intro: "The RentTools terms of use: what you can do, what you can't, and who is responsible for what.",
  short: [
    "RentTools is free and comes as it is, without guarantees. Check important bookings on the platform itself too.",
    "Your data stays yours. You can download it and leave at any time.",
    "Don't break the law and don't get in the way of other users.",
  ],
  sections: [
    {
      title: "About the service",
      blocks: [
        "RentTools helps you manage bookings and cleanings if you rent out a short-stay property. I, Ilya Asminkin, build it as a private individual. By creating an account you agree to these terms.",
        "The code is open, and you can run RentTools on your own server. These terms do not apply there: they cover renttools.io only.",
      ],
    },
    {
      title: "Your account",
      blocks: [
        "You must be at least 16 if the law of your country requires it. If you create an account for a company, you must have the right to act on its behalf.",
        "Don't tell anyone your password: you are responsible for everything done in your account. Do you think someone else has signed in? Write to [support@renttools.io](mailto:support@renttools.io) right away.",
      ],
    },
    {
      title: "What is not allowed",
      blocks: [
        {
          list: [
            "Breaking the law, including the law on personal data.",
            "Storing people's data if you have no right to it.",
            "Uploading other people's material without permission, threats or insults.",
            "Sending spam and viruses, or collecting data from the site with software.",
            "Hacking the site, bypassing sign-in and limits, or overloading the server.",
            "Reselling access to renttools.io. You may run your own copy of the open code.",
          ],
        },
        "For this I can close the account or remove what breaks the rules, including without warning.",
      ],
    },
    {
      title: "Your data",
      blocks: [
        "Everything you add belongs to you. RentTools stores, shows and copies it only to make the service work.",
        "You can download your data and delete your account in your profile, and download a table of bookings in the reports. More in the [privacy policy](/privacy).",
        "profile-link",
      ],
    },
    {
      title: "Guest data",
      blocks: [
        "You are responsible for it. You need the right to collect it, you need to inform the guest, and you need to respond if they ask to see or delete their data. This covers both the guest form and the passport.",
        "RentTools stores it on your instructions. If you need help, write to me.",
      ],
    },
    {
      title: "What it costs",
      blocks: [
        "Nothing. The “Support” button is for those who want to help the project. It is not a payment for the service, and it gives no extra features.",
      ],
    },
    {
      title: "No guarantees",
      blocks: [
        "I do my best to keep everything working, but I can't promise it. A calendar may update late, the site may be unavailable, a backup may fail.",
        "If your business depends heavily on RentTools, run it on your own server: then both the backups and the uptime are in your hands.",
      ],
    },
    {
      title: "Who covers losses",
      blocks: [
        "I do not compensate for losses from double bookings, missed cleanings, lost data, fines or downtime. The most I can owe is 10 euros or the amount you paid over the past year, if that is more.",
        "If the law of your country does not allow liability to be limited this way, the lowest limit it permits applies.",
        "If someone makes a claim against me because of your data or your violations, you cover the costs.",
      ],
    },
    {
      title: "If something changes",
      blocks: [
        "**Features of the service** may change without notice.",
        "**If the site closes,** I will write at least 30 days ahead, so that you have time to download your data.",
        "**Your account** can be closed if you broke the terms, if the law requires it, or if you have not signed in for more than two years. Where possible I will warn you first.",
        "**If the terms change,** the date at the top changes, and I announce important changes in the dashboard. Earlier versions are [on GitHub](https://github.com/Gribadan/RentTools.io).",
        "**If the service passes to another person,** the terms pass along with it. I will let you know.",
      ],
    },
    {
      title: "Code and name",
      blocks: [
        "You may take and change the code under the MIT License. The RentTools name and logo remain mine: don't present your copy as this site. Airbnb, Booking.com, Google and other names belong to their owners.",
      ],
    },
    {
      title: "If we disagree",
      blocks: [
        "First write to [support@renttools.io](mailto:support@renttools.io), and we will try to agree. If that fails, the courts of the country where I live decide, under its law. The consumer rights that the law of your country gives you remain yours.",
        "If one clause of these terms turns out to be invalid, the others remain in force.",
      ],
    },
  ],
};
