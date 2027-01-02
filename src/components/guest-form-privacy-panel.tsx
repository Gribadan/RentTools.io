"use client";

import { useState } from "react";
import type { GuestPrivacyCopy } from "@/lib/guest-form-i18n";

export function GuestFormPrivacyPanel({ copy }: { copy: GuestPrivacyCopy }) {
  const [open, setOpen] = useState(false);
  return (
    <section
      aria-label={copy.title}
      className="mb-6 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 2.5l8 3v6c0 5-3.5 8.8-8 10-4.5-1.2-8-5-8-10v-6l8-3z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.5l2 2 4-4"
            />
          </svg>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#e8e8ec]">{copy.title}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#a0a0a8]">
              {copy.summary}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="shrink-0 rounded-md border border-[#1e2329] bg-[#161b22] px-2.5 py-1 text-[11px] font-medium text-[#a0a0a8] transition-colors hover:border-emerald-500/40 hover:text-[#e8e8ec]"
        >
          {open ? copy.hideDetails : copy.showDetails}
        </button>
      </div>

      {open && (
        <div className="mt-3 space-y-3 border-t border-emerald-500/15 pt-3">
          {copy.bullets.map((b, i) => (
            <div key={i}>
              <p className="text-xs font-semibold text-[#e8e8ec]">{b.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#a0a0a8]">
                {b.body}
              </p>
            </div>
          ))}
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1 text-xs">
            <a
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 underline underline-offset-2 hover:text-emerald-300"
            >
              {copy.fullPolicyLabel} →
            </a>
            <a
              href="https://github.com/Gribadan/RentTools.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 underline underline-offset-2 hover:text-emerald-300"
            >
              {copy.sourceLinkLabel} →
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
