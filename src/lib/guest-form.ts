import { isLocale } from "@/lib/i18n/cookie";
import type { Locale } from "@/lib/i18n/translations";

/** The guest's own answer "not sure yet" to the arrival or departure question. */
export const UNKNOWN_TIME = "?";

export interface GuestQuestion {
  id: string;
  type: string;
  label: string;
  required: boolean;
  helpText?: string;
  options?: string[];
}

export type GuestAnswer = string | string[];
export type GuestAnswers = Record<string, GuestAnswer>;

export interface GuestReply {
  arrival: string;
  departure: string;
  answers: GuestAnswers;
}

export type ReplyIssue = "time" | "clock" | "pick" | "many" | "text" | "list" | "email" | "phone" | "number" | "date";

export interface ReplyIssues {
  arrival?: ReplyIssue;
  departure?: ReplyIssue;
  answers: Record<string, ReplyIssue>;
}

export const MAX_TEXT = 4000;
const MAX_LINE = 500;

export const isClock = (value: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

const FORMATS: Record<string, [(value: string) => boolean, ReplyIssue]> = {
  email: [(value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value), "email"],
  phone: [(value) => /^[+\d][\d\s().\-/]*$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, "")), "phone"],
  number: [(value) => /^-?\d+([.,]\d+)?$/.test(value), "number"],
  date: [isIsoDate, "date"],
  time: [isClock, "clock"],
};

const isChoice = (type: string) => type === "select" || type === "multi-select";

/** The values a guest can choose, or null for a question answered in writing. */
export function choices(question: GuestQuestion): string[] | null {
  if (question.type === "yes-no") return ["yes", "no"];
  if (!isChoice(question.type)) return null;
  return [...new Set((question.options ?? []).filter((option) => option.trim()))];
}

/** A choice without a single option cannot be answered, so it is neither shown nor required. */
export const answerable = (question: GuestQuestion) => choices(question)?.length !== 0;

export const isEmpty = (value: GuestAnswer | undefined) => value === undefined || value.length === 0 || (typeof value === "string" && !value.trim());

export function answerIssue(question: GuestQuestion, value: GuestAnswer | undefined): ReplyIssue | null {
  const options = choices(question);
  const many = question.type === "multi-select";
  if (!answerable(question)) return null;
  if (isEmpty(value)) return question.required ? (many ? "many" : options ? "pick" : "text") : null;
  if (options) {
    const picked = Array.isArray(value) ? value : [value];
    return picked.every((entry) => entry !== undefined && options.includes(entry)) ? null : many ? "many" : "pick";
  }
  const format = FORMATS[question.type];
  return format && !format[0](String(value).trim()) ? format[1] : null;
}

const timeIssue = (value: string): ReplyIssue | undefined =>
  !value ? "time" : value === UNKNOWN_TIME || isClock(value) ? undefined : "clock";

export function replyIssues(questions: GuestQuestion[], reply: GuestReply): ReplyIssues {
  const answers: Record<string, ReplyIssue> = {};
  for (const question of questions) {
    const issue = answerIssue(question, reply.answers[question.id]);
    if (issue) answers[question.id] = issue;
  }
  return { arrival: timeIssue(reply.arrival), departure: timeIssue(reply.departure), answers };
}

export const hasIssues = (issues: ReplyIssues) => Boolean(issues.arrival || issues.departure || Object.keys(issues.answers).length);

/** Keeps only what the form asks about, in the shape each question expects. */
export function readReply(raw: unknown, questions: GuestQuestion[]): GuestReply {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const given = (input.answers && typeof input.answers === "object" ? input.answers : {}) as Record<string, unknown>;
  const time = (value: unknown) => (typeof value === "string" ? value.trim().slice(0, 5) : "");
  const answers: GuestAnswers = {};
  for (const question of questions) {
    if (!Object.hasOwn(given, question.id)) continue;
    const value = given[question.id];
    if (question.type === "multi-select") {
      if (Array.isArray(value)) answers[question.id] = value.filter((entry): entry is string => typeof entry === "string").slice(0, 50);
    } else if (typeof value === "string" || typeof value === "number") {
      answers[question.id] = String(value).slice(0, question.type === "long-text" ? MAX_TEXT : MAX_LINE);
    }
  }
  return { arrival: time(input.arrival), departure: time(input.departure), answers };
}

/** 08012027 → 08.01.2027 while the guest is typing. */
export function dateMask(text: string): string {
  const digits = text.replace(/\D/g, "").slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join(".");
}

export function clockMask(text: string): string {
  const digits = text.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}:${digits.slice(2)}` : digits;
}

/** A real date is stored as 2027-01-08; anything else stays as typed, so it can be corrected. */
export function dateFromText(text: string): string {
  const match = /^(\d\d)\.(\d\d)\.(\d{4})$/.exec(text);
  const iso = match && `${match[3]}-${match[2]}-${match[1]}`;
  return iso && isIsoDate(iso) ? iso : text;
}

export const dateToText = (value: string) => (isIsoDate(value) ? value.split("-").reverse().join(".") : value);

/** Five whole hours next to the time the host set: from check-in, or up to check-out. */
export function suggestedTimes(hostTime: string, side: "arrival" | "departure"): string[] {
  const [hour, minute] = (isClock(hostTime) ? hostTime : side === "arrival" ? "15:00" : "11:00").split(":");
  const first = Number(hour) - (side === "arrival" ? 0 : 4);
  return Array.from({ length: 5 }, (_, index) => first + index)
    .filter((value) => value >= 0 && value < 24)
    .map((value) => `${String(value).padStart(2, "0")}:${minute}`);
}

/** Reservations taken from a calendar are often named after the platform, not the guest. */
export function greetingName(name: string): string {
  const text = name.trim();
  return /airbnb|booking|vrbo|expedia|agoda|reserv|block|available|\d|[([@]/i.test(text) ? "" : text.slice(0, 60);
}

/** The language chosen on this site, else the first known language of the browser. */
export function guestLocale(saved: string | undefined, accepted: string | null): Locale {
  if (isLocale(saved)) return saved;
  const wanted = (accepted ?? "")
    .split(",")
    .map((entry) => {
      const [tag, ...rest] = entry.trim().split(";");
      const quality = rest.find((part) => part.trim().startsWith("q="));
      return { code: tag.trim().slice(0, 2).toLowerCase(), quality: quality ? Number(quality.trim().slice(2)) : 1 };
    })
    .filter((entry) => entry.quality > 0)
    .sort((a, b) => b.quality - a.quality);
  for (const { code } of wanted) if (isLocale(code)) return code;
  return "en";
}
