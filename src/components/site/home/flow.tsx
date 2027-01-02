import type { CSSProperties } from "react";

const KIND = ["a", "b", "v"] as const;
const LABEL = ["Airbnb", "Booking", "Vrbo"] as const;
const PUFFS = [0, -1.2, -2.4];
const range = (count: number) => Array.from({ length: count }, (_, index) => index);

interface ShapeProps {
  kind: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

const Box = ({ kind, x, y, width, height }: ShapeProps) => <rect className={kind} x={x} y={y} width={width} height={height} rx="9" />;

interface TokenProps {
  kind: string;
  path: string;
  delay: number;
  width: number;
}

const Token = ({ kind, path, delay, width }: TokenProps) => (
  <rect
    className={`tok ${kind}`} x={-width / 2} y={width > 30 ? -9 : -6} width={width} height={width > 30 ? 18 : 12} rx={width > 30 ? 6 : 4}
    style={{ offsetPath: `path('${path}')`, "--d": `${delay}s` } as CSSProperties}
  />
);

/** One of the three windows onto the same drawing: in, together, back out. */
export function FlowPart({ part }: { part: 0 | 1 | 2 }) {
  const row = (index: number) => 70 + index * 80;
  const join = (y: number) => `H340 C400 ${y} 400 150`;
  const split = (y: number) => `C728 150 728 ${y} 788 ${y}`;
  return (
    <svg viewBox={`${part * 376} 0 376 300`} aria-hidden="true">
      <path className="gl" d={range(22).map((index) => `M${24 + index * 52} 0V300`).join("")} />
      <path className="gl" d={range(4).map((index) => `M0 ${30 + index * 80}H1128`).join("")} />
      {KIND.map((kind, own) => (
        <g key={kind}>
          <path className={`ln ${kind}`} d={`M0 ${row(own)} ${join(row(own))} 456 150`} />
          <path className={`ln ${kind}`} d={`M672 150 ${split(row(own))} H1128`} />
        </g>
      ))}
      {KIND.map((kind, own) => (
        <g key={kind}>
          <Token kind={kind} width={34} delay={-6 + own * 2} path={`M${84 + own * 104} ${row(own)} ${join(row(own))} 470 150`} />
          {KIND.map((_, to) => (
            <Token key={to} kind={to === own ? kind : `${kind} ec`} width={34} delay={Number((-4.3 + own * 2).toFixed(1))} path={`M660 150 ${split(row(to))} H${840 + own * 104}`} />
          ))}
        </g>
      ))}
      {KIND.map((kind, own) => (
        <g key={kind}>
          <Box kind={kind} x={24 + own * 104} y={row(own) - 17} width={98} height={34} />
          <text className={`t${kind}`} x={73 + own * 104} y={row(own) + 4.5} textAnchor="middle">{LABEL[own]}</text>
        </g>
      ))}
      <g className="hub" style={{ "--ox": "644px", "--oy": "37.2px" } as CSSProperties}>
        <path className="wall" d="M439 104H689V214a12 12 0 0 1 -12 12H451a12 12 0 0 1 -12 -12z" />
        {PUFFS.map((delay) => <circle key={delay} className="puff" cx="644" cy="37.2" r="6.2" style={{ "--d": `${delay}s` } as CSSProperties} />)}
        <path className="chm" d="M632 43.6h24V104h-24z" />
        <path className="rf" strokeWidth="16" d="M564 26L695 104H433z" />
        <circle className="wn" cx="564" cy="80.25" r="19" strokeWidth="4.6" />
        <path className="wb" strokeWidth="3.8" d="M564 61.25v38M545 80.25h38" />
        <text className="nm" x="564" y="142" textAnchor="middle">RentTools</text>
        {["a", "b", "v", "w"].map((kind, index) => <Box key={kind} kind={kind} x={454 + index * 56} y={162} width={52} height={44} />)}
      </g>
      {KIND.map((kind, to) => (
        <g key={kind}>
          {KIND.map((from, own) => <Box key={from} kind={own === to ? from : `${from} ec`} x={800 + own * 104} y={row(to) - 17} width={98} height={34} />)}
          <text className={`t${kind}`} x={849 + to * 104} y={row(to) + 4.5} textAnchor="middle">{LABEL[to]}</text>
        </g>
      ))}
    </svg>
  );
}

/** The whole drawing at once, for a phone. */
export function FlowShort() {
  const row = (index: number) => 36 + index * 52;
  const join = (y: number) => `C118 ${y} 112 88 146 88`;
  const split = (y: number) => `M204 88 C236 88 230 ${y}`;
  return (
    <svg viewBox="0 0 350 176" aria-hidden="true">
      <path className="gl" d={range(7).map((index) => `M${25 + index * 50} 0V176`).join("") + range(4).map((index) => `M0 ${10 + index * 52}H350`).join("")} />
      {KIND.map((kind, own) => (
        <g key={kind}>
          <path className={`ln ${kind}`} d={`M92 ${row(own)} ${join(row(own))}`} />
          <path className={`ln ${kind}`} d={`${split(row(own))} 256 ${row(own)}`} />
        </g>
      ))}
      {KIND.map((kind, own) => (
        <g key={kind}>
          <Token kind={kind} width={22} delay={-6 + own * 2} path={`M80 ${row(own)} ${join(row(own))}`} />
          {KIND.map((_, to) => (
            <Token key={to} kind={to === own ? kind : `${kind} ec`} width={22} delay={Number((-4.3 + own * 2).toFixed(1))} path={`${split(row(to))} 268 ${row(to)}`} />
          ))}
        </g>
      ))}
      {KIND.map((kind, own) => (
        <g key={kind}>
          <Box kind={kind} x={14} y={row(own) - 16} width={80} height={32} />
          <text className={`t${kind}`} x="54" y={row(own) + 4.5} textAnchor="middle">{LABEL[own]}</text>
        </g>
      ))}
      <g className="hub" style={{ "--ox": "206.5px", "--oy": "24.8px" } as CSSProperties}>
        <path className="wall" d="M126 62H224V116a12 12 0 0 1 -12 12H138a12 12 0 0 1 -12 -12z" />
        {PUFFS.map((delay) => <circle key={delay} className="puff" cx="206.5" cy="24.8" r="2.9" style={{ "--d": `${delay}s` } as CSSProperties} />)}
        <path className="chm" d="M201 28.4h11V62h-11z" />
        <path className="rf" strokeWidth="9" d="M175 18.5L230 62H120z" />
        <circle className="wn" cx="175" cy="49.5" r="10" strokeWidth="2.4" />
        <path className="wb" strokeWidth="2" d="M175 39.5v20M165 49.5h20" />
        <text className="nm" x="175" y="84" textAnchor="middle">RentTools</text>
        {KIND.map((kind, index) => <Box key={kind} kind={kind} x={133 + index * 29} y={94} width={26} height={26} />)}
      </g>
      {KIND.map((kind, to) => (
        <g key={kind}>
          {KIND.map((from, own) => <Box key={from} kind={own === to ? from : `${from} ec`} x={256 + own * 28} y={row(to) - 16} width={25} height={32} />)}
        </g>
      ))}
    </svg>
  );
}
