"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { HomeCopy } from "@/lib/i18n/home-copy";

export function TemplateDemo({ t }: { t: HomeCopy["template"] }) {
  const [index, setIndex] = useState(0);
  const held = useRef(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (!held.current) setIndex((current) => (current + 1) % t.guests.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [t.guests.length]);
  const [name, day, wifi] = t.guests[index];
  const [hello, wait, end] = t.message;
  return (
    <div className="ill tpl" onMouseEnter={() => { held.current = true; }} onMouseLeave={() => { held.current = false; }}>
      <div className="bub">{hello} <i key={`n${index}`} className="ia pop">{name}</i> {wait} <i key={`d${index}`} className="ib pop">{day}</i>{end}</div>
      <div className="bub r">{t.wifi} <i key={`w${index}`} className="iw pop">{wifi}</i></div>
    </div>
  );
}

export function SearchDemo({ t }: { t: HomeCopy["search"] }) {
  const [query, setQuery] = useState(t.query);
  const found = t.people.filter(([name, place]) => `${name} ${place}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 2);
  return (
    <div className="ill srch">
      <label className="s2">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
        <input type="text" value={query} onChange={(event) => setQuery(event.target.value)} aria-label={t.label} placeholder={t.placeholder} autoComplete="off" />
        <kbd className="np">⌘K</kbd>
      </label>
      <div className="res">
        {found.map(([name, place, colour]) => (
          <div key={name} className="s1"><i style={{ background: `var(--${colour})` }} /><b>{name}</b><u>{place}</u></div>
        ))}
        {found.length === 0 && <div className="s1">{t.none}</div>}
      </div>
    </div>
  );
}

const CELLS: [column: number, row: number, nights: number, kind: "a" | "b" | "v" | "w"][] = [
  [0, 0, 3, "a"], [3, 0, 1, "w"], [4, 0, 3, "b"], [0, 1, 2, "b"], [2, 1, 1, "w"], [3, 1, 4, "v"], [1, 2, 2, "v"], [3, 2, 1, "w"], [4, 2, 3, "a"],
];
const SEES = { owner: () => true, manager: (row: number) => row === 1, cleaner: (_: number, kind: string) => kind === "w" };
const ROLES = ["owner", "manager", "cleaner"] as const;

export function RoleDemo({ t }: { t: HomeCopy["roles"] }) {
  const [role, setRole] = useState<(typeof ROLES)[number]>("manager");
  return (
    <div className="ill rl">
      <div className="tiny" aria-hidden="true">
        {CELLS.map(([column, row, nights, kind]) => (
          <i key={`${column}:${row}`} className={`st ${SEES[role](row, kind) ? kind : "no"}`} style={{ "--c": column, "--r": row, "--l": nights } as CSSProperties} />
        ))}
      </div>
      <div className="seg" role="group" aria-label={t.label}>
        {ROLES.map((key) => (
          <button key={key} type="button" aria-pressed={key === role} onClick={() => setRole(key)}><span className="tx">{t[key]}</span></button>
        ))}
      </div>
    </div>
  );
}

/** The first answer is open, except on a phone, where the list has to stay short. */
export function Faq({ items }: { items: HomeCopy["faq"]["items"] }) {
  const first = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (first.current && matchMedia("(max-width: 640px)").matches) first.current.open = false;
  }, []);
  return (
    <div className="list">
      {items.map(({ q, a }, index) => (
        <details key={q} ref={index ? undefined : first} open={index === 0}>
          <summary>{q}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
