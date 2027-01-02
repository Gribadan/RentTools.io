interface GuestHouseProps {
  label: string;
  /** One entry for each window: is its light on. */
  lit: boolean[];
  names?: string[];
  /** The answers are with the host: guests come to the windows and the chimney smokes. */
  welcome?: boolean;
}

/** The house whose windows light up as the guest answers. */
export function GuestHouse({ label, lit, names, welcome = false }: GuestHouseProps) {
  return (
    <svg className={`hs ${welcome ? "glow" : "quiet"}`} viewBox="0 0 360 262" role="img" aria-label={label}>
      <g className="smoke">
        {[0, -1.2, -2.4].map((delay) => <circle key={delay} className="puff" cx="282" cy="16" r="7" style={{ animationDelay: `${delay}s` }} />)}
      </g>
      <path className="chim" d="M268 24h28v70h-28z" />
      <path className="cap" d="M264 20h36v9h-36z" />
      <path className="wall" d="M34 100h292v162H34z" />
      <path className="tiles" d="M180 22 342 108H18z" />
      {lit.map((on, index) => (
        <g key={index} className={`w w${index}${on ? " on" : ""}${welcome ? " in2" : ""}`} transform={`translate(${180 + (index - (lit.length - 1) / 2) * 88} 173)`}>
          <rect className="fr" x="-35" y="-39" width="70" height="78" rx="9" />
          <clipPath id={`pane${index}`}><rect x="-29" y="-33" width="58" height="66" rx="5" /></clipPath>
          <g clipPath={`url(#pane${index})`}>
            <path className="gl" d="M-30 -34h60v68h-60z" />
            <path className="br" d="M0 -34v68M-30 -5h60" />
            <g className="mn" transform={`translate(0 31)${index === 1 ? " scale(.86)" : ""}`}>
              <circle cy="-34" r="11.5" />
              <path d="M-23 4v-6a23 20 0 0 1 46 0v6z" />
            </g>
          </g>
          {names && <text className="nm" x="0" y="63">{names[index]}</text>}
        </g>
      ))}
    </svg>
  );
}
