import { describe, expect, it } from "vitest";
import { book, bookable, bookingAt, EMPTY, fit, MAX_SUGGESTED, suggest, WIDE } from "./schedule-game";

const shown = () => true;
const hidden = () => false;

describe("the schedule on the home page", () => {
  it("keeps the middle, where the heading stands, free of bookings", () => {
    expect(bookable(-5.5)).toBe(true);
    expect(bookable(0.5)).toBe(false);
    expect(bookable(4.5)).toBe(true);
  });

  it("books two free nights on the tapped platform", () => {
    const game = book(EMPTY, 1, 0, 7.5, shown);
    expect(game.mine).toEqual([{ id: "m0", base: 1, own: 0, start: 7.5, nights: 2, delay: 0 }]);
    expect(game.refused).toBeNull();
  });

  it("refuses nights of another booking and counts the attempts", () => {
    const once = book(EMPTY, 1, 0, 4.5, shown);
    expect(once.mine).toHaveLength(0);
    expect(once.refused).toBe(bookingAt(EMPTY, 1, 4.5, shown)?.id);
    expect(book(once, 1, 0, 4.5, shown).tries).toBe(2);
  });

  it("lets a booking replace a background one that has left the screen", () => {
    const game = book(EMPTY, 1, 2, 4.5, hidden);
    expect(game.mine).toHaveLength(1);
    expect(game.gone).toEqual([WIDE[2].id]);
  });

  it("takes one night when both neighbours are busy", () => {
    const left = book(EMPTY, 1, 0, 9.5, hidden);
    const both = book(left, 1, 0, 6.5, hidden);
    expect(fit(both, 1, 8.5, hidden)).toEqual([8.5, 1]);
  });

  it("plays the whole script without overlaps and then clears", () => {
    let game = EMPTY;
    for (let step = 0; step < MAX_SUGGESTED; step += 1) game = suggest(game, shown);
    expect(game.mine).toHaveLength(MAX_SUGGESTED);
    for (const booking of game.mine) {
      const clash = game.mine.filter((other) => other.base === booking.base && other.start < booking.start + booking.nights && other.start + other.nights > booking.start);
      expect(clash).toHaveLength(1);
    }
    expect(suggest(game, shown)).toEqual(EMPTY);
  });
});
