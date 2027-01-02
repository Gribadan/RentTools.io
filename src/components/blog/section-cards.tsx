"use client";

import { useState, type ReactNode } from "react";

interface SectionCardsProps {
  children: ReactNode;
  /** Labels of the button: a phone shows three cards at first, wider screens four. */
  more: { wide: string; phone: string; less: string } | null;
}

/** All cards are in the page; the ones past the first row wait for the button. */
export function SectionCards({ children, more }: SectionCardsProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className={more && !open ? "q-gr cut" : "q-gr"}>{children}</div>
      {more && (
        <button type="button" className="g-m" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <span className="tx">{more.less}</span> : <><span className="tx wide">{more.wide}</span><span className="tx phone">{more.phone}</span></>}
        </button>
      )}
    </>
  );
}
