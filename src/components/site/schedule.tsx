import type { CSSProperties } from "react";

type Bar = [kind: "a" | "b" | "v", echo: boolean, column: number, row: number, length: number, delay: number];

const WIDE: Bar[] = [
  ["v", true, -12.5, 1, 3, -0.3], ["v", true, -12.5, 2, 3, -0.3], ["v", false, -12.5, 3, 3, -1],
  ["a", false, -8.5, 1, 4, -4], ["a", true, -8.5, 2, 4, -3.3], ["a", true, -8.5, 3, 4, -3.3],
  ["b", true, 3.5, 1, 4, -9.3], ["b", false, 3.5, 2, 4, -10], ["b", true, 3.5, 3, 4, -9.3],
  ["v", true, 8.5, 1, 4, -1.8], ["v", true, 8.5, 2, 4, -1.8], ["v", false, 8.5, 3, 4, -2.5],
  ["b", true, -11.5, 6, 4, -6.3], ["b", false, -11.5, 7, 4, -7], ["b", true, -11.5, 8, 4, -6.3],
  ["v", true, -6.5, 6, 4, -7.8], ["v", true, -6.5, 7, 4, -7.8], ["v", false, -6.5, 8, 4, -8.5],
  ["a", false, 2.5, 6, 5, -5.5], ["a", true, 2.5, 7, 5, -4.8], ["a", true, 2.5, 8, 5, -4.8],
  ["b", true, 8.5, 6, 3, -10.8], ["b", false, 8.5, 7, 3, -11.5], ["b", true, 8.5, 8, 3, -10.8],
];

const PHONE: Bar[] = [
  ["a", false, -3.5, 0, 3, -3], ["a", true, -3.5, 1, 3, -2.3],
  ["b", true, 0.5, 0, 3, -7.3], ["b", false, 0.5, 1, 3, -8],
  ["v", true, 4.5, 0, 3, -4.3], ["v", true, 4.5, 1, 3, -4.3],
];

function Bars({ bars }: { bars: Bar[] }) {
  return bars.map(([kind, echo, column, row, length, delay]) => (
    <i
      key={`${column}:${row}`}
      className={`st ${kind}${echo ? " ec" : ""}`}
      style={{ "--c": column, "--r": row, "--l": length, "--d": `${delay}s` } as CSSProperties}
    />
  ));
}

/** Decorative three-platform schedule behind the sign-in house. */
export function Schedule() {
  return (
    <div className="sch" aria-hidden="true">
      <div className="gr" />
      <div className="de"><Bars bars={WIDE} /></div>
      <div className="mo"><Bars bars={PHONE} /></div>
    </div>
  );
}
