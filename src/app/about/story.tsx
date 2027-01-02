"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { founder } from "@/lib/project";
import { useI18n } from "@/lib/i18n/context";
import { tie } from "@/lib/i18n/typography";
import { ABOUT_COPY } from "./copy";
import { HouseMark } from "./house-mark";

const LAST = 3;
const WORD_LOOKS = ["airbnb", "booking", "clean", "all"];

/** The letter and the picture beside it: each underlined word lights up its step. */
export function Story({ heading }: { heading: ReactNode }) {
  const { locale } = useI18n();
  const t = ABOUT_COPY[locale];
  const [step, setStep] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => {
    // The picture plays twice and rests on the last step.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tick = still ? LAST - 1 : 0;
    const end = still ? LAST : LAST * 2 + 1;
    timer.current = setInterval(() => {
      tick += 1;
      setStep(tick % (LAST + 1));
      if (tick >= end) clearInterval(timer.current);
    }, still ? 0 : 2600);
    return () => clearInterval(timer.current);
  }, []);

  const word = (index: number) => (
    <button
      key={index}
      type="button"
      className={`word ${WORD_LOOKS[index]}`}
      aria-pressed={step === index}
      onClick={() => { clearInterval(timer.current); setStep(index); }}
    >
      {tie(t.words[index])}
    </button>
  );
  const [before, name, after] = t.hello;

  return (
    <section className="story">
      <div className="in">
        <div>
          <h1>{heading}</h1>
          <div className="letter">
            <p>{tie(before)}<a href={founder.url}>{name}</a>{tie(after)}</p>
            <p>{tie(t.story).split(/\{(\d)\}/).map((part, index) => (index % 2 ? word(Number(part)) : part))}</p>
          </div>
        </div>
        <div className="picture">
          <div className="rows" data-step={step} aria-hidden="true">
            <div className="row">
              <b>Airbnb</b>
              <div className="nights"><div className="night airbnb">{t.guest}</div><div className="night free">{t.free}</div><div className="night busy">{t.busy}</div></div>
            </div>
            <div className="row other">
              <b>Booking.com</b>
              <div className="nights"><div className="night busy">{t.busy}</div><div className="night free">{t.free}</div><div className="night booking">{t.guest}</div></div>
            </div>
            <div className="arrows">
              <div>{[0, 1, 2].map((arrow) => <svg key={arrow} viewBox="0 0 16 30"><path d="M8 2v25M3 22l5 5 5-5" /></svg>)}</div>
            </div>
            <div className="row sum">
              <b><i><HouseMark /></i><span>RentTools<small>{t.together}</small></span></b>
              <div className="nights">
                <div className="night airbnb"><span>{t.guest}<br />{t.guestFrom}{"\u00a0"}Airbnb</span></div>
                <div className="night clean">{t.cleaning}</div>
                <div className="night booking"><span>{t.guest}<br />{t.guestFrom}{"\u00a0"}Booking<u>.com</u></span></div>
              </div>
            </div>
          </div>
          <p className="caption">{tie(t.captions[step])}</p>
        </div>
      </div>
    </section>
  );
}
