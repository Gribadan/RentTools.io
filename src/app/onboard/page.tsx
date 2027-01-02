"use client";

import "@/styles/onboard.css";
import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MarketingHeader } from "@/components/marketing-header";
import { useI18n } from "@/lib/i18n/context";
import { localePath } from "@/lib/i18n/alternates";
import { ONBOARD_COPY } from "./copy";
import { isConnected, type Row } from "./draft";
import { PlatformRow } from "./platform-row";
import { useDraft } from "./use-draft";

const feedUrl = (slug: string, platform: string) => `${window.location.origin}/api/calendar/feed/${slug}/for-${platform}.ics`;

export default function OnboardPage() {
  const router = useRouter();
  const { locale } = useI18n();
  const t = ONBOARD_COPY[locale];
  const draft = useDraft();
  const [copied, setCopied] = useState<string | null>(null);
  const [submit, setSubmit] = useState<"idle" | "busy" | "failed">("idle");
  const nameField = useRef<HTMLInputElement>(null);

  const named = Boolean(draft.name.trim());
  const connected = draft.rows.filter(isConnected);
  const good = connected.filter((row) => row.state === "valid");
  const [start, accent, end] = t.title.split("*");

  const copyFeed = async (row: Row) => {
    if (!draft.feedSlug) return;
    try {
      await navigator.clipboard.writeText(feedUrl(draft.feedSlug, row.platform));
    } catch {
      return;
    }
    setCopied(row.id);
    setTimeout(() => setCopied((id) => (id === row.id ? null : id)), 1500);
  };

  const finish = async () => {
    if (submit === "busy") return;
    setSubmit("busy");
    if (!(await draft.save())) return setSubmit("failed");
    router.push("/signup?from=onboard");
  };

  return (
    <div className="editorial site onboard" data-loading={draft.ready ? undefined : ""}>
      <MarketingHeader />
      <main>
        <fieldset className="in" disabled={!draft.ready}>
          <div className="hi">
            <div>
              <h1>{start}<em>{accent}</em>{end}</h1>
              <p>{t.lead}</p>
            </div>
            <div className="nm">
              <label htmlFor="property-name"><span className="num" aria-hidden="true">1</span>{t.name}</label>
              <input id="property-name" ref={nameField} placeholder={t.namePlaceholder} maxLength={200} autoComplete="off" value={draft.name} onChange={(event) => draft.setName(event.target.value)} />
            </div>
          </div>
          <h2 className="s2h"><span className="num" aria-hidden="true">2</span>{t.connect}</h2>
          <div className="board">
            {draft.rows.map((row) => (
              <PlatformRow
                key={row.id} row={row} t={t} named={named} copied={copied === row.id}
                feed={draft.feedSlug ? feedUrl(draft.feedSlug, row.platform) : null}
                onUrl={(url) => draft.setUrl(row, url)}
                onCheck={() => void draft.check(row.id, row.url)}
                onName={(name) => draft.setPlatformName(row, name)}
                onPatch={(patch) => draft.patch(row.id, patch)}
                onPaint={(swatch) => draft.paint(row.id, swatch)}
                onCopy={() => void copyFeed(row)}
                onRemove={() => draft.remove(row)}
                onNameProperty={() => nameField.current?.focus()}
              />
            ))}
            <div className="sum">
              <p role="status">{good.length > 1 ? t.story.many : good.length ? t.story.one : t.story.none}</p>
              <button className="plain" type="button" onClick={draft.add}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                <span className="tx">{t.add}</span>
              </button>
            </div>
          </div>
          <div className="fin">
            <div>
              <h2 className="s2h"><span className="num" aria-hidden="true">3</span>{t.account}</h2>
              <p className="lead">{!connected.length ? t.finish.none : t.finish[good.length < connected.length ? "some" : "all"](good.length, connected.length)}</p>
            </div>
            <div className="fa">
              {submit === "failed" && <p className="msg bad" role="alert">{t.saveFailed}</p>}
              <button className="btn pri" type="button" aria-busy={submit === "busy"} onClick={finish}><span className="tx">{submit === "busy" ? t.saving : t.submit}</span></button>
              <p className="note">{t.note} <Link href={localePath("/login", locale)}>{t.signIn}</Link></p>
            </div>
          </div>
        </fieldset>
      </main>
    </div>
  );
}
