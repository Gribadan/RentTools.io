import { useId } from "react";
import type { OnboardCopy } from "./copy";
import { ANY_EXAMPLE, isConnected, isPreset, PRESETS, problemOf, SWATCHES, type Row, type Swatch } from "./draft";

interface RowProps {
  row: Row;
  t: OnboardCopy;
  feed: string | null;
  named: boolean;
  copied: boolean;
  onUrl: (url: string) => void;
  onCheck: () => void;
  onName: (name: string) => void;
  onPatch: (patch: Partial<Row>) => void;
  onPaint: (swatch: Swatch) => void;
  onCopy: () => void;
  onRemove: () => void;
  onNameProperty: () => void;
}

export function PlatformRow(props: RowProps) {
  const { row, t, onUrl, onCheck, onName, onPatch } = props;
  const id = useId();
  const preset = isPreset(row.platform) ? PRESETS[row.platform] : null;
  const known = preset?.title ?? row.name.trim();
  const title = known || t.ownPlatform;
  const problem = problemOf(row);
  const status = row.state === "error" ? "fresh" : row.state;
  const tone = row.state === "valid" ? "ok" : row.state === "invalid" ? "bad" : "";
  const action = row.open ? "close" : row.state === "valid" ? "give" : "take";

  return (
    <div className={`row v${row.swatch}`}>
      <div className="line">
        <div className="plat">
          <i className={`chip c${row.swatch}`} aria-hidden="true" />
          <div className="wn">
            {preset ? <b>{preset.title}</b> : <input aria-label={t.platformName} placeholder={t.platformName} maxLength={80} value={row.name} onChange={(event) => onName(event.target.value)} />}
            <div className={`sts ${tone}`} role="status">{t.status[status]}</div>
          </div>
        </div>
        <div className="paste">
          <div className="fld">
            <input className={row.state === "valid" ? "okf" : problem ? "badf" : ""} type="url" inputMode="url" autoComplete="off" aria-label={t.url(known)} aria-invalid={problem ? true : undefined} aria-describedby={problem ? `${id}-msg` : undefined} placeholder={t.url(preset?.title ?? "")} maxLength={2000} value={row.url} onChange={(event) => onUrl(event.target.value)} />
            {(row.state === "fresh" || problem) && <button className="plain" type="button" onClick={onCheck}><span className="tx">{problem ? t.again : t.check}</span></button>}
          </div>
          {problem && <p className="msg bad" id={`${id}-msg`} role="alert">{t.problem[problem]}</p>}
        </div>
        <div className="act">
          <button type="button" aria-expanded={row.open} aria-controls={`${id}-pan`} aria-label={t.toggleAria[action](title)} onClick={() => onPatch({ open: !row.open })}>
            <span className="tx">{t.toggle[action]}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
          </button>
        </div>
      </div>
      {row.open && <Guide {...props} id={`${id}-pan`} title={title} />}
    </div>
  );
}

function Guide({ row, t, feed, named, copied, onPatch, onPaint, onCopy, onRemove, onNameProperty, id, title }: RowProps & { id: string; title: string }) {
  const preset = isPreset(row.platform) ? row.platform : null;
  const guide = t.guide[preset === "airbnb" || preset === "booking" ? preset : "any"];
  const sample = preset ? PRESETS[preset].example : ANY_EXAMPLE;
  const giving = row.step === "give";

  return (
    <div className="pan" id={id}>
      <div className="tabs" role="group" aria-label={t.steps(title)}>
        <button type="button" aria-pressed={!giving} onClick={() => onPatch({ step: "take" })}><span className="tx">{t.take}</span></button>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        <button type="button" aria-pressed={giving} onClick={() => onPatch({ step: "give" })}><span className="tx">{t.give}</span></button>
      </div>
      <div className={`two${giving ? " bk" : ""}`}>
        <div>
          <h3>{(giving ? t.giveTitle : t.takeTitle)(preset ? PRESETS[preset].title : "")}</h3>
          <ol>{guide[row.step].map((step) => <li key={step}>{step}</li>)}</ol>
        </div>
        <div className="ex">
          <h3>{giving ? t.ourTitle(title) : t.sampleTitle}</h3>
          {!giving && <><div className="url">{sample[0]}<mark>{sample[1]}</mark>{sample[2]}</div><p>{t.sampleNote}</p></>}
          {giving && named && <>
            <div className="url mine">{feed ?? "…"}</div>
            <button className="copy" type="button" aria-disabled={!feed} onClick={onCopy}><span className="tx" aria-live="polite">{copied ? t.copied : t.copy}</span></button>
            <p>{t.ourNote}</p>
          </>}
          {giving && !named && <><p>{t.noName}</p><button className="copy" type="button" onClick={onNameProperty}><span className="tx">{t.toName}</span></button></>}
        </div>
      </div>
      {isConnected(row) && <div className="low">
        <div className="dots" role="group" aria-label={t.color}>
          <div className="dl" aria-hidden="true">{t.color}</div>
          {SWATCHES.map((swatch) => <button key={swatch} type="button" aria-label={t.colors[swatch]} aria-pressed={row.swatch === swatch} onClick={() => onPaint(swatch)}><i className={`c${swatch}`} /></button>)}
        </div>
        <button className="rm" type="button" onClick={onRemove}>{t.remove}</button>
      </div>}
    </div>
  );
}
