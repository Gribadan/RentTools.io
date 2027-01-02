"use client";

import type { ReactNode } from "react";
import { openFeedback } from "@/components/feedback-button";

export function FeedbackAction({ className, children }: { className: string; children: ReactNode }) {
  return <button type="button" className={className} aria-haspopup="dialog" onClick={openFeedback}>{children}</button>;
}
