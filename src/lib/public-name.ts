import type { Locale } from "@/lib/i18n/translations";

const READER: Record<Locale, string> = { en: "Reader", ru: "Читатель", de: "Leser", fr: "Lecteur", es: "Lector" };
const DELETED: Record<Locale, string> = {
  en: "Deleted account", ru: "Удалённый аккаунт", de: "Gelöschtes Konto", fr: "Compte supprimé", es: "Cuenta eliminada",
};

// Email signups use the address itself as the username, so a username is
// not safe to print on a public page as is.
export function publicUsername(username: string | null | undefined): string | null {
  const name = username?.trim();
  return name && !name.includes("@") ? name : null;
}

export function commenterName(username: string | null | undefined, locale: Locale): string {
  return username ? publicUsername(username) ?? READER[locale] : DELETED[locale];
}
