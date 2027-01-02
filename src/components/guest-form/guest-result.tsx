"use client";

import { useEffect, useRef } from "react";
import { Headline } from "@/components/site/accent";
import { UNKNOWN_TIME, dateToText, type GuestQuestion, type GuestReply } from "@/lib/guest-form";
import { resolveField, type GuestFormI18n } from "@/lib/guest-form-i18n";
import { useI18n } from "@/lib/i18n/context";
import { GUEST_REPLY_COPY, type GuestReplyCopy } from "@/lib/i18n/guest-reply-copy";
import { GuestHouse } from "./guest-house";
import { GuestPage } from "./guest-page";

/** The link cannot show a form: expired, not set up, or the answers do not decrypt. */
export function GuestNotice({ kind }: { kind: "dead" | "off" | "broken" }) {
  const t = GUEST_REPLY_COPY[useI18n().locale][kind];
  return (
    <GuestPage>
      <main className="fin">
        <GuestHouse label="RentTools" lit={[false, false, false]} />
        <div className="bx">
          <h1><Headline text={t.title} /></h1>
          <p className="sub">{t.text}</p>
          {t.hint && <p className="sub sm">{t.hint}</p>}
        </div>
      </main>
    </GuestPage>
  );
}

function answerText(question: GuestQuestion, reply: GuestReply, options: string[], t: GuestReplyCopy): string {
  const value = reply.answers[question.id];
  if (!value?.length) return "";
  if (question.type === "yes-no") return value === "yes" ? t.yes : t.no;
  if (question.type === "date") return dateToText(String(value));
  const word = (entry: string) => options[(question.options ?? []).indexOf(entry)] ?? entry;
  return Array.isArray(value) ? value.map(word).join(", ") : question.type === "select" ? word(value) : value;
}

interface GuestResultProps {
  place: string;
  justSent: boolean;
  /** Arrival day after sending, else the day the answers were sent. */
  date: string;
  questions: GuestQuestion[];
  translations: GuestFormI18n;
  sent: GuestReply;
  onEdit: () => void;
}

/** The answers are with the host: what they are and how to change them. */
export function GuestResult({ place, justSent, date, questions, translations, sent, onEdit }: GuestResultProps) {
  const { locale } = useI18n();
  const t = GUEST_REPLY_COPY[locale];
  const words = justSent ? t.done(date) : t.already(date);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (justSent) title.current?.focus();
  }, [justSent]);
  const time = (value: string) => (value === UNKNOWN_TIME ? t.unknownRecap : value);
  const rows = [
    { id: "arrival", name: t.arrival.window, value: time(sent.arrival) },
    { id: "departure", name: t.departure.window, value: time(sent.departure) },
    ...questions.map((question) => {
      const { label, options } = resolveField(question, translations, locale);
      return { id: question.id, name: label || t.untitled, value: answerText(question, sent, options ?? [], t) };
    }),
  ].filter((row) => row.value);
  const long = (row: { name: string; value: string }) => row.name.length > 40 || row.value.length > 24;
  return (
    <main className="fin">
      <GuestHouse label={place} lit={questions.length ? [true, true, true] : [true, true]} welcome />
      <div className={`bx${rows.filter(long).length > 1 ? " wd" : ""}`}>
        <h1 ref={title} tabIndex={-1}><Headline text={words.title} /></h1>
        <p className="sub">{words.text}</p>
        <dl className="b-l">
          {rows.map((row) => <div key={row.id} className={long(row) ? "lg" : undefined}><dt>{row.name}</dt><dd>{row.value}</dd></div>)}
        </dl>
        <p className="sub sm">{words.hint}</p>
        <button className="b-e" type="button" onClick={onEdit}><span className="tx">{t.edit}</span></button>
      </div>
    </main>
  );
}
