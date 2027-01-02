import type { ReactNode } from "react";

interface RoofProps {
  /** Dashed plan under a roof that is not built yet. */
  plan?: boolean;
  /** Extra shapes inside the round window. */
  window?: ReactNode;
}

function Roof({ plan, window }: RoofProps) {
  return (
    <svg className="roof" viewBox="0 0 500 150" aria-hidden="true">
      <g className="smoke">
        {[0, -1.2, -2.4].map((delay) => (
          <circle key={delay} className="puff" cx="385" cy="22" r="8" style={{ animationDelay: `${delay}s` }} />
        ))}
      </g>
      {plan && (
        <g className="plan">
          <path d="M360 24h50v14h-4v62l-42-22V38h-4z" />
          <path d="M254.1 10 486.1 130A9 9 0 0 1 482 147H18A9 9 0 0 1 13.9 130L245.9 10A9 9 0 0 1 254.1 10z" />
        </g>
      )}
      <path className="chim" d="M366 30h38v84h-38z" />
      <path className="cap" d="M360 24h50v14h-50z" />
      <path className="tiles" d="M250 18 482 138H18z" />
      <g className="win">
        <circle className="frame" cx="250" cy="92" r="37" />
        <clipPath id="house-glass"><circle cx="250" cy="92" r="30" /></clipPath>
        <g clipPath="url(#house-glass)">
          <path className="glass" d="M220 62h60v60h-60z" />
          <path className="bar" d="M250 62v60M220 92h60" />
          {window ?? (
            <>
              <path className="cur l" d="M220 60h31v64h-31z" />
              <path className="cur r" d="M249 60h31v64h-31z" />
            </>
          )}
        </g>
      </g>
    </svg>
  );
}

interface HouseProps extends RoofProps {
  /** State classes: lit, shut, walls, roofed, home, locked, opened. */
  state?: string;
  children: ReactNode;
}

/** The form stands under this roof; the window tells how things are going. */
export function House({ state = "walls roofed home", plan, window, children }: HouseProps) {
  return (
    <div className={`house ${state}`}>
      <Roof plan={plan} window={window} />
      {children}
    </div>
  );
}
