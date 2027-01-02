import type { Locale } from "@/lib/i18n/translations";

interface LegalLabels {
  updated: string;
  onPage: string;
  sections: string;
  short: string;
  openProfile: string;
  signIn: string;
  question: string;
  questionText: string;
  write: string;
}

export const LEGAL_LABELS: Record<Locale, LegalLabels> = {
  en: { updated: "Updated", onPage: "On this page", sections: "sections", short: "In short", openProfile: "Open profile", signIn: "Sign in to open your profile", question: "Any questions left?", questionText: "Write to me, I answer myself.", write: "Send an email" },
  ru: { updated: "Обновлено", onPage: "На странице", sections: "разделов", short: "Коротко", openProfile: "Открыть профиль", signIn: "Войти, чтобы открыть профиль", question: "Остался вопрос?", questionText: "Напишите мне, я отвечаю сам.", write: "Написать на почту" },
  de: { updated: "Stand:", onPage: "Auf dieser Seite", sections: "Abschnitte", short: "Kurz gesagt", openProfile: "Profil öffnen", signIn: "Anmelden und Profil öffnen", question: "Noch eine Frage?", questionText: "Schreiben Sie mir, ich antworte selbst.", write: "E-Mail schreiben" },
  fr: { updated: "Mis à jour le", onPage: "Sur cette page", sections: "sections", short: "En bref", openProfile: "Ouvrir le profil", signIn: "Se connecter pour ouvrir le profil", question: "Encore une question ?", questionText: "Écrivez-moi, je réponds moi-même.", write: "Envoyer un e-mail" },
  es: { updated: "Actualizado el", onPage: "En esta página", sections: "secciones", short: "En resumen", openProfile: "Abrir el perfil", signIn: "Iniciar sesión para abrir el perfil", question: "¿Le queda alguna duda?", questionText: "Escríbame, respondo yo mismo.", write: "Enviar un correo" },
};
