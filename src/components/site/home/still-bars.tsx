import type { CSSProperties } from "react";

export type StillBar = [kind: "a" | "b" | "v" | "w", column: number, row: number, nights: number];

/** Two weeks of four properties; the belt shows them twice and shifts by one copy. */
export const BELT: StillBar[] = [
  ["a", -7.5, 0, 3], ["w", -4.5, 0, 1], ["b", -3.5, 0, 4], ["v", 1.5, 0, 3], ["b", -7.5, 1, 5], ["a", -1.5, 1, 2],
  ["w", 0.5, 1, 1], ["b", 1.5, 1, 5], ["v", -7.5, 2, 2], ["a", -4.5, 2, 5], ["w", 0.5, 2, 1], ["a", 1.5, 2, 3],
  ["a", -7.5, 3, 4], ["b", -3.5, 3, 3], ["v", 0.5, 3, 3], ["w", 3.5, 3, 1], ["b", 4.5, 3, 2],
];

export const CLOSING: StillBar[] = [
  ["a", -13.5, 1, 4], ["b", -9.5, 1, 3], ["v", -6.5, 1, 5], ["a", -1.5, 1, 3], ["b", 1.5, 1, 4], ["w", 5.5, 1, 2],
  ["a", 7.5, 1, 4], ["b", 11.5, 1, 3], ["v", -14.5, 2, 5], ["a", -9.5, 2, 3], ["b", -6.5, 2, 4], ["w", -2.5, 2, 2],
  ["a", -0.5, 2, 4], ["b", 3.5, 2, 3], ["v", 6.5, 2, 5], ["a", 11.5, 2, 3], ["b", -15.5, 3, 4], ["w", -11.5, 3, 2],
  ["a", -9.5, 3, 4], ["b", -5.5, 3, 3], ["v", -2.5, 3, 5], ["a", 2.5, 3, 3], ["b", 5.5, 3, 4], ["w", 9.5, 3, 2],
  ["a", -13.5, 4, 4], ["b", -9.5, 4, 3], ["v", -6.5, 4, 5], ["a", -1.5, 4, 3], ["b", 1.5, 4, 4], ["w", 5.5, 4, 2],
  ["a", 7.5, 4, 4], ["b", 11.5, 4, 3], ["v", -13.5, 5, 5], ["a", -8.5, 5, 3], ["b", -5.5, 5, 4], ["w", -1.5, 5, 2],
  ["a", 0.5, 5, 4], ["b", 4.5, 5, 3], ["v", 7.5, 5, 5], ["a", 12.5, 5, 3], ["b", -14.5, 6, 4], ["w", -10.5, 6, 2],
  ["a", -8.5, 6, 4], ["b", -4.5, 6, 3], ["v", -1.5, 6, 5], ["a", 3.5, 6, 3], ["b", 6.5, 6, 4], ["w", 10.5, 6, 2],
];

export const shifted = (bars: StillBar[], columns: number): StillBar[] => bars.map(([kind, column, row, nights]) => [kind, column + columns, row, nights]);

export function StillBars({ bars }: { bars: StillBar[] }) {
  return bars.map(([kind, column, row, nights]) => (
    <i key={`${column}:${row}`} className={`st ${kind}`} style={{ "--c": column, "--r": row, "--l": nights } as CSSProperties} />
  ));
}
