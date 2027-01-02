import type { GuestQuestion, GuestReply } from "@/lib/guest-form";
import { UNKNOWN_TIME, isEmpty, readReply } from "@/lib/guest-form";
import { decryptGuestData, encryptGuestData } from "@/lib/precheckin-crypto";

export interface StoredAnswer {
  fieldId: string;
  type: string;
  label: string;
  value: unknown;
}

/**
 * What lies encrypted in `GuestFormSubmission.securePayload`. Forms sent before
 * the identity questions were dropped carry travelers and other fields; they
 * are passed through as they are.
 */
interface StoredPayload extends Record<string, unknown> {
  expectedArrivalTime?: string;
  expectedDepartureTime?: string;
  travelers?: unknown[];
  customAnswers?: StoredAnswer[];
  draft?: GuestReply;
}

interface StoredSubmission {
  securePayload: string;
  answers: string;
  submittedAt: Date | null;
}

function plainAnswers(json: string): StoredAnswer[] {
  try {
    const parsed: unknown = JSON.parse(json);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Throws when the stored payload cannot be decrypted. */
function readPayload(submission: StoredSubmission): StoredPayload {
  const payload = submission.securePayload ? decryptGuestData<StoredPayload>(submission.securePayload) : {};
  return { ...payload, travelers: payload.travelers ?? [], customAnswers: payload.customAnswers ?? plainAnswers(submission.answers) };
}

function replyOf(payload: StoredPayload, questions: GuestQuestion[]): GuestReply {
  const answers = Object.fromEntries((payload.customAnswers ?? []).map((answer) => [answer.fieldId, answer.value]));
  return readReply({ arrival: payload.expectedArrivalTime, departure: payload.expectedDepartureTime, answers }, questions);
}

/** What the guest has sent, and what to fill the form with. */
export function readSubmission(submission: StoredSubmission, questions: GuestQuestion[]): { sent: GuestReply | null; reply: GuestReply } {
  const payload = readPayload(submission);
  const stored = replyOf(payload, questions);
  return { sent: submission.submittedAt ? stored : null, reply: payload.draft ? readReply(payload.draft, questions) : stored };
}

/** Saves unfinished answers next to the sent ones, which the host keeps seeing until the guest sends again. */
export function withDraft(submission: StoredSubmission, draft: GuestReply): string {
  return encryptGuestData(submission.submittedAt ? { ...readPayload(submission), draft } : { version: 2, travelers: [], customAnswers: [], draft });
}

export function withReply(submission: StoredSubmission, questions: GuestQuestion[], reply: GuestReply): { securePayload: string; hasTravelers: boolean } {
  const earlier: StoredPayload = submission.submittedAt ? readPayload(submission) : { travelers: [] };
  delete earlier.draft;
  const customAnswers: StoredAnswer[] = questions.map(({ id, type, label }) => {
    const value = reply.answers[id];
    return { fieldId: id, type, label, value: isEmpty(value) ? null : typeof value === "string" ? value.trim() : value };
  });
  return {
    securePayload: encryptGuestData({
      version: 2,
      ...earlier,
      expectedArrivalTime: reply.arrival,
      expectedDepartureTime: reply.departure,
      customAnswers,
    }),
    hasTravelers: Boolean(earlier.travelers?.length),
  };
}

/** The answers as the host reads them: both times first, then the host's own questions. */
export function hostAnswers(
  payload: { expectedArrivalTime?: string; expectedDepartureTime?: string; customAnswers?: StoredAnswer[] } | null,
  legacy: StoredAnswer[],
  words: { arrival: string; departure: string; unknown: string },
): StoredAnswer[] {
  const time = (fieldId: string, label: string, value?: string): StoredAnswer[] =>
    value ? [{ fieldId, type: "time", label, value: value === UNKNOWN_TIME ? words.unknown : value }] : [];
  return [
    ...time("expected-arrival", words.arrival, payload?.expectedArrivalTime),
    ...time("expected-departure", words.departure, payload?.expectedDepartureTime),
    ...(payload?.customAnswers ?? legacy),
  ];
}
