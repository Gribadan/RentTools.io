"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { Headline } from "@/components/site/accent";
import type { HomeCopy } from "@/lib/i18n/home-copy";
import { Arrow, Rich } from "./parts";
import { book, bookable, bookingAt, EMPTY, fit, MAX_SUGGESTED, PHONE, suggest, WIDE, type Booking, type Game, type Platform } from "./schedule-game";

const KIND = ["a", "b", "v"] as const;
const NAME = ["Airbnb", "Booking.com", "Vrbo"] as const;
const ROWS = [0, 1, 2] as const;

interface RowsProps {
  booking: Booking;
  className: string;
  closed?: string;
}

/** One booking: solid on its own platform, dashed on the two that close the nights. */
function Rows({ booking, className, closed }: RowsProps) {
  return ROWS.map((row) => {
    const own = row === booking.own;
    const style = {
      "--c": booking.start, "--r": booking.base + row, "--l": booking.nights,
      "--d": `${-(booking.delay - (own ? 0 : 0.7))}s`, "--w8": own ? "0s" : `${0.35 + row * 0.12}s`,
    } as CSSProperties;
    return (
      <i key={row} data-booking={own ? booking.id : undefined} className={`st ${KIND[booking.own]}${own ? "" : " ec"} ${className}`} style={style}>
        {closed && (own ? NAME[row] : closed)}
      </i>
    );
  });
}

interface HeroProps {
  t: HomeCopy["hero"];
  startHref: string;
}

export function Hero({ t, startHref }: HeroProps) {
  const layer = useRef<HTMLDivElement>(null);
  const [game, setGame] = useState<Game>(EMPTY);
  const [hover, setHover] = useState<Booking | null>(null);

  // A background booking counts only while it is on screen; once it has left, the night is free.
  const visible = (booking: Booking) => {
    const loop = layer.current?.querySelector(`[data-booking="${booking.id}"]`)?.getAnimations?.()
      .find((animation) => animation.effect?.getTiming().iterations === Infinity);
    const progress = loop?.effect?.getComputedTiming().progress ?? 0.5;
    return progress > 0.01 && progress < 0.9;
  };

  const spot = (event: MouseEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const css = getComputedStyle(event.currentTarget);
    const column = Math.floor((event.clientX - box.left - box.width / 2) / parseFloat(css.getPropertyValue("--cw")) - 0.5) + 0.5;
    const y = (event.clientY - box.top) / parseFloat(css.getPropertyValue("--rh"));
    const base = y < 4.5 ? 1 : 5;
    if (!bookable(column) && !bookingAt(game, base, column, visible)) return null;
    return { base, own: Math.max(0, Math.min(2, Math.floor(y) - base)) as Platform, column };
  };

  const tap = (event: MouseEvent<HTMLDivElement>) => {
    const place = spot(event);
    if (!place) return;
    setHover(null);
    setGame(book(game, place.base, place.own, place.column, visible));
  };

  const move = (event: MouseEvent<HTMLDivElement>) => {
    const place = spot(event);
    if (!place || bookingAt(game, place.base, place.column, visible)) return setHover(null);
    const [start, nights] = fit(game, place.base, place.column, visible);
    if (hover?.base === place.base && hover.own === place.own && hover.start === start && hover.nights === nights) return;
    setHover({ id: "hover", base: place.base, own: place.own, start, nights, delay: 0 });
  };

  const refused = game.refused && [...WIDE, ...game.mine].find((booking) => booking.id === game.refused);
  const last = game.mine.at(-1);
  const status = refused
    ? t.taken.replace("{own}", NAME[refused.own])
    : last
      ? t.booked.replace("{own}", NAME[last.own]).replace("{rest}", NAME.filter((_, index) => index !== last.own).join(t.and))
      : t.live;
  const active = game.mine.length > 0 || game.refused !== null;
  const [titleStart, titleEnd] = t.title.split("\n");
  const shake = (booking: Booking) => (game.refused === booking.id ? ` no${game.tries % 2}` : "");

  return (
    <section className={active ? "hero on" : "hero"}>
      <div className="sch" aria-hidden="true">
        <div className="gr" />
        <div ref={layer} className="lay np" onClick={tap} onMouseMove={move} onMouseLeave={() => setHover(null)}>
          {WIDE.map((booking) => (
            <Rows key={booking.id} booking={booking} className={`amb${game.gone.includes(booking.id) ? " gone" : ""}${shake(booking)}`} closed={game.refused === booking.id ? t.closed : undefined} />
          ))}
          {game.mine.map((booking) => <Rows key={booking.id} booking={booking} className={`me${shake(booking)}`} closed={t.closed} />)}
          {hover && <Rows booking={hover} className="gh" />}
        </div>
        <div className="lay ph">{PHONE.map((booking) => <Rows key={booking.id} booking={booking} className="amb" />)}</div>
      </div>
      <div className="glow" />
      <div className="in">
        <span className="mono">{t.eyebrow}</span>
        <h1>{titleStart} <br className="de" /><Headline text={titleEnd} /></h1>
        <p className="lead">
          <span className="np"><Rich text={t.lead} /></span>
          <span className="ph"><Rich text={t.leadShort} /></span>
        </p>
        <Link className="btn pri" href={startHref}><span className="tx">{t.start}</span><Arrow /></Link>
        <p className="note"><span className="np">{t.note}</span><span className="ph">{t.noteShort}</span></p>
        <div className="hint np">
          <span role="status">{status}</span>
          <button type="button" onClick={() => setGame(suggest(game, visible))}>
            {game.mine.length >= MAX_SUGGESTED ? t.clear : active ? t.more : t.show}
          </button>
        </div>
      </div>
    </section>
  );
}
