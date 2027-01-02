import type { Locale } from "@/lib/i18n/translations";
import type { ChangelogKind } from "@/lib/changelog-entries";

interface ChangelogCopy {
  headline: string;
  metaTitle: string;
  intro: string;
  filter: string;
  all: string;
  kinds: Record<ChangelogKind, string>;
  /** "Ещё # изменений", by plural form. */
  more: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };
  less: string;
  emptyTitle: string;
  emptyText: string;
  askTitle: string;
  askText: string;
  askButton: string;
}

export const CHANGELOG_COPY: Record<Locale, ChangelogCopy> = {
  en: {
    headline: "What's *new*",
    metaTitle: "Changelog",
    intro: "What's been added to RentTools, what's become easier and what's been fixed.",
    filter: "Which changes to show",
    all: "All",
    kinds: { added: "New", improved: "Easier", fixed: "Fixed" },
    more: { one: "# more change", other: "# more changes" },
    less: "Show less",
    emptyTitle: "No entries yet",
    emptyText: "The first one will appear with the next update.",
    askTitle: "Anything missing?",
    askText: "Tell me what to add or fix. I read every message.",
    askButton: "Leave feedback",
  },
  ru: {
    headline: "Что *нового*",
    metaTitle: "История изменений",
    intro: "Что в RentTools появилось, что стало удобнее и что исправлено.",
    filter: "Какие изменения показать",
    all: "Все",
    kinds: { added: "Новое", improved: "Удобнее", fixed: "Исправлено" },
    more: { one: "Ещё # изменение", few: "Ещё # изменения", many: "Ещё # изменений", other: "Ещё # изменения" },
    less: "Свернуть",
    emptyTitle: "Записей пока нет",
    emptyText: "Первая появится вместе со следующим обновлением.",
    askTitle: "Чего-то не хватает?",
    askText: "Напишите, что добавить или исправить. Я читаю каждое сообщение.",
    askButton: "Оставить отзыв",
  },
  de: {
    headline: "Was ist *neu*",
    metaTitle: "Änderungen",
    intro: "Was in RentTools dazugekommen ist, was einfacher wurde und was behoben ist.",
    filter: "Welche Änderungen anzeigen",
    all: "Alle",
    kinds: { added: "Neu", improved: "Einfacher", fixed: "Behoben" },
    more: { one: "Noch # Änderung", other: "Noch # Änderungen" },
    less: "Weniger anzeigen",
    emptyTitle: "Noch keine Einträge",
    emptyText: "Der erste erscheint mit der nächsten Aktualisierung.",
    askTitle: "Fehlt Ihnen etwas?",
    askText: "Schreiben Sie, was ich ergänzen oder beheben soll. Ich lese jede Nachricht.",
    askButton: "Feedback geben",
  },
  fr: {
    headline: "Quoi de *neuf*",
    metaTitle: "Nouveautés",
    intro: "Ce qui est arrivé dans RentTools, ce qui est devenu plus simple et ce qui est corrigé.",
    filter: "Quels changements afficher",
    all: "Tout",
    kinds: { added: "Nouveau", improved: "Plus simple", fixed: "Corrigé" },
    more: { one: "Encore # changement", other: "Encore # changements" },
    less: "Réduire",
    emptyTitle: "Aucune entrée pour l’instant",
    emptyText: "La première paraîtra avec la prochaine mise à jour.",
    askTitle: "Il manque quelque chose ?",
    askText: "Dites-moi quoi ajouter ou corriger. Je lis chaque message.",
    askButton: "Donner mon avis",
  },
  es: {
    headline: "Qué hay de *nuevo*",
    metaTitle: "Novedades",
    intro: "Qué ha llegado a RentTools, qué es ahora más cómodo y qué se ha corregido.",
    filter: "Qué cambios mostrar",
    all: "Todo",
    kinds: { added: "Nuevo", improved: "Más cómodo", fixed: "Corregido" },
    more: { one: "# cambio más", other: "# cambios más" },
    less: "Mostrar menos",
    emptyTitle: "Aún no hay entradas",
    emptyText: "La primera aparecerá con la próxima actualización.",
    askTitle: "¿Echa algo en falta?",
    askText: "Escríbame qué añadir o corregir. Leo todos los mensajes.",
    askButton: "Enviar comentarios",
  },
};

export function moreLabel(copy: ChangelogCopy, count: number, locale: Locale): string {
  const form = copy.more[new Intl.PluralRules(locale).select(count)] ?? copy.more.other;
  return form.replace("#", String(count));
}
