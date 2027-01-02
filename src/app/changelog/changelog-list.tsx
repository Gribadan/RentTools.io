"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import type { ChangelogKind } from "@/lib/changelog-entries";
import { countKinds, onlyKind, SHOWN, type DayView, type MonthView } from "./view";

const KINDS: ChangelogKind[] = ["added", "improved", "fixed"];
const PATHS: Record<ChangelogKind, string> = { added: "M12 5v14M5 12h14", improved: "M12 19V5M6 11l6-6 6 6", fixed: "M5 13l4 4L19 7" };

interface ChangelogListProps {
  months: MonthView[];
  kinds: Record<ChangelogKind, string>;
  labels: { title: React.ReactNode; intro: string; filter: string; all: string; less: string };
}

export function ChangelogList({ months, kinds, labels }: ChangelogListProps) {
  const [filter, setFilter] = useState<ChangelogKind | null>(null);
  const [open, setOpen] = useState<string[]>([]);
  const counts = countKinds(months);
  const shown = filter ? onlyKind(months, filter) : months;

  const choose = (kind: ChangelogKind | null) => {
    setFilter(kind);
    setOpen([]);
  };
  const tab = (kind: ChangelogKind | null, count: number, name: string) => (
    <button key={name} type="button" aria-pressed={filter === kind} onClick={() => choose(kind)} style={{ "--n": count } as CSSProperties}>
      {kind && <KindMark kind={kind} />}
      <span className="tx">{name}</span>
      <i className="tx">{count}</i>
    </button>
  );

  return (
    <>
      <section className="band">
        <div className="in">
          <h1>{labels.title}</h1>
          <p>{labels.intro}</p>
          {months.length > 0 && (
            <div className="kinds" role="group" aria-label={labels.filter}>
              {tab(null, counts.added + counts.improved + counts.fixed, labels.all)}
              {KINDS.map((kind) => tab(kind, counts[kind], kinds[kind]))}
            </div>
          )}
        </div>
      </section>
      {months.length > 0 && (
        <div className="in log">
          {shown.map((month) => (
            <section key={month.key} className="month">
              <h2>{month.name}<small>{month.year}</small></h2>
              <div>
                {month.days.map((day) => (
                  <Day
                    key={day.date}
                    day={day}
                    filter={filter}
                    kinds={kinds}
                    less={labels.less}
                    open={open.includes(day.date)}
                    onFlip={() => setOpen(open.includes(day.date) ? open.filter((date) => date !== day.date) : [...open, day.date])}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </>
  );
}

function KindMark({ kind, name }: { kind: ChangelogKind; name?: string }) {
  const meaning = name ? { role: "img", "aria-label": name } : { "aria-hidden": true };
  return <span className={`kind is-${kind}`} {...meaning}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[kind]} /></svg></span>;
}

interface DayProps {
  day: DayView;
  filter: ChangelogKind | null;
  kinds: Record<ChangelogKind, string>;
  less: string;
  open: boolean;
  onFlip: () => void;
}

function Day({ day, filter, kinds, less, open, onFlip }: DayProps) {
  const { lead, changes } = day;
  // Folding is left to the stylesheet: a phone and a wide screen fold at different lengths.
  const long = !filter && changes.length > SHOWN + 1;
  const several = !filter && changes.length > 1;
  const className = ["day", long && "long", several && "several", several && !open && "folded"].filter(Boolean).join(" ");

  const show = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(day.date)?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
    window.history.replaceState(null, "", `#${day.date}`);
  };

  return (
    <article className={className} id={day.date}>
      <a className="date" href={`#${day.date}`} onClick={show}><time dateTime={day.date}>{day.label}</time></a>
      {(!filter || lead.kind === filter) && (
        <div className="main">
          <KindMark kind={lead.kind} name={kinds[lead.kind]} />
          <div>
            <h3>{lead.title}</h3>
            {lead.text && <p>{lead.text}</p>}
          </div>
        </div>
      )}
      {changes.length > 0 && (
        <ul>
          {changes.map((change) => (
            <li key={change.text}><KindMark kind={change.kind} name={kinds[change.kind]} /><span>{change.text}</span></li>
          ))}
        </ul>
      )}
      {several && (
        <button type="button" className="more" aria-expanded={open} onClick={onFlip}>
          {open ? <span className="tx">{less}</span> : <><span className="tx desk">{day.moreDesk}</span><span className="tx phone">{day.morePhone}</span></>}
        </button>
      )}
    </article>
  );
}
