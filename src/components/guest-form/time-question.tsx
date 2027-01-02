"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { UNKNOWN_TIME, clockMask } from "@/lib/guest-form";
import type { GuestReplyCopy } from "@/lib/i18n/guest-reply-copy";

interface TimeQuestionProps {
  id: string;
  title: string;
  note: string;
  times: string[];
  value: string;
  failed: boolean;
  t: GuestReplyCopy;
  onChange: (value: string) => void;
}

/** When the guest arrives or leaves: usual hours, any other time, or "not sure yet". */
export function TimeQuestion({ id, title, note, times, value, failed, t, onChange }: TimeQuestionProps) {
  const [other, setOther] = useState(() => value !== "" && value !== UNKNOWN_TIME && !times.includes(value));
  const input = useRef<HTMLInputElement>(null);
  const pick = (next: string) => {
    setOther(false);
    onChange(next);
  };
  const error = failed && (other ? t.issues.clock : t.issues.time);
  return (
    <section className={`s b-s${failed ? " er" : ""}`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <p className="nt">{note}</p>
      <div className={`f b-t${failed ? " bad" : ""}`}>
        <div className="ch" role="group" aria-labelledby={`${id}-title`} aria-describedby={error ? `${id}-error` : undefined}>
          {times.map((time) => (
            <button key={time} type="button" aria-pressed={!other && value === time} onClick={() => pick(time)}><span className="tx">{time}</span></button>
          ))}
          <button
            type="button"
            className="q"
            aria-pressed={other}
            onClick={() => {
              // Phones open the keyboard only when the focus moves within the tap itself.
              flushSync(() => {
                setOther(true);
                onChange("");
              });
              input.current?.focus();
            }}
          >
            <span className="tx">{t.otherTime}</span>
          </button>
          <button type="button" className="q" aria-pressed={value === UNKNOWN_TIME} onClick={() => pick(UNKNOWN_TIME)}><span className="tx">{t.unknown}</span></button>
        </div>
        {other && (
          <input
            ref={input}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={5}
            placeholder={t.timePlaceholder}
            aria-label={`${title} ${t.otherTime}`}
            aria-invalid={failed}
            aria-describedby={error ? `${id}-error` : undefined}
            value={value}
            onChange={(event) => onChange(clockMask(event.target.value))}
          />
        )}
        {error && <p className="e" id={`${id}-error`}>{error}</p>}
      </div>
    </section>
  );
}
