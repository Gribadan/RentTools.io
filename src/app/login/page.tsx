"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { GoogleOneTap } from "@/components/google-one-tap";
import { GoogleSignInButton } from "@/components/google-sign-in-button";
import { Headline } from "@/components/site/accent";
import { PasswordInput, retryAfter, safeNext, useCountdown, useShake } from "@/components/site/auth-fields";
import { House } from "@/components/site/house";
import { HousedPage } from "@/components/site/housed-page";
import { AUTH_COPY } from "@/lib/i18n/auth-copy";
import { useI18n } from "@/lib/i18n/context";

type Problem = "emailEmpty" | "passwordEmpty" | "wrong" | "suspended" | "googleError" | "offline" | "serverError";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="editorial site housed" />}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const carried = next === "/dashboard" ? undefined : next;
  const { locale } = useI18n();
  const t = AUTH_COPY[locale];
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [problem, setProblem] = useState<Problem | null>(null);
  const [wait, startWait] = useCountdown();
  const [shake, shakeNow] = useShake();
  const [peeking, setPeeking] = useState(false);
  const [typing, setTyping] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [step, setStep] = useState<"form" | "sending" | "home">("form");

  useEffect(() => {
    const code = params.get("error");
    if (!code || code === "access_denied") return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- The address bar reports a failed Google sign-in once, on arrival.
    setProblem(code === "account_suspended" ? "suspended" : "googleError");
  }, [params]);

  const fail = (reason: Problem) => {
    setProblem(reason);
    setStep("form");
    shakeNow();
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (step !== "form" || wait) return;
    if (!username.trim()) return fail("emailEmpty");
    if (!password) return fail("passwordEmpty");
    setProblem(null);
    setStep("sending");
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (response.status === 429) {
        startWait(retryAfter(response));
        setStep("form");
        return shakeNow();
      }
      if (!response.ok) return fail(response.status === 403 ? "suspended" : response.status < 500 ? "wrong" : "serverError");
      setStep("home");
      router.push(next);
      router.refresh();
    } catch {
      fail("offline");
    }
  };

  const home = step === "home";
  const tip = /[а-яё]/i.test(password) ? t.cyrillic : capsLock ? t.capsLock : "";
  const message = problem && problem !== "wrong" ? { ...t, ...t.login }[problem] : "";
  return (
    <HousedPage softLocaleSwitch className={home ? "arrived" : ""}>
      <GoogleOneTap next={carried} />
      <House state={`walls roofed smoking${username.trim() || home ? " lit" : ""}${typing && !peeking && !home ? " shut" : ""}`}>
        <form className={`body ${shake}${problem ? " bad" : ""}`} onSubmit={submit} noValidate>
          <h1><Headline text={t.login.title} /></h1>
          <p className="sub">{next.startsWith("/invite/") ? t.login.subInvite : t.login.sub}</p>
          <GoogleSignInButton next={carried} label={t.login.google} divider={t.or} />
          <div className="lab"><label htmlFor="username">{t.email}</label></div>
          <div className="fld">
            {/* text, not email: accounts made before the email switch sign in with a username */}
            <input
              id="username"
              type="text"
              inputMode="email"
              autoComplete="username"
              autoCapitalize="none"
              placeholder="you@example.com"
              value={username}
              onChange={(event) => { setUsername(event.target.value); setProblem(null); }}
            />
          </div>
          <div className="lab">
            <label htmlFor="password">{t.password}</label>
            <Link href="/reset-password">{t.login.forgot}</Link>
          </div>
          <PasswordInput
            t={t}
            id="password"
            autoComplete="current-password"
            placeholder={t.login.passwordPlaceholder}
            value={password}
            onPeek={setPeeking}
            onChange={(event) => { setPassword(event.target.value); setProblem(null); }}
            onFocus={() => setTyping(true)}
            onBlur={() => { setTyping(false); setCapsLock(false); }}
            onKeyUp={(event) => setCapsLock(event.getModifierState("CapsLock"))}
          />
          {tip && <p className="msg" role="status">{tip}</p>}
          {wait && <p className="msg er" role="alert">{t.wait(wait)}</p>}
          {message && <p className="msg er" role="alert">{message}</p>}
          {problem === "wrong" && (
            <p className="msg er" role="alert">{t.login.wrong[0]}<Link href="/reset-password">{t.login.wrong[1]}</Link>{t.login.wrong[2]}</p>
          )}
          <button className="btn pri" type="submit" aria-busy={home}><span className="tx">{home ? t.login.busy : t.login.submit}</span></button>
        </form>
      </House>
      <div className="join">
        <span>
          <span className="tx">{t.login.ask}</span>
          {/* nofollow only with ?next=: those are endless variants of one page */}
          <Link href={carried ? `/signup?next=${encodeURIComponent(next)}` : "/signup"} rel={carried ? "nofollow" : undefined}><span className="tx">{t.login.link}</span></Link>
        </span>
      </div>
    </HousedPage>
  );
}
