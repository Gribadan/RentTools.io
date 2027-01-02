"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import type { Locale } from "@/lib/i18n/translations";

const BODY_MIN = 5;
const BODY_MAX = 2000;
const EMAIL_MAX = 200;

// Routes where the floating Feedback button should NOT render. Each entry
// is a prefix match (`startsWith`). Hidden on:
//   - /g/ — the guest form; a one-shot task where a feedback CTA would be noise.
//   - /admin — superadmin shouldn't be sending feedback to themselves.
// Dashboard intentionally INCLUDED — signed-in hosts are the people whose
// feedback we most want to capture (they hit real product friction).
const HIDE_ON_PREFIXES = ["/g/", "/dashboard/admin", "/admin/"];

const OPEN_EVENT = "rt:open-feedback";

/** Lets any link on a page ("Write to me") open the same window. */
export function openFeedback() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

interface CopyShape {
  trigger: string;
  heading: string;
  subtitle: string;
  close: string;
  successTitle: string;
  successBody: string;
  messageLabel: string;
  messagePlaceholder: string;
  emailLabel: string;
  networkError: string;
  couldntSend: string;
  tooShort: string;
  count: (n: number) => string;
  cancel: string;
  send: string;
  sending: string;
}

const COPY: Record<Locale, CopyShape> = {
  en: {
    trigger: "Feedback",
    heading: "Send feedback",
    subtitle: "A bug, a missing feature, or a kind word.",
    close: "Close",
    successTitle: "Thanks, got it.",
    successBody: "I read every message.",
    messageLabel: "Message",
    messagePlaceholder: "What's working, what's not, what's missing…",
    emailLabel: "Email, if you want a reply",
    networkError: "No connection. Your text is still here, try again.",
    couldntSend: "Couldn't send it. Try again in a minute, your text is still here.",
    tooShort: "Write at least a couple of words.",
    count: (n) => `${n} of 2000`,
    cancel: "Cancel",
    send: "Send",
    sending: "Sending",
  },
  ru: {
    trigger: "Отзыв",
    heading: "Отправить отзыв",
    subtitle: "Ошибка, нужная функция или доброе слово.",
    close: "Закрыть",
    successTitle: "Спасибо, получено.",
    successBody: "Я читаю каждое сообщение.",
    messageLabel: "Сообщение",
    messagePlaceholder: "Что работает, что нет, чего не хватает…",
    emailLabel: "Эл. почта, если нужен ответ",
    networkError: "Нет связи. Текст на месте, попробуйте ещё раз.",
    couldntSend: "Не отправилось. Попробуйте через минуту, текст на месте.",
    tooShort: "Напишите хотя бы пару слов.",
    count: (n) => `${n} из 2000`,
    cancel: "Отмена",
    send: "Отправить",
    sending: "Отправляем",
  },
  de: {
    trigger: "Feedback",
    heading: "Feedback senden",
    subtitle: "Ein Fehler, eine fehlende Funktion oder ein nettes Wort.",
    close: "Schließen",
    successTitle: "Danke, angekommen.",
    successBody: "Ich lese jede Nachricht.",
    messageLabel: "Nachricht",
    messagePlaceholder: "Was funktioniert, was nicht, was fehlt…",
    emailLabel: "E-Mail, falls Sie eine Antwort möchten",
    networkError: "Keine Verbindung. Ihr Text ist noch da, versuchen Sie es erneut.",
    couldntSend: "Nicht gesendet. Versuchen Sie es in einer Minute erneut, Ihr Text ist noch da.",
    tooShort: "Schreiben Sie mindestens ein paar Worte.",
    count: (n) => `${n} von 2000`,
    cancel: "Abbrechen",
    send: "Senden",
    sending: "Wird gesendet",
  },
  fr: {
    trigger: "Avis",
    heading: "Envoyer un avis",
    subtitle: "Un bug, une fonction manquante ou un mot gentil.",
    close: "Fermer",
    successTitle: "Merci, bien reçu.",
    successBody: "Je lis chaque message.",
    messageLabel: "Message",
    messagePlaceholder: "Ce qui marche, ce qui ne marche pas, ce qui manque…",
    emailLabel: "E-mail, si vous souhaitez une réponse",
    networkError: "Pas de connexion. Votre texte est toujours là, réessayez.",
    couldntSend: "L'envoi a échoué. Réessayez dans une minute, votre texte est toujours là.",
    tooShort: "Écrivez au moins quelques mots.",
    count: (n) => `${n} sur 2000`,
    cancel: "Annuler",
    send: "Envoyer",
    sending: "Envoi",
  },
  es: {
    trigger: "Comentarios",
    heading: "Enviar comentarios",
    subtitle: "Un error, una función que falta o unas palabras amables.",
    close: "Cerrar",
    successTitle: "Gracias, recibido.",
    successBody: "Leo todos los mensajes.",
    messageLabel: "Mensaje",
    messagePlaceholder: "Qué funciona, qué no, qué falta…",
    emailLabel: "Correo electrónico, si desea una respuesta",
    networkError: "Sin conexión. Su texto sigue aquí, inténtelo de nuevo.",
    couldntSend: "No se ha enviado. Inténtelo en un minuto, su texto sigue aquí.",
    tooShort: "Escriba al menos un par de palabras.",
    count: (n) => `${n} de 2000`,
    cancel: "Cancelar",
    send: "Enviar",
    sending: "Enviando",
  },
};

