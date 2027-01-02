"use client";

import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Headline } from "@/components/site/accent";
import { CodeInput, EMAIL_PATTERN, NewPassword, passwordProblem, ResendCode, retryAfter, useCountdown, useShake } from "@/components/site/auth-fields";
import { House } from "@/components/site/house";
import { HousedPage } from "@/components/site/housed-page";
import { AUTH_COPY } from "@/lib/i18n/auth-copy";
import { useI18n } from "@/lib/i18n/context";
import { passwordIssue } from "@/lib/security/password-strength";

const CODE_PROBLEMS = { expired: "codeOld", attempts: "codeAttempts", wrong: "codeWrong" } as const;
const RESEND_SECONDS = 30;
const LOCK_OPENS_MS = 1300;

type Field = "email" | "code" | "password";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="editorial site housed" />}>
      <ResetPassword />
    </Suspense>
  );
}

function post(url: string, body: object): Promise<Response> {
  return fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
}

function Padlock() {
  return (
    <g className="lk">
      <path className="sh" d="M240 91v-8a10 10 0 0 1 20 0v8" />
      <rect x="234" y="90" width="32" height="23" rx="5" />
      <path className="kh" d="M250 98v7" />
    </g>
  );
}

function ResetPassword() {
  const { locale } = useI18n();
  const t = AUTH_COPY[locale];
  const [step, setStep] = useState<"email" | "code" | "done">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<{ field?: Field; text: string } | null>(null);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [opening, setOpening] = useState(false);
  const [wait, startWait] = useCountdown();
  const [limit, startLimit] = useCountdown();
  const [shake, shakeNow] = useShake();
  const signIn = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!opening) return;
    const timer = setTimeout(() => setStep("done"), LOCK_OPENS_MS);
    return () => clearTimeout(timer);
  }, [opening]);

  useEffect(() => {
    if (step === "done") signIn.current?.focus();
  }, [step]);

  const issue = passwordIssue(password, email);
  const fail = (text: string, field?: Field) => {
    setError({ text, field });
    setNotice("");
    shakeNow();
    if (field) document.getElementById(field)?.focus();
  };

  const sendCode = async (): Promise<boolean> => {
    setBusy(true);
    setError(null);
    try {
      const response = await post("/api/auth/forgot-password", { email });
      if (response.ok) {
        setCode("");
        startWait(RESEND_SECONDS);
        return true;
      }
      if (response.status === 429) {
        startLimit(retryAfter(response));
        shakeNow();
      } else fail(t.serverError);
    } catch {
      fail(t.offline);
    } finally {
      setBusy(false);
    }
    return false;
  };

  const submitEmail = async (event: FormEvent) => {
    event.preventDefault();
    if (busy || limit) return;
    if (!EMAIL_PATTERN.test(email.trim())) return fail(email.trim() ? t.emailTypo : t.emailEmpty, "email");
    if (await sendCode()) setStep("code");
  };

  const submitPassword = async (event: FormEvent) => {
    event.preventDefault();
    if (busy || opening) return;
    if (code.length < 6) return fail(t.codeShort, "code");
    if (issue) return fail(passwordProblem(issue, t), "password");
    setBusy(true);
    setError(null);
    try {
      const response = await post("/api/auth/reset-password", { email, code, newPassword: password });
      if (response.ok) {
        setNotice("");
        return setOpening(true);
      }
      if (response.status === 429) return fail(t.wait(`0:${String(retryAfter(response)).padStart(2, "0")}`));
      const reason = ((await response.json().catch(() => ({}))) as { reason?: keyof typeof CODE_PROBLEMS }).reason;
      if (!reason) return fail(t.serverError);
      setCode("");
      if (reason !== "wrong") startWait(0);
      fail(t[CODE_PROBLEMS[reason]], "code");
    } catch {
      fail(t.offline);
    } finally {
      setBusy(false);
    }
  };

  return (
    <HousedPage softLocaleSwitch>
      <House window={<><path className="cur l" d="M220 60h31v64h-31z" /><path className="cur r" d="M249 60h31v64h-31z" /><Padlock /></>} state={`walls roofed ${opening ? "opened lit" : "locked"}${step === "done" ? " smoking" : ""}`}>
        {step === "email" && (
          <form className={`body ${shake}`} onSubmit={submitEmail} noValidate>
            <h1><Headline text={t.reset.title} /></h1>
            <p className="sub gap">{t.reset.sub}</p>
            <div className="lab"><label htmlFor="email">{t.email}</label></div>
            <div className={`fld${error?.field === "email" ? " er" : ""}`}>
              <input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => { setEmail(event.target.value); setError(null); }} />
            </div>
            {error && <p className="msg er" role="alert">{error.text}</p>}
            {limit && <p className="msg er" role="alert">{t.reset.limit(limit)}</p>}
            <button className="btn pri" type="submit"><span className="tx">{busy ? t.sendingCode : t.sendCode}</span></button>
          </form>
        )}
        {step === "code" && (
          <form className={`body ${shake}`} onSubmit={submitPassword} noValidate>
            <h1><Headline text={t.reset.newTitle} /></h1>
            <p className="sub gap">
              {t.reset.newSub[0]}<b>{email}</b>{t.reset.newSub[1]}{" "}
              <button type="button" className="lnk inline" onClick={() => { setStep("email"); setError(null); setNotice(""); setPassword(""); }}><span className="tx">{t.reset.change}</span></button>
            </p>
            <div className="lab"><label htmlFor="code">{t.codeLabel}</label><span>{t.reset.life}</span></div>
            <CodeInput
              value={code}
              invalid={error?.field === "code"}
              done={opening}
              onChange={(value) => {
                setCode(value);
                setError(null);
                setNotice("");
                if (value.length === 6 && issue) document.getElementById("password")?.focus();
              }}
            />
            <NewPassword t={t} label={t.reset.newPassword} value={password} issue={issue} invalid={error?.field === "password"} onChange={(event) => { setPassword(event.target.value); setError(null); }} />
            {error && <p className="msg er" role="alert">{error.text}</p>}
            {limit && <p className="msg er" role="alert">{t.reset.limit(limit)}</p>}
            {notice && <p className="msg" role="status">{notice}</p>}
            <button className="btn pri" type="submit" aria-busy={opening}><span className="tx">{opening ? t.reset.busy : t.reset.submit}</span></button>
            <p className="re">{t.codeSpam}</p>
            <ResendCode t={t} wait={wait || limit} hidden={opening} onResend={async () => { if (await sendCode()) setNotice(t.codeResent); }} />
          </form>
        )}
        {step === "done" && (
          <div className="body cz">
            <h1><Headline text={t.reset.doneTitle} /></h1>
            <p className="sub" role="status">{t.reset.doneSub}</p>
            <Link ref={signIn} className="btn pri" href="/login"><span className="tx">{t.reset.link}</span></Link>
          </div>
        )}
      </House>
      <div className={`join${step === "done" ? " off" : ""}`}>
        <span><span className="tx">{t.reset.ask}</span><Link href="/login"><span className="tx">{t.reset.link}</span></Link></span>
      </div>
    </HousedPage>
  );
}
