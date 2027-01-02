import Link from "next/link";
import type { CSSProperties } from "react";
import type { HomeCopy } from "@/lib/i18n/home-copy";
import { Faq, RoleDemo, SearchDemo, TemplateDemo } from "./demos";
import { FlowPart, FlowShort } from "./flow";
import { Arrow } from "./parts";
import { BELT, CLOSING, shifted, StillBars, type StillBar } from "./still-bars";

export const REPO_URL = "https://github.com/Gribadan/RentTools.io";

const PLATFORMS: [name: string, hue: number, phone: boolean][] = [
  ["Airbnb", 350, true], ["Booking.com", 214, true], ["Vrbo", 222, true], ["Expedia", 42, true],
  ["Hostaway", 228, false], ["Lodgify", 165, false], ["Smoobu", 280, false], ["Plum Guide", 265, false],
];

export function Works({ t }: { t: HomeCopy["works"] }) {
  return (
    <section className="works">
      <div className="in">
        <span>{t.before}</span>
        <ul>{PLATFORMS.map(([name, hue, phone]) => <li key={name} className={phone ? undefined : "np"} style={{ "--h": hue } as CSSProperties}>{name}</li>)}</ul>
        <span>{t.after}</span>
      </div>
    </section>
  );
}

export function How({ t, startHref }: { t: HomeCopy["how"]; startHref: string }) {
  return (
    <section className="how">
      <div className="in">
        <div className="sec-t">
          <span className="mono">{t.eyebrow}</span>
          <h2><span className="np">{t.title}</span><span className="ph">{t.titleShort}</span></h2>
        </div>
        <div className="short ph">
          <FlowShort />
          <ol>{t.short.map(([title, body]) => <li key={title}><b>{title}</b>{body}</li>)}</ol>
        </div>
        <div className="steps np">
          {t.steps.map(([title, body], index) => (
            <div key={title} className="step">
              <FlowPart part={index as 0 | 1 | 2} />
              <div><h3>{title}</h3><p>{body}</p></div>
            </div>
          ))}
        </div>
        <div className="try"><Link href={startHref}>{t.link} <Arrow /></Link></div>
      </div>
    </section>
  );
}

const GAP: [bar: StillBar, moves: string][] = [
  [["a", -4.5, 1, 3], " pl"], [["b", 1.5, 1, 4], " pr"], [["v", -3.5, 0, 2], ""], [["a", 0.5, 2, 3], ""], [["b", -5.5, 2, 4], ""],
];

function CleaningDemo({ label }: { label: string }) {
  return (
    <div className="ill">
      <div className="sch mini zoom" aria-hidden="true">
        <div className="gr" />
        {GAP.map(([[kind, column, row, nights], moves]) => (
          <i key={`${column}:${row}`} className={`st ${kind}${moves}`} style={{ "--c": column, "--r": row, "--l": nights } as CSSProperties} />
        ))}
      </div>
      <div className="broom">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 4l-7 8" /><path d="M9.5 10.5l5 4.2" />
          <path d="M9.5 10.5C7 12 5 14.5 4 19c4 1.3 8 1 10-.5 1-1 1-2.5.5-3.8" /><path d="M8 19.5l1.5-3.5" />
        </svg>
        <span>{label}</span>
      </div>
    </div>
  );
}

export function Features({ t }: { t: HomeCopy }) {
  const text = ([title, body]: readonly [string, string]) => <div><h3>{title}</h3><p>{body}</p></div>;
  return (
    <section className="feat">
      <div className="in">
        <div className="sec-t">
          <span className="mono">{t.features.eyebrow}</span>
          <h2>{t.features.title[0]} <br />{t.features.title[1]}</h2>
        </div>
        <div className="bento" tabIndex={0} role="group" aria-label={t.features.label}>
          <div className="card wide">
            <div className="ill">
              <div className="sch mini" aria-hidden="true">
                <div className="belt"><div className="gr" /><StillBars bars={BELT} /><StillBars bars={shifted(BELT, 14)} /></div>
              </div>
            </div>
            {text(t.features.properties)}
          </div>
          <div className="card"><CleaningDemo label={t.features.broom} />{text(t.features.cleaning)}</div>
          <div className="card"><TemplateDemo t={t.template} />{text(t.features.templates)}</div>
          <div className="card"><SearchDemo t={t.search} />{text(t.features.search)}</div>
          <div className="card"><RoleDemo t={t.roles} />{text(t.features.access)}</div>
        </div>
      </div>
    </section>
  );
}

/** Half a year of the repository, one digit a day, weeks from left to right. */
const CODE_DAYS = "0000000000000010011111420000004140000000000300000000000000000000011000000000000000000000000000000000001002214201000431111311213214211320202121112112032211212121122222112411113211144";

export function Trust({ t, privacyHref }: { t: HomeCopy["trust"]; privacyHref: string }) {
  return (
    <section className="trust">
      <div className="in">
        <div className="tc">
          <div className="ti">
            <svg className="cm" viewBox="0 0 518 138" role="img" aria-label={t.days}>
              {[...CODE_DAYS].map((level, day) => <rect key={day} className={`q${level}`} x={Math.floor(day / 7) * 20} y={(day % 7) * 20} width="17" height="17" rx="5" />)}
            </svg>
          </div>
          <div>
            <h3>{t.code.title}</h3>
            <p><span className="np">{t.code.legend} </span>{t.code.body}</p>
            <a href={REPO_URL}>{t.code.link} <Arrow /></a>
          </div>
        </div>
        <div className="tc">
          <div className="ti">
            <ul className="ck">{t.cookies.map(([label, kind]) => <li key={label} className={kind}>{label}</li>)}</ul>
          </div>
          <div>
            <h3>{t.data.title}</h3>
            <p>{t.data.body}</p>
            <Link href={privacyHref}>{t.data.link} <Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Questions({ t }: { t: HomeCopy["faq"] }) {
  return (
    <section className="faq">
      <div className="in">
        <div className="sec-t"><span className="mono">{t.eyebrow}</span><h2>{t.title}</h2></div>
        <Faq items={t.items} />
      </div>
    </section>
  );
}

export function Closing({ t, start, startHref }: { t: HomeCopy["end"]; start: string; startHref: string }) {
  return (
    <section className="end">
      <div className="sch" aria-hidden="true"><div className="gr" /><StillBars bars={CLOSING} /></div>
      <div className="glow" />
      <div className="in">
        <h2>{t.title} <br /><em>{t.accent}</em></h2>
        <p className="lead">{t.lead}<span className="np"> {t.more}</span></p>
        <div className="acts">
          <Link className="btn pri" href={startHref}><span className="tx">{start}</span></Link>
          <a className="btn sec" href={REPO_URL}><span className="tx">{t.source}</span></a>
        </div>
      </div>
    </section>
  );
}
