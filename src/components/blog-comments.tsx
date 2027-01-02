"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { COMMENT_COPY, type CommentCopy } from "@/lib/i18n/blog-copy";
import type { Locale } from "@/lib/i18n/translations";

export interface BlogCommentItem {
  id: number;
  body: string;
  hidden: boolean;
  /** Written by the visitor who is looking at the page. */
  mine: boolean;
  createdAt: string;
  date: string;
  username: string;
}

interface BlogCommentsProps {
  locale: Locale;
  postId: number;
  comments: BlogCommentItem[];
  isSignedIn: boolean;
  isSuperadmin: boolean;
  loginHref: string;
}

const LONGEST = 3000;

const json = (method: string, body: object): RequestInit => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

function CommentForm({ postId, t }: { postId: number; t: CommentCopy }) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    const body = text.trim();
    if (!body) return setError(t.tooShort);
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/blog-comments", json("POST", { postId, body }));
      if (response.ok) {
        setText("");
        router.refresh();
      } else {
        setError(response.status === 429 ? t.tooFast : response.status === 401 ? t.signedOut : t.notSent);
      }
    } catch {
      setError(t.notSent);
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={send} noValidate>
      <label htmlFor="comment">{t.label}</label>
      <textarea
        id="comment"
        maxLength={LONGEST}
        value={text}
        aria-invalid={error ? true : undefined}
        aria-describedby="comment-error"
        onChange={(event) => { setText(event.target.value); setError(""); }}
      />
      <div className="z-v">
        <button type="submit" className="btn pri"><span className="tx">{sending ? t.sending : t.send}</span></button>
        <p id="comment-error" role="alert">{error}</p>
      </div>
    </form>
  );
}

function Moderation({ comment, t }: { comment: BlogCommentItem; t: CommentCopy }) {
  const router = useRouter();
  const [asking, setAsking] = useState(false);
  const [failed, setFailed] = useState(false);
  const [busy, startTransition] = useTransition();

  const change = (init: RequestInit) => startTransition(async () => {
    setFailed(false);
    const response = await fetch(`/api/blog-comments/${comment.id}`, init).catch(() => null);
    if (!response?.ok) return setFailed(true);
    setAsking(false);
    router.refresh();
  });

  return (
    <div className="z-a">
      {asking ? (
        <>
          <u>{t.removeAsk}</u>
          <button type="button" className="z-d" disabled={busy} onClick={() => change({ method: "DELETE" })}>{t.removeYes}</button>
          <button type="button" autoFocus onClick={() => setAsking(false)}>{t.keep}</button>
        </>
      ) : (
        <>
          <button type="button" disabled={busy} onClick={() => change(json("PATCH", { status: comment.hidden ? "visible" : "hidden" }))}>{comment.hidden ? t.show : t.hide}</button>
          <button type="button" className="z-d" onClick={() => setAsking(true)}>{t.remove}</button>
        </>
      )}
      {failed && <span role="alert">{t.notChanged}</span>}
    </div>
  );
}

export function BlogComments({ locale, postId, comments, isSignedIn, isSuperadmin, loginHref }: BlogCommentsProps) {
  const t = COMMENT_COPY[locale];
  return (
    <section className="z-n" lang={locale}>
      <h2>{t.title}</h2>
      {isSignedIn ? <CommentForm postId={postId} t={t} /> : (
        // nofollow: every article would otherwise give crawlers its own copy of the sign-in page.
        <p className="z-e">{comments.length === 0 && `${t.none} `}<Link href={loginHref} rel="nofollow">{t.signIn}</Link></p>
      )}
      {comments.length > 0 && (
        <ul className="z-l">
          {comments.map((comment) => (
            <li key={comment.id} className={comment.hidden ? "z-hd" : ""}>
              <div>
                <b>{comment.mine ? t.you : comment.username}</b>
                <time dateTime={comment.createdAt}>{comment.date}</time>
                {comment.hidden && <u>{t.hidden}</u>}
              </div>
              <p>{comment.body}</p>
              {isSuperadmin && <Moderation comment={comment} t={t} />}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
