"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { GuestReplyCopy } from "@/lib/i18n/guest-reply-copy";

interface OptionListProps {
  id: string;
  label: string;
  options: { value: string; text: string }[];
  value: string | undefined;
  /** What the guest has typed without choosing anything from the list. */
  typed: string;
  failed: boolean;
  describedBy?: string;
  t: GuestReplyCopy;
  onPick: (value: string) => void;
  onType: (text: string) => void;
}

/** A list with search, for a question with more than eight options. */
export function OptionList({ id, label, options, value, typed, failed, describedBy, t, onPick, onType }: OptionListProps) {
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const text = options.find((option) => option.value === value)?.text ?? typed;
  const search = searching ? text.trim().toLowerCase() : "";
  const found = open ? options.filter((option) => option.text.toLowerCase().includes(search)) : [];

  useEffect(() => {
    if (open) list.current?.querySelector(".on")?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const show = () => {
    setOpen(true);
    setSearching(false);
    setActive(Math.max(0, options.findIndex((option) => option.value === value)));
  };
  const pick = (next: string) => {
    setOpen(false);
    onPick(next);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (step) {
      event.preventDefault();
      if (!open) show();
      else if (found.length) setActive((active + step + found.length) % found.length);
    } else if (event.key === "Enter" && open) {
      event.preventDefault();
      if (found[active]) pick(found[active].value);
    } else if (event.key === "Escape") setOpen(false);
  };

  return (
    <div className="cb">
      <input
        id={id}
        type="text"
        role="combobox"
        autoComplete="off"
        placeholder={t.listPlaceholder}
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-activedescendant={open && found[active] ? `${id}-${active}` : undefined}
        aria-invalid={failed}
        aria-describedby={describedBy}
        value={text}
        onChange={(event) => {
          setOpen(true);
          setSearching(true);
          setActive(0);
          onType(event.target.value);
        }}
        onFocus={show}
        onClick={() => !open && show()}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
      />
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      {open && (
        <ul className="cl" id={`${id}-list`} role="listbox" aria-label={label} ref={list}>
          {found.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-${index}`}
              className={index === active ? "on" : undefined}
              role="option"
              aria-selected={option.value === value}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => pick(option.value)}
            >
              {option.text}
            </li>
          ))}
          {!found.length && <li className="no" role="presentation">{t.listEmpty}</li>}
        </ul>
      )}
    </div>
  );
}
