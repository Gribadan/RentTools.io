"use client";

import type { HTMLAttributes } from "react";
import { MAX_TEXT, choices, clockMask, dateFromText, dateMask, dateToText, type GuestAnswer, type GuestQuestion, type ReplyIssue } from "@/lib/guest-form";
import { resolveField, type GuestFormI18n } from "@/lib/guest-form-i18n";
import type { Locale } from "@/lib/i18n/translations";
import type { GuestReplyCopy } from "@/lib/i18n/guest-reply-copy";
import { ChoiceList } from "./choice-list";
import { OptionList } from "./option-list";

const SEARCH_FROM = 9;

const TYPING: Record<string, { inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"]; autoComplete?: string; clean?: (text: string) => string }> = {
  number: { inputMode: "decimal", clean: (text) => text.replace(/[^\d.,-]/g, "") },
  date: { inputMode: "numeric", clean: (text) => dateFromText(dateMask(text)) },
  time: { inputMode: "numeric", clean: clockMask },
  phone: { inputMode: "tel", autoComplete: "tel" },
  email: { inputMode: "email", autoComplete: "email" },
};

interface HostQuestionProps {
  question: GuestQuestion;
  translations: GuestFormI18n;
  locale: Locale;
  value: GuestAnswer | undefined;
  typed: string;
  issue: ReplyIssue | undefined;
  t: GuestReplyCopy;
  onChange: (value: GuestAnswer | undefined, typed?: string) => void;
}

/** One question written by the host, in any of the ten kinds the builder offers. */
export function HostQuestion({ question, translations, locale, value, typed, issue, t, onChange }: HostQuestionProps) {
  const id = `q-${question.id}`;
  const words = resolveField(question, translations, locale);
  const label = words.label || t.untitled;
  const many = question.type === "multi-select";
  const options = choices(question)?.map((option) => ({
    value: option,
    text: question.type === "yes-no" ? (option === "yes" ? t.yes : t.no) : words.options?.[(question.options ?? []).indexOf(option)] ?? option,
  }));
  const asList = !many && options !== undefined && options.length >= SEARCH_FROM;
  const asButtons = options !== undefined && !asList;
  const notes = [many ? t.many : "", question.required ? "" : t.optional].filter(Boolean).join(", ");
  const describedBy = [words.helpText && `${id}-help`, issue && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const text = typeof value === "string" ? value : "";
  const typing = TYPING[question.type] ?? {};
  const caption = <>{label}{notes && <small>{notes}</small>}</>;

  const toggle = (option: string) => {
    if (!many) return onChange(value === option && !question.required ? undefined : option);
    const picked = Array.isArray(value) ? value : [];
    onChange(picked.includes(option) ? picked.filter((entry) => entry !== option) : [...picked, option]);
  };
  const shared = { id, "aria-invalid": Boolean(issue), "aria-describedby": describedBy };

  return (
    <div className={`f wide${issue ? " bad" : ""}${question.type === "time" ? " tm" : ""}`}>
      {asButtons ? <div className="lb" id={`${id}-label`}>{caption}</div> : <label htmlFor={id}>{caption}</label>}
      {words.helpText && <p className="ht" id={`${id}-help`}>{words.helpText}</p>}
      {asButtons && (
        <ChoiceList
          options={options}
          picked={Array.isArray(value) ? value : value ? [value] : []}
          many={many}
          labelledBy={`${id}-label`}
          describedBy={describedBy}
          t={t}
          onToggle={toggle}
        />
      )}
      {asList && (
        <OptionList
          id={id}
          label={label}
          options={options}
          value={text || undefined}
          typed={typed}
          failed={Boolean(issue)}
          describedBy={describedBy}
          t={t}
          onPick={(next) => onChange(next, "")}
          onType={(next) => onChange(undefined, next)}
        />
      )}
      {question.type === "long-text" && <textarea {...shared} maxLength={MAX_TEXT} value={text} onChange={(event) => onChange(event.target.value)} />}
      {!options && question.type !== "long-text" && (
        <input
          {...shared}
          type="text"
          inputMode={typing.inputMode}
          autoComplete={typing.autoComplete ?? "off"}
          maxLength={question.type === "time" ? 5 : 500}
          placeholder={question.type === "date" ? t.datePlaceholder : question.type === "time" ? t.timePlaceholder : undefined}
          value={question.type === "date" ? dateToText(text) : text}
          onChange={(event) => onChange(typing.clean ? typing.clean(event.target.value) : event.target.value)}
        />
      )}
      {issue && <p className="e" id={`${id}-error`}>{t.issues[issue]}</p>}
    </div>
  );
}
