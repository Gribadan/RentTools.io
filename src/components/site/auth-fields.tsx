"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import type { AuthCopy } from "@/lib/i18n/auth-copy";
import type { PasswordIssue } from "@/lib/security/password-strength";

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface PasswordInputProps extends ComponentProps<"input"> {
  t: AuthCopy;
  invalid?: boolean;
  onPeek?: (shown: boolean) => void;
}

export function PasswordInput({ t, invalid, onPeek, ...rest }: PasswordInputProps) {
  const [shown, setShown] = useState(false);
  return (
    <div className={`fld pw${invalid ? " er" : ""}`}>
      <input {...rest} type={shown ? "text" : "password"} aria-invalid={invalid || undefined} />
      <button
        type="button"
        className="eye"
        aria-label={shown ? t.hidePassword : t.showPassword}
        onClick={() => {
          setShown(!shown);
          onPeek?.(!shown);
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
          <circle cx="12" cy="12" r="3" />
          {!shown && <path d="M4 20 20 4" />}
        </svg>
      </button>
    </div>
  );
}

const HINTS = { empty: "hintStart", common: "hintCommon", same: "hintSame" } as const;
const PROBLEMS = { empty: "passwordEmpty", short: "passwordShort", common: "passwordCommon", same: "passwordSame" } as const;

export function passwordProblem(issue: PasswordIssue, t: AuthCopy): string {
  return t[PROBLEMS[issue]];
}

interface NewPasswordProps extends Omit<PasswordInputProps, "value" | "id"> {
  label: string;
  value: string;
  issue: PasswordIssue | null;
}

/** New password with a live hint and eight bricks that fill up. */
export function NewPassword({ label, value, issue, t, ...rest }: NewPasswordProps) {
  const hint = issue === "short" ? t.hintLeft(8 - value.length) : issue ? t[HINTS[issue]] : /[а-яё]/i.test(value) ? t.hintCyrillic : t.hintOk;
  const tone = !issue ? "ok" : issue === "common" || issue === "same" ? "weak" : "";
  return (
    <>
      <div className="lab">
        <label htmlFor="password">{label}</label>
        <span id="password-hint" role="status" className={tone}>{hint}</span>
      </div>
      <PasswordInput {...rest} t={t} id="password" value={value} autoComplete="new-password" aria-describedby="password-hint" placeholder={t.passwordNew} />
      <div className={`meter${issue ? "" : " full"}`} aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => <i key={index} />)}
        <b style={{ width: value ? `calc(${Math.min(8, value.length) * 12.5}% + 2px)` : 0 }} />
      </div>
    </>
  );
}

interface CodeInputProps {
  value: string;
  invalid: boolean;
  done: boolean;
  onChange: (code: string) => void;
}

/** Six digits drawn as one booking bar that grows with every digit. */
export function CodeInput({ value, invalid, done, onChange }: CodeInputProps) {
  const [focused, setFocused] = useState(false);
  return (
    <div className={`cd${done ? " done" : focused ? " on" : ""}${invalid ? " er" : ""}`}>
      <div className="cg" aria-hidden="true">{Array.from({ length: 6 }, (_, index) => <i key={index} />)}</div>
      <b className="cb" aria-hidden="true" style={{ width: value ? `calc((100% - 10px) * ${value.length / 6})` : 0 }} />
      <div className="cn" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <i key={index} className={focused && index === value.length ? "caret" : undefined}>{value[index]}</i>
        ))}
      </div>
      <input
        id="code"
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        autoFocus
        readOnly={done}
        aria-invalid={invalid || undefined}
        value={value}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(event) => onChange(event.target.value.replace(/\D/g, "").slice(0, 6))}
      />
    </div>
  );
}

/** Seconds left as "0:42"; empty when the wait is over. */
export function useCountdown(): [string, (seconds: number) => void] {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (left <= 0) return;
    const timer = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(timer);
  }, [left]);
  return [left > 0 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "", setLeft];
}

/** Class that restarts the "no" shake on every failed try. */
export function useShake(): [string, () => void] {
  const count = useRef(0);
  const [name, setName] = useState("");
  return [name, () => setName(`shake${++count.current % 2}`)];
}

export function ResendCode({ t, wait, hidden, onResend }: { t: AuthCopy; wait: string; hidden: boolean; onResend: () => void }) {
  return (
    <div className="rs">
      {!hidden && (wait ? <span>{t.codeResendIn(wait)}</span> : (
        <button type="button" className="lnk" onClick={onResend}><span className="tx">{t.codeResend}</span></button>
      ))}
    </div>
  );
}

export function retryAfter(response: Response): number {
  return Number(response.headers.get("Retry-After")) || 60;
}

/** Same-origin path to open after signing in; anything else falls back to the dashboard. */
export function safeNext(raw: string | null): string {
  return raw && raw.startsWith("/") && !raw.startsWith("//") && !raw.startsWith("/\\") ? raw : "/dashboard";
}
