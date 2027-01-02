"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { GoogleSignInButton } from "@/components/google-sign-in-button";
import { Headline } from "@/components/site/accent";
import { CodeInput, EMAIL_PATTERN, NewPassword, passwordProblem, ResendCode, retryAfter, safeNext, useCountdown, useShake } from "@/components/site/auth-fields";
import { House } from "@/components/site/house";
import { HousedPage } from "@/components/site/housed-page";
import { AUTH_COPY, type AuthCopy } from "@/lib/i18n/auth-copy";
import { useI18n } from "@/lib/i18n/context";
import { passwordIssue } from "@/lib/security/password-strength";

const CODE_PROBLEMS = { expired: "codeOld", attempts: "codeAttempts", wrong: "codeWrong" } as const;
const RESEND_SECONDS = 30;

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="editorial site housed" />}>
      <Signup />
    </Suspense>
  );
}

function post(url: string, body: object): Promise<Response> {
  return fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
}

function Signup() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const carried = next === "/dashboard" ? undefined : next;
  const { locale } = useI18n();
  const t = AUTH_COPY[locale];
  const [step, setStep] = useState<"form" | "code" | "closed">("form");
  const [supportEmail, setSupportEmail] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<{ field?: "email" | "password"; text: string } | null>(null);
  const [taken, setTaken] = useState(false);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [typing, setTyping] = useState(false);
  const [peeking, setPeeking] = useState(false);
  const [wait, startWait] = useCountdown();
  const [shake, shakeNow] = useShake();

  useEffect(() => {
    let cancelled = false;
    fetch("/api/site-config")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { signup_enabled?: boolean; support_email?: string } | null) => {
        if (cancelled) return;
        setSupportEmail(data?.support_email ?? "");
        if (data?.signup_enabled === false) setStep("closed");
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const emailOk = EMAIL_PATTERN.test(email.trim());
  const issue = passwordIssue(password, email);

  const fail = (text: string, field?: "email" | "password") => {
    setError({ text, field });
    setNotice("");
    shakeNow();
  };

  const sendCode = async (): Promise<boolean> => {
    setBusy(true);
    setError(null);
    try {
      const response = await post("/api/auth/signup", { email, password });
      if (response.ok) {
        setCode("");
        startWait(RESEND_SECONDS);
        return true;
      }
      if (response.status === 409) {
        setTaken(true);
        setStep("form");
        shakeNow();
      } else if (response.status === 403) setStep("closed");
      else if (response.status === 429) fail(t.wait(`0:${String(retryAfter(response)).padStart(2, "0")}`));
      else fail(response.status === 502 ? t.signup.mailFailed : t.serverError);
    } catch {
      fail(t.offline);
    } finally {
      setBusy(false);
    }
    return false;
  };

  const submitForm = async (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    setTaken(false);
    if (!email.trim()) return fail(t.emailEmpty, "email");
    if (!emailOk) return fail(t.emailTypo, "email");
    if (issue) return fail(passwordProblem(issue, t), "password");
    if (await sendCode()) setStep("code");
  };

  const verify = async (value: string) => {
    if (busy || done) return;
    if (value.length < 6) return fail(t.codeShort);
    setBusy(true);
    setError(null);
    try {
      const response = await post("/api/auth/verify-email", { email, code: value });
      if (response.ok) {
        setDone(true);
        setNotice("");
        router.push(next);
        return router.refresh();
      }
      if (response.status === 409) {
        setTaken(true);
        return setStep("form");
      }
      if (response.status === 429) return fail(t.wait(`0:${String(retryAfter(response)).padStart(2, "0")}`));
      const reason = ((await response.json().catch(() => ({}))) as { reason?: keyof typeof CODE_PROBLEMS }).reason;
      setCode("");
      if (reason && reason !== "wrong") startWait(0);
      fail(reason ? t[CODE_PROBLEMS[reason]] : t.serverError);
    } catch {
      fail(t.offline);
    } finally {
      setBusy(false);
    }
  };

  const built = step === "code";
  const walls = built || emailOk || step === "closed";
  const roofed = built || (emailOk && !issue) || step === "closed";
  return (
    <HousedPage softLocaleSwitch className={done ? "arrived" : ""}>
      <House plan state={`${walls ? "walls" : ""}${roofed ? " roofed" : ""}${built ? " smoking" : ""}${done ? " lit" : ""}${typing && walls && !built && !peeking ? " shut" : ""}`}>
        {step === "closed" && <Closed t={t} supportEmail={supportEmail} />}
        {step === "form" && (
          <form className={`body ${shake}`} onSubmit={submitForm} noValidate>
            <h1><Headline text={t.signup.title} /></h1>
            <p className="sub">{params.get("from") === "onboard" ? t.signup.subOnboard : t.signup.sub}</p>
            <GoogleSignInButton next={carried} label={t.signup.google} divider={t.or} />
            <div className="lab"><label htmlFor="email">{t.email}</label></div>
            <div className={`fld${taken || error?.field === "email" ? " er" : ""}`}>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => { setEmail(event.target.value); setError(null); setTaken(false); }}
              />
            </div>
            <NewPassword
              t={t}
              label={t.password}
              value={password}
              issue={issue}
              invalid={error?.field === "password"}
              onPeek={setPeeking}
              onChange={(event) => { setPassword(event.target.value); setError(null); }}
              onFocus={() => setTyping(true)}
              onBlur={() => setTyping(false)}
            />
            {error && <p className="msg er" role="alert">{error.text}</p>}
            {taken && (
              <p className="msg er" role="alert">
                {t.signup.taken[0]}<Link href="/login">{t.signup.taken[1]}</Link>{t.signup.taken[2]}<Link href="/reset-password">{t.signup.taken[3]}</Link>{t.signup.taken[4]}
              </p>
            )}
            <button className="btn pri" type="submit"><span className="tx">{busy ? t.sendingCode : t.sendCode}</span></button>
          </form>
        )}
        {built && (
          <form className={`body ${shake}`} onSubmit={(event) => { event.preventDefault(); void verify(code); }} noValidate>
            <h1><Headline text={t.signup.checkTitle} /></h1>
            <p className="sub">
              {t.signup.checkSub} <b>{email}</b><br />
              <button type="button" className="lnk" onClick={() => { setStep("form"); setError(null); setNotice(""); }}><span className="tx">{t.signup.change}</span></button>
            </p>
            <label className="cl" htmlFor="code">{t.codeLabel}</label>
            <CodeInput
              value={code}
              invalid={Boolean(error)}
              done={done}
              onChange={(value) => {
                setCode(value);
                setError(null);
                setNotice("");
                if (value.length === 6) void verify(value);
              }}
            />
            {error && <p className="msg er ce" role="alert">{error.text}</p>}
            {notice && <p className="msg ce" role="status">{notice}</p>}
            <button className="btn pri" type="submit" aria-busy={done}><span className="tx">{done ? t.signup.busy : t.signup.submit}</span></button>
            <p className="re">{t.codeLife}<br />{t.codeSpam}</p>
            <ResendCode t={t} wait={wait} hidden={done} onResend={async () => { if (await sendCode()) setNotice(t.codeResent); }} />
          </form>
        )}
      </House>
      <div className="join">
        <span>
          <span className="tx">{t.signup.ask}</span>
          {/* nofollow only with ?next=: those are endless variants of one page */}
          <Link href={carried ? `/login?next=${encodeURIComponent(next)}` : "/login"} rel={carried ? "nofollow" : undefined}><span className="tx">{t.signup.link}</span></Link>
        </span>
      </div>
    </HousedPage>
  );
}

function Closed({ t, supportEmail }: { t: AuthCopy; supportEmail: string }) {
  return (
    <div className="body cz">
      <h1><Headline text={t.signup.closedTitle} /></h1>
      <p className="sub" role="status">{t.signup.closedSub}</p>
      <a className="btn pri" href={`mailto:${supportEmail || "support@renttools.io"}`}><span className="tx">{t.signup.closedWrite}</span></a>
      <p className="re">{t.signup.closedDemo[0]}<Link href="/onboard">{t.signup.closedDemo[1]}</Link></p>
    </div>
  );
}
