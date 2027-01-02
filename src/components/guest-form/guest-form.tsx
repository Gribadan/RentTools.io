"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { greetingName, hasIssues, isEmpty, replyIssues, suggestedTimes, type GuestAnswer, type GuestQuestion, type GuestReply } from "@/lib/guest-form";
import type { GuestFormI18n } from "@/lib/guest-form-i18n";
import { localePath } from "@/lib/i18n/alternates";
import { useI18n } from "@/lib/i18n/context";
import { GUEST_REPLY_COPY } from "@/lib/i18n/guest-reply-copy";
import { GuestHouse } from "./guest-house";
import { GuestPage } from "./guest-page";
import { GuestNotice, GuestResult } from "./guest-result";
import { HostQuestion } from "./host-question";
import { dayName, nightCount, stayDates } from "./stay-dates";
import { TimeQuestion } from "./time-question";
import { useDraft } from "./use-draft";

interface GuestFormProps {
  token: string;
  guestName: string;
  place: string;
  checkIn: string;
  checkOut: string;
  checkInTime: string;
  checkOutTime: string;
  questions: GuestQuestion[];
  translations: GuestFormI18n;
  reply: GuestReply;
  sent: GuestReply | null;
  sentAt: string | null;
}

const MISSING = ["time", "pick", "many", "text"];

/** The questions a guest answers before arriving; the same link later shows and changes the answers. */
export function GuestForm(props: GuestFormProps) {
  const { token, place, checkIn, checkOut, questions, translations } = props;
  const { locale } = useI18n();
  const t = GUEST_REPLY_COPY[locale];
  const router = useRouter();
  const [view, setView] = useState<"form" | "sent" | "already" | "closed">(props.sent ? "already" : "form");
  const [reply, setReply] = useState(props.reply);
  const [sent, setSent] = useState(props.sent);
  const [typed, setTyped] = useState<Record<string, string>>({});
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [alert, setAlert] = useState<keyof typeof t.alerts | null>(null);
  const started = Boolean(props.reply.arrival || props.reply.departure || Object.keys(props.reply.answers).length);
  const draft = useDraft(token, started && !props.sent, () => setView("closed"));

  const issues = replyIssues(questions, reply);
  for (const question of questions) {
    if (typed[question.id]?.trim() && !reply.answers[question.id]) issues.answers[question.id] = "list";
  }
  const shown = tried ? issues : { answers: {} as typeof issues.answers };
  const ready = !hasIssues(issues);
  const answered = questions.some((question) => !isEmpty(reply.answers[question.id]));
  const questionsLit = !Object.keys(issues.answers).length && (answered || questions.every((question) => !question.required));
  const lit = [!issues.arrival, !issues.departure, ...(questions.length ? [questionsLit] : [])];

  const change = (next: GuestReply) => {
    setReply(next);
    setAlert(null);
    draft.save(next);
  };
  const answer = (id: string, value: GuestAnswer | undefined, text?: string) => {
    if (text !== undefined) setTyped((current) => ({ ...current, [id]: text }));
    const answers = { ...reply.answers };
    if (value === undefined) delete answers[id];
    else answers[id] = value;
    change({ ...reply, answers });
  };

  const send = async () => {
    if (busy) return;
    if (!ready) {
      const found = [issues.arrival, issues.departure, ...Object.values(issues.answers)].filter((issue) => issue !== undefined);
      setTried(true);
      setAlert(found.every((issue) => MISSING.includes(issue)) ? "fix" : "check");
      setTimeout(() => document.querySelector<HTMLElement>(".bad :is(button, input, textarea)")?.focus());
      return;
    }
    setBusy(true);
    setAlert(null);
    draft.pause();
    try {
      const response = await fetch(`/api/g/${token}/submit`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(reply) });
      if (response.ok) {
        draft.forget();
        setSent(reply);
        setTried(false);
        setView("sent");
        window.scrollTo(0, 0);
      } else if (response.status === 404 || response.status === 410) setView("closed");
      else if (response.status === 400) {
        // The host has changed the questions since the page was opened.
        setTried(true);
        setAlert("check");
        router.refresh();
      } else setAlert(response.status === 429 ? "limit" : "fail");
    } catch {
      setAlert("fail");
    } finally {
      setBusy(false);
    }
  };

  if (view === "closed") return <GuestNotice kind="dead" />;
  if (view !== "form" && sent) {
    return (
      <GuestPage>
        <GuestResult
          place={place}
          justSent={view === "sent"}
          date={dayName(view === "already" && props.sentAt ? props.sentAt : checkIn, locale)}
          questions={questions}
          translations={translations}
          sent={sent}
          onEdit={() => {
            setView("form");
            window.scrollTo(0, 0);
          }}
        />
      </GuestPage>
    );
  }

  const times = [
    { key: "arrival" as const, date: checkIn, host: props.checkInTime },
    { key: "departure" as const, date: checkOut, host: props.checkOutTime },
  ];
  const name = greetingName(props.guestName);
  return (
    <GuestPage>
      <main className="in lay">
        <aside className="card">
          <div className="sc"><GuestHouse label={place} lit={lit} names={[t.arrival.window, t.departure.window, t.asked]} /></div>
          <div className="st0">
            <b>{place}</b>
            <div className="bar"><span>{stayDates(checkIn, checkOut, locale)}</span><span>{nightCount(checkIn, checkOut, locale, t.nights)}</span></div>
            <p role="status">{ready ? t.ready : t.progress}</p>
          </div>
        </aside>
        <div className="qs">
          <h1>{t.title}</h1>
          <p className="sub">{questions.length > 3 ? t.hello(name) : t.helloShort(name)}</p>
          <div className="ss">
            {times.map(({ key, date, host }) => (
              <TimeQuestion
                key={key}
                id={key}
                title={t[key].question}
                note={t[key].note(dayName(date, locale), host)}
                times={suggestedTimes(host, key)}
                value={reply[key]}
                failed={Boolean(shown[key as keyof typeof shown])}
                t={t}
                onChange={(value) => change({ ...reply, [key]: value })}
              />
            ))}
            {questions.length > 0 && (
              <section className={`s b-s${Object.keys(shown.answers).length ? " er" : ""}`}>
                <h2>{t.ask}</h2>
                <div className="fs">
                  {questions.map((question) => (
                    <HostQuestion
                      key={question.id}
                      question={question}
                      translations={translations}
                      locale={locale}
                      value={reply.answers[question.id]}
                      typed={typed[question.id] ?? ""}
                      issue={shown.answers[question.id]}
                      t={t}
                      onChange={(value, text) => answer(question.id, value, text)}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
          <div className="end">
            {alert && <p className="al" role="alert">{t.alerts[alert]}</p>}
            {draft.state !== "idle" && !busy && <p className={`sv${draft.state === "lost" ? " lo" : ""}`} role="status">{t[draft.state]}</p>}
            <button className="btn pri" type="button" aria-busy={busy} onClick={send}><span className="tx">{busy ? t.sending : sent ? t.sendChanges : t.send}</span></button>
            <p className="b-w">{t.privacy} <a href={localePath("/privacy", locale)} target="_blank" rel="noopener">{t.policy}</a></p>
          </div>
          <p className="by"><a href={localePath("/", locale)}>{t.powered}</a></p>
        </div>
      </main>
    </GuestPage>
  );
}
