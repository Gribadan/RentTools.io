"use client";

import { useEffect, useRef, useState } from "react";

interface LegalTocProps {
  title: string;
  count: string;
  sections: string[];
}

const anchor = (index: number) => `p${index + 1}`;

export function LegalToc({ title, count, sections }: LegalTocProps) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  // The last sections are too short to reach the top, so a chosen one stays marked until the reader scrolls.
  const chosen = useRef<number | null>(null);

  useEffect(() => {
    const total = sections.length;
    const follow = () => {
      let index = 0;
      for (let i = 0; i < total; i++) {
        const top = document.getElementById(anchor(i))?.getBoundingClientRect().top;
        if (top !== undefined && top < 120) index = i;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) index = chosen.current ?? total - 1;
      setCurrent(index);
    };
    const release = () => { chosen.current = null; };
    window.addEventListener("scroll", follow, { passive: true });
    for (const name of ["wheel", "touchmove", "keydown"]) window.addEventListener(name, release, { passive: true });
    return () => {
      window.removeEventListener("scroll", follow);
      for (const name of ["wheel", "touchmove", "keydown"]) window.removeEventListener(name, release);
    };
  }, [sections.length]);

  const jump = (index: number) => {
    chosen.current = index;
    setCurrent(index);
    setOpen(false);
    // The list stands above the text on a phone: it has to close before the target is measured.
    setTimeout(() => {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById(anchor(index))?.scrollIntoView({ block: "start", behavior: still ? "auto" : "smooth" });
      window.history.replaceState(null, "", `#${anchor(index)}`);
    }, 40);
  };

  return (
    <aside className="toc">
      <button type="button" className="toc-open" aria-expanded={open} onClick={() => setOpen(!open)}>
        {title}
        <span>{count}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></span>
      </button>
      <nav aria-label={title}>
        <b>{title}</b>
        <ol className={open ? undefined : "closed"}>
          {sections.map((name, index) => (
            <li key={name}>
              <a href={`#${anchor(index)}`} aria-current={index === current ? "true" : undefined} onClick={(event) => { event.preventDefault(); jump(index); }}>{name}</a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
