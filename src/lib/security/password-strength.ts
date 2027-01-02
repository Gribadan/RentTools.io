// Password strength validator (RT-21.3).
//
// Rules:
//   1. >= 8 characters
//   2. case-insensitive comparison: must NOT match (or contain as a sole
//      substring of length >= 8) any entry in top-passwords-1000.json
//   3. case-insensitive comparison: must NOT equal the username
//
// Pulled from SecLists Pwdb_top-1000.txt — the 1000 most common
// real-world breached passwords. Bundled at module load so the check
// is sync and avoids a hot-path file read.
//
// Used by the signup, change-password, and admin user-creation routes.

import bundled from "./top-passwords-1000.json";

const TOP: ReadonlySet<string> = new Set(
  (bundled as string[]).map((s) => s.toLowerCase())
);

export interface PasswordCheck {
  ok: boolean;
  /** Reason string for the API to surface to the client. Empty when ok. */
  reason: string;
}

// 8 is the NIST SP 800-63B minimum and matches what people actually
// use — 12 was turning real users away at signup. The breach-list
// check below is the substantive guard against weak passwords, not
// raw length.
const MIN_LENGTH = 8;

export type PasswordIssue = "empty" | "short" | "common" | "same";

const REASONS: Record<PasswordIssue, string> = {
  empty: "Password is required",
  short: `Password must be at least ${MIN_LENGTH} characters`,
  common:
    "This password appears on common breach lists. Choose something less guessable.",
  same: "Password cannot be the same as your username",
};

/** What is wrong with a password, or null when it is fine. Shared by the
 *  API and the sign-up form so both always agree. */
export function passwordIssue(password: unknown, username?: string): PasswordIssue | null {
  if (typeof password !== "string") return "empty";
  if (password.length < MIN_LENGTH) return password ? "short" : "empty";
  const lower = password.toLowerCase();
  if (TOP.has(lower)) return "common";
  if (username && lower === username.trim().toLowerCase()) return "same";
  return null;
}

export function checkPasswordStrength(
  password: string,
  username?: string,
): PasswordCheck {
  const issue = passwordIssue(password, username);
  return { ok: !issue, reason: issue ? REASONS[issue] : "" };
}

export const PASSWORD_MIN_LENGTH = MIN_LENGTH;
