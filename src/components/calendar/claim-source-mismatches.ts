import type { Reservation } from "@/lib/types";
import { manualDateOverrideKey, toReservationDateInput } from "@/lib/reservation-dates";
import { calendarEventIdentity, linkedSourcePlatform } from "./linked-bookings";
import type { CalendarBar, CalendarEvent } from "./types";

export interface ClaimSourceMismatch {
  reservationId: number;
  reservationName: string;
  platform: string;
  localCheckIn: string;
  localCheckOut: string;
  sourceCheckIn: string;
  sourceCheckOut: string;
  overlapsSource: boolean;
}

export function findClaimSourceMismatches(
  reservations: readonly Reservation[],
  events: readonly CalendarEvent[],
  today: string,
): ClaimSourceMismatch[] {
  const sources = new Map(events.map((event) => [
    calendarEventIdentity(event.platform, event.uid), event,
  ]));
  const mismatches: ClaimSourceMismatch[] = [];

  for (const reservation of reservations) {
    // Only an explicit claim identifies a source whose dates the host
    // expects to see; extensions and inferred legacy links do not.
    if (reservation.linkedEventRole !== "claim" || !reservation.linkedEventUid) continue;
    const platform = linkedSourcePlatform(reservation);
    if (!platform) continue;
    const source = sources.get(calendarEventIdentity(platform, reservation.linkedEventUid));
    if (!source) continue;

    const localCheckIn = toReservationDateInput(reservation.checkIn);
    const localCheckOut = toReservationDateInput(reservation.checkOut);
    const sourceCheckIn = toReservationDateInput(source.startDate);
    const sourceCheckOut = toReservationDateInput(source.endDate);
    if (!localCheckIn || !localCheckOut || !sourceCheckIn || !sourceCheckOut) continue;
    if (localCheckIn >= localCheckOut || sourceCheckIn >= sourceCheckOut) continue;
    if (localCheckIn === sourceCheckIn && localCheckOut === sourceCheckOut) continue;
    // Checkout is exclusive. Either range can still have occupied nights.
    if (localCheckOut <= today && sourceCheckOut <= today) continue;
    if (reservation.manualDateOverride &&
        reservation.manualDateOverride === manualDateOverrideKey(localCheckIn, localCheckOut, sourceCheckIn, sourceCheckOut)) continue;

    mismatches.push({
      reservationId: reservation.id,
      reservationName: reservation.name,
      platform,
      localCheckIn,
      localCheckOut,
      sourceCheckIn,
      sourceCheckOut,
      overlapsSource: localCheckIn < sourceCheckOut && localCheckOut > sourceCheckIn,
    });
  }

  return mismatches;
}

/** Split only for painting. Occupancy, cleaning and exports keep the union.
 * Each part opens the same reservation, never a separate extension menu. */
export function claimDisplayBars(
  bars: readonly CalendarBar[],
  reservations: readonly Reservation[],
  events: readonly CalendarEvent[],
): CalendarBar[] {
  const edits = new Map(reservations
    .filter(r => r.linkedEventRole === "claim" && r.manualDateOverride)
    .map(r => [r.id, r]));
  if (!edits.size) return bars.slice();
  const sources = new Map(events.map(e => [calendarEventIdentity(e.platform, e.uid), e]));
  return bars.flatMap((bar): CalendarBar[] => {
    const edit = bar.reservationId && edits.get(bar.reservationId);
    if (!edit || !bar.eventUid || edit.linkedEventUid !== bar.eventUid ||
        linkedSourcePlatform(edit) !== bar.platform) return [bar];
    const source = sources.get(calendarEventIdentity(bar.platform, bar.eventUid));
    if (!source) return [bar];
    const start = toReservationDateInput(edit.checkIn);
    const end = toReservationDateInput(edit.checkOut);
    const { startDate, endDate } = source;
    if (edit.manualDateOverride !== manualDateOverrideKey(start, end, startDate, endDate)) return [bar];
    // Never label a merged neighbour or a source-only night as Direct.
    const before = start < startDate && bar.startDate === start;
    const after = end > endDate && bar.endDate === end;
    if (!before && !after) return [bar];
    const parts: CalendarBar[] = [];
    if (before) parts.push({ ...bar, endDate: startDate, linkedAfter: true, isManualPart: true });
    parts.push({
      ...bar,
      startDate: before ? startDate : bar.startDate,
      endDate: after ? endDate : bar.endDate,
      linkedBefore: before || bar.linkedBefore,
      linkedAfter: after || bar.linkedAfter,
    });
    if (after) parts.push({ ...bar, startDate: endDate, linkedBefore: true, isManualPart: true });
    return parts;
  });
}
