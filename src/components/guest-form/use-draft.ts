"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GuestReply } from "@/lib/guest-form";

const PAUSE = 800;
const CLOSED = [404, 410];

/** Keeps unfinished answers on the server, so the guest can close the page and come back. */
export function useDraft(token: string, restored: boolean, onClosed: () => void) {
  const [state, setState] = useState<"idle" | "saving" | "saved" | "lost">(restored ? "saved" : "idle");
  const waiting = useRef<GuestReply | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const request = useRef<AbortController>(undefined);
  const closed = useRef(onClosed);
  useEffect(() => {
    closed.current = onClosed;
  });

  const push = useCallback(async (leaving = false) => {
    clearTimeout(timer.current);
    const reply = waiting.current;
    if (!reply) return;
    request.current?.abort();
    const mine = new AbortController();
    request.current = mine;
    try {
      const response = await fetch(`/api/g/${token}/draft`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reply),
        keepalive: leaving,
        signal: mine.signal,
      });
      if (CLOSED.includes(response.status)) return closed.current();
      if (!response.ok) throw new Error(String(response.status));
      if (waiting.current === reply) waiting.current = null;
      setState("saved");
    } catch {
      if (!mine.signal.aborted) setState("lost");
    }
  }, [token]);

  const save = useCallback((reply: GuestReply) => {
    waiting.current = reply;
    setState("saving");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => void push(), PAUSE);
  }, [push]);

  /** While the form is being sent; the answers stay in hand in case sending fails. */
  const pause = useCallback(() => {
    clearTimeout(timer.current);
    request.current?.abort();
    setState("idle");
  }, []);

  const forget = useCallback(() => {
    waiting.current = null;
  }, []);

  useEffect(() => {
    const online = () => void push();
    const hidden = () => document.visibilityState === "hidden" && void push(true);
    window.addEventListener("online", online);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      window.removeEventListener("online", online);
      document.removeEventListener("visibilitychange", hidden);
      clearTimeout(timer.current);
    };
  }, [push]);

  return { state, save, pause, forget };
}
