"use client";

import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Headline } from "@/components/site/accent";
import { House } from "@/components/site/house";
import { HousedPage } from "@/components/site/housed-page";
import { useI18n } from "@/lib/i18n/context";
import { useSession } from "@/lib/session-context";
import { INVITE_COPY, type Ability, type Outcome } from "./copy";

const API = "/api/property-manager-invites/accept";
const DAY_MS = 24 * 60 * 60 * 1000;
const ABILITIES: [Ability, string][] = [["calendar", "a"], ["bookings", "b"], ["sync", "v"], ["cleaning", "w"]];

interface Invite {
  propertyId: number;
  propertyName: string;
  invitedBy: string;
  expiresAt: string;
}

type Preview = ({ status: "valid" | "already_accepted" | "own" } & Invite) | { status: "not_found" | "revoked" | "expired" | "used" };
type View = "loading" | "offer" | Outcome;

const VIEWS: Record<Preview["status"], View> = {
  valid: "offer", already_accepted: "already", own: "own", not_found: "lost", revoked: "revoked", expired: "expired", used: "used",
};

export default function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params);
  const session = useSession();
  const { locale } = useI18n();
  const t = INVITE_COPY[locale];
  const [view, setView] = useState<View>("loading");
  const [invite, setInvite] = useState<Invite | null>(null);
  const [daysLeft, setDaysLeft] = useState(0);
  const [picked, setPicked] = useState<Ability | null>(null);
  const [accepting, setAccepting] = useState(false);
  const [failed, setFailed] = useState(false);
  const signInUrl = `/login?next=${encodeURIComponent(`/invite/${token}`)}`;

  const open = useCallback(async () => {
    try {
      const response = await fetch(`${API}?token=${encodeURIComponent(token)}`);
      if (response.status === 401) return window.location.replace(signInUrl);
      if (!response.ok) return setView("broken");
      const preview = (await response.json()) as Preview;
      if ("propertyId" in preview) {
        setInvite(preview);
        setDaysLeft(Math.max(1, Math.ceil((Date.parse(preview.expiresAt) - Date.now()) / DAY_MS)));
      }
      setView(VIEWS[preview.status] ?? "broken");
    } catch {
      setView("broken");
    }
  }, [token, signInUrl]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- The invitation is only known to the server; state changes after the answer.
    void open();
  }, [open]);

  const accept = async () => {
    if (accepting) return;
    setAccepting(true);
    setFailed(false);
    try {
      const response = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token }) });
      if (response.ok) setView("done");
      else if (response.status === 401) window.location.replace(signInUrl);
      // the invitation changed while it was on screen: ask the server what happened to it
      else if (response.status < 500) await open();
      else setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setAccepting(false);
    }
  };

  const switchAccount = async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => undefined);
    // a full load, because the session of the page belongs to the previous account
    window.location.replace(signInUrl);
  };

  const welcome = view === "offer" || view === "done" || view === "already" || view === "own";
  const together = accepting || view === "done" || view === "already";
  const people = (
    <>
      {["m1", "m2"].map((name) => (
        <g key={name} className={name}><circle cy="-7" r="8.5" /><path d="M-16 24v-4a16 15 0 0 1 32 0v4z" /></g>
      ))}
      <path className="cur l" d="M220 60h31v64h-31z" />
      <path className="cur r" d="M249 60h31v64h-31z" />
    </>
  );
  return (
    <HousedPage softLocaleSwitch>
      <House window={people} state={`walls roofed guests${welcome ? " smoking lit" : " out"}${together ? " both" : ""}`}>
        {view === "loading" && (
          <div className="body ld">
            <h1>{t.loading}</h1>
            <div className="sk" aria-hidden="true"><i /><i /><i /><i /></div>
            <p className="sub" role="status">{t.loadingText}</p>
          </div>
        )}
        {view === "offer" && invite && (
          <div className="body">
            <h1><Headline text={t.title} /></h1>
            <p className="sub"><b>{invite.invitedBy}</b> {t.invites} <b>{invite.propertyName}</b>.</p>
            <p className="cap1">{t.can}</p>
            <div className="can" role="group" aria-label={t.can}>
              {ABILITIES.map(([ability, colour]) => (
                <button key={ability} type="button" className={colour} aria-pressed={picked === ability} onClick={() => setPicked(picked === ability ? null : ability)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>
                  <span className="tx">{t.abilities[ability][0]}</span>
                </button>
              ))}
            </div>
            <p className="no" role="status">{picked ? t.abilities[picked][1] : t.ownerOnly}</p>
            {failed && <p className="msg er" role="alert">{t.failed}</p>}
            <button type="button" className="btn pri" aria-busy={accepting} onClick={accept}><span className="tx">{accepting ? t.accepting : t.accept}</span></button>
            <Link className="goo" href="/dashboard"><span className="tx">{t.later}</span></Link>
            <p className="re">{t.daysLeft(daysLeft)}</p>
          </div>
        )}
        {view !== "loading" && view !== "offer" && (
          <div className="body cz">
            <h1><Headline text={t.outcomes[view].title} /></h1>
            <p className="sub" role="status">{t.outcomes[view].text(invite?.propertyName ?? "")}</p>
            {t.outcomes[view].hint && <p className="hint">{t.outcomes[view].hint}</p>}
            {view === "own" && <CopyLink label={t.copyLink} done={t.copied} />}
            {view === "broken" && <button type="button" className="btn pri" onClick={() => { setView("loading"); void open(); }}><span className="tx">{t.retry}</span></button>}
            {view === "done" || view === "already" ? (
              <Link className="btn pri" autoFocus href={`/dashboard?property=${invite?.propertyId}`}><span className="tx">{t.openProperty}</span></Link>
            ) : (
              <Link className="goo" href="/dashboard"><span className="tx">{t.openPanel}</span></Link>
            )}
          </div>
        )}
      </House>
      <div className={`join${view === "loading" || !session ? " off" : ""}`}>
        <span>
          <span className="tx who"><span className="wd">{t.signedInAs} </span>{session?.username}</span>
          <button type="button" onClick={switchAccount}><span className="tx">{t.switchAccount}</span></button>
        </span>
      </div>
    </HousedPage>
  );
}

function CopyLink({ label, done }: { label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Without clipboard access the address bar still has the link.
    }
  };
  return <button type="button" className="btn pri" onClick={copy}><span className="tx">{copied ? done : label}</span></button>;
}
