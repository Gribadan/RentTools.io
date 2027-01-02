"use client";

import { useState } from "react";
import type { GuestReplyCopy } from "@/lib/i18n/guest-reply-copy";

const SHOWN = 8;
const FOLDED = 6;

interface ChoiceListProps {
  options: { value: string; text: string }[];
  picked: string[];
  many: boolean;
  labelledBy: string;
  describedBy?: string;
  t: GuestReplyCopy;
  onToggle: (value: string) => void;
}

/** Short options stand in a row of buttons, long ones get a line each. */
export function ChoiceList({ options, picked, many, labelledBy, describedBy, t, onToggle }: ChoiceListProps) {
  const [unfolded, setUnfolded] = useState(false);
  const group = { role: "group", "aria-labelledby": labelledBy, "aria-describedby": describedBy };
  if (options.length < 6 && options.every((option) => option.text.length < 19)) {
    return (
      <div className="ch" {...group}>
        {options.map((option) => (
          <button key={option.value} type="button" aria-pressed={picked.includes(option.value)} onClick={() => onToggle(option.value)}>
            <span className="tx">{option.text}</span>
          </button>
        ))}
      </div>
    );
  }
  const long = options.length > SHOWN;
  const visible = long && !unfolded ? options.filter((option, index) => index < FOLDED || picked.includes(option.value)) : options;
  return (
    <>
      <div className={`rw${options.some((option) => option.text.length > 32) ? " one" : ""}`} {...group}>
        {visible.map((option) => (
          <button key={option.value} type="button" className={many ? "sw" : "sw ro"} aria-pressed={picked.includes(option.value)} onClick={() => onToggle(option.value)}>
            <i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg></i>
            <span>{option.text}</span>
          </button>
        ))}
      </div>
      {long && (unfolded || visible.length < options.length) && (
        <button className="mr" type="button" aria-expanded={unfolded} onClick={() => setUnfolded(!unfolded)}>
          {unfolded ? t.less : t.more(options.length - visible.length)}
        </button>
      )}
    </>
  );
}