type SubmitState =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "error"; message: string };

/**
 * Floating "Send feedback" pill in the bottom-right corner of every
 * public page. Click → modal with a textarea + optional email field +
 * a hidden honeypot. Submit → POST /api/feedback. Server enforces a
 * 30-second per-IP rate limit; the client surfaces the resulting 429
 * to the user with the retry-after seconds.
 *
 * A11y notes:
 *   - <dialog> via role="dialog" + aria-modal so screen readers announce it.
 *   - Focus moves to the textarea on open; ESC + the X button close it.
 *   - Focus returns to whatever opened the window.
 *   - Honeypot is aria-hidden + autocomplete="off" so assistive tech
 *     skips it (only bots find it via DOM scraping).
 */
export function FeedbackButton() {
  const pathname = usePathname();
  const { locale } = useI18n();
  const c = COPY[locale];
  const [open, setOpen] = useState(false);
  const [body, setBody] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [state, setState] = useState<SubmitState>({ kind: "idle" });
  const openedFrom = useRef<HTMLElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Hide on protected/distracting routes.
  const hidden = pathname ? HIDE_ON_PREFIXES.some((p) => pathname.startsWith(p)) : false;

  // Focus management when the modal opens / closes.
  useEffect(() => {
    if (!open) return;
    openedFrom.current = document.activeElement as HTMLElement | null;
    textareaRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      openedFrom.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  // Reset transient state when the modal closes.
  useEffect(() => {
    if (open) return;
    if (state.kind === "success") {
      // Auto-reset a moment after close so the next open is fresh.
      const t = setTimeout(() => {
        setBody("");
        setEmail("");
        setHoneypot("");
        setState({ kind: "idle" });
      }, 200);
      return () => clearTimeout(t);
    }
  }, [open, state.kind]);

  if (hidden) return null;

  const submit = async () => {
    if (state.kind === "sending") return;
    if (body.trim().length < BODY_MIN) {
      setState({ kind: "error", message: c.tooShort });
      textareaRef.current?.focus();
      return;
    }
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          body,
          contactEmail: email.trim() || undefined,
          pagePath: pathname ?? "",
          website: honeypot, // honeypot — server silently 200s if non-empty
        }),
      });
      if (res.ok) {
        setState({ kind: "success" });
        // Auto-close on success after a short beat so the user sees the
        // confirmation.
        setTimeout(() => setOpen(false), 1400);
        return;
      }
      setState({ kind: "error", message: c.couldntSend });
    } catch {
      setState({ kind: "error", message: c.networkError });
    }
  };

  const close = () => setOpen(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={c.heading} className="editorial site site-fb">
        <svg aria-hidden viewBox="0 0 24 24"><path d="M4 4h16v12H9l-5 4z" /></svg>
        <span className="tx">{c.trigger}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-heading"
          className="editorial site site-veil"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="site-win">
            <button type="button" onClick={close} aria-label={c.close} className="site-x">
              <svg aria-hidden viewBox="0 0 24 24"><path d="M6 6 18 18M18 6 6 18" /></svg>
            </button>
            <h2 id="feedback-heading">{c.heading}</h2>

            {state.kind === "success" ? (
              <div role="status" className="site-done">
                <span><svg aria-hidden viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg></span>
                <b>{c.successTitle}</b>
                <p>{c.successBody}</p>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  void submit();
                }}
              >
                <p>{c.subtitle}</p>
                <label htmlFor="feedback-body">{c.messageLabel}</label>
                <textarea
                  ref={textareaRef}
                  id="feedback-body"
                  value={body}
                  onChange={(e) => {
                    setBody(e.target.value.slice(0, BODY_MAX));
                    if (state.kind === "error") setState({ kind: "idle" });
                  }}
                  rows={5}
                  maxLength={BODY_MAX}
                  placeholder={c.messagePlaceholder}
                />
                <p className="site-count">{c.count(body.length)}</p>

                <label htmlFor="feedback-email">{c.emailLabel}</label>
                <input
                  id="feedback-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value.slice(0, EMAIL_MAX))}
                  maxLength={EMAIL_MAX}
                  placeholder="you@example.com"
                  autoComplete="email"
                />

                {/* Honeypot — hidden from humans + assistive tech, visible
                    to dumb form-filling bots. Stays in the form so it
                    catches the request before it reaches the rate limit. */}
                <div aria-hidden className="hidden">
                  <label htmlFor="feedback-website">Website (leave blank)</label>
                  <input
                    id="feedback-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {state.kind === "error" && <p role="alert" className="site-err">{state.message}</p>}

                <div className="site-acts">
                  <button type="button" onClick={close}><span className="tx">{c.cancel}</span></button>
                  <button type="submit" disabled={state.kind === "sending"}><span className="tx">{state.kind === "sending" ? c.sending : c.send}</span></button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/** Footer entry; on wide screens the floating button does the job. */
export function FeedbackLink() {
  const { locale } = useI18n();
  return (
    <button type="button" className="sup-b fbm" aria-haspopup="dialog" onClick={openFeedback}>
      <span className="tx">{COPY[locale].trigger}</span>
    </button>
  );
}
