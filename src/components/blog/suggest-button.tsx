"use client";

import { openFeedback } from "@/components/feedback-button";

export function SuggestButton({ children }: { children: string }) {
  return (
    <button type="button" className="btn gh" aria-haspopup="dialog" onClick={() => openFeedback()}>
      <span className="tx">{children}</span>
    </button>
  );
}
