export type Platform = 0 | 1 | 2;

export interface Booking {
  id: string;
  /** First of the three rows that belong to one property. */
  base: number;
  own: Platform;
  start: number;
  nights: number;
  /** Where the loop of a background booking begins, in seconds. */
  delay: number;
}

const list = (prefix: string, rows: [number, Platform, number, number, number][]): Booking[] =>
  rows.map(([base, own, start, nights, delay], index) => ({ id: `${prefix}${index}`, base, own, start, nights, delay }));

export const WIDE = list("w", [
  [1, 2, -12.5, 3, 1], [1, 0, -8.5, 4, 4], [1, 1, 4.5, 3, 10], [1, 0, 9.5, 4, 2.5],
  [5, 1, -12.5, 4, 7], [5, 2, -6.5, 3, 8.5], [5, 0, 3.5, 4, 5.5], [5, 2, 9.5, 3, 11.5],
]);

export const PHONE = list("p", [[1, 0, -4.5, 3, 4], [1, 1, 1.5, 3, 9], [5, 2, -4.5, 3, 11], [5, 0, 1.5, 3, 6]]);

const SUGGESTED: [base: number, own: Platform, column: number][] = [[1, 2, 7.5], [5, 1, -8.5], [5, 2, 7.5], [1, 1, -6.5], [5, 0, 4.5]];
export const MAX_SUGGESTED = SUGGESTED.length;

export interface Game {
  mine: Booking[];
  /** Background bookings that gave way to the visitor's own. */
  gone: string[];
  /** Booking that refused the last tap. */
  refused: string | null;
  tries: number;
}

export const EMPTY: Game = { mine: [], gone: [], refused: null, tries: 0 };

type Visible = (booking: Booking) => boolean;

/** The text covers the middle of the schedule, so only the sides can be booked. */
export const bookable = (column: number) => column <= -5.5 || column >= 4.5;

const covers = (booking: Booking, base: number, start: number, nights: number) =>
  booking.base === base && start < booking.start + booking.nights && start + nights > booking.start;

export function bookingAt(game: Game, base: number, column: number, visible: Visible) {
  return game.mine.find((booking) => covers(booking, base, column, 1))
    ?? WIDE.find((booking) => !game.gone.includes(booking.id) && covers(booking, base, column, 1) && visible(booking));
}

/** Two nights when the neighbour is free, otherwise one. */
export function fit(game: Game, base: number, column: number, visible: Visible): [start: number, nights: number] {
  const free = (night: number) => bookable(night) && !bookingAt(game, base, night, visible);
  if (free(column + 1)) return [column, 2];
  if (free(column - 1)) return [column - 1, 2];
  return [column, 1];
}

export function book(game: Game, base: number, own: Platform, column: number, visible: Visible): Game {
  const taken = bookingAt(game, base, column, visible);
  if (taken) return { ...game, refused: taken.id, tries: game.tries + 1 };
  const [start, nights] = fit(game, base, column, visible);
  const gone = WIDE.filter((booking) => covers(booking, base, start, nights)).map((booking) => booking.id);
  return {
    mine: [...game.mine, { id: `m${game.mine.length}`, base, own, start, nights, delay: 0 }],
    gone: [...new Set([...game.gone, ...gone])],
    refused: null,
    tries: game.tries,
  };
}

/** What the "show me" button does: the next booking of the script, or a clean schedule. */
export function suggest(game: Game, visible: Visible): Game {
  if (game.mine.length >= MAX_SUGGESTED) return EMPTY;
  const open = SUGGESTED.filter(([base, , column]) => !game.mine.some((booking) => covers(booking, base, column, 2)));
  const next = open.find(([base, , column]) => !bookingAt(game, base, column, visible)) ?? open[0];
  if (!next) return EMPTY;
  const [base, own, column] = next;
  return book(game, base, own, column, () => false);
}
