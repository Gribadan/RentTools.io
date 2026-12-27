import { createElement, type ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "@/lib/i18n/context";
import type { Locale } from "@/lib/i18n/translations";
import { ReservationView } from "./reservation-view";
import type { Reservation } from "@/lib/types";

const base: Reservation = {
  id: 1,
  propertyId: 1,
  name: "Synthetic guest",
  platform: "direct",
  checkIn: "2027-01-06T00:00:00.000Z",
  checkOut: "2027-01-09T00:00:00.000Z",
  createdAt: "2026-01-01T00:00:00.000Z",
};

function renderReservation(reservation = base, locale: Locale = "en"): string {
  const props: ComponentProps<typeof ReservationView> = {
    reservation,
    guests: [],
    propertyName: "Synthetic apartment",
    onGuestsUpdated: () => {},
    onDeleteGuest: () => {},
    onDeleteReservation: () => {},
    onUpdateReservation: () => {},
    onUpdateParent: () => {},
    onUpdateGuest: async () => {},
  };
  return renderToStaticMarkup(
    createElement(I18nProvider, { initialLocale: locale, children: createElement(ReservationView, props) }),
  );
}

afterEach(() => vi.unstubAllEnvs());

describe("reservation card date-only display", () => {
  it.each(["Pacific/Honolulu", "UTC", "Asia/Tokyo"])("keeps header, nights and group dates stable in %s", (timezone) => {
    vi.stubEnv("TZ", timezone);
    const html = renderReservation();
    expect(html).toContain("06 Jan 2027 — 09 Jan 2027");
    expect(html).toContain("3 nights");
    expect(html).toContain("Direct 6-9 January 2027 - Synthetic - Synthetic apartment");
    expect(html).not.toContain("05 Jan 2027");
  });

  it.each(["Pacific/Honolulu", "UTC", "Asia/Tokyo"])("keeps year and month boundaries in %s", (timezone) => {
    vi.stubEnv("TZ", timezone);
    const html = renderReservation({ ...base, checkIn: "2026-12-31T00:00:00.000Z", checkOut: "2027-01-03T00:00:00.000Z" });
    expect(html).toContain("31 Dec 2026 — 03 Jan 2027");
    expect(html).toContain("Direct 31 December 2026-3 January 2027 - Synthetic - Synthetic apartment");
    expect(html).toContain("3 nights");
  });
});

describe("reservation detail localization", () => {
  it.each([
    ["ru", "3 ночи", "января", "Скопировать название группы", "Удалить бронирование"],
    ["de", "3 Nächte", "Januar", "Gruppennamen kopieren", "Buchung löschen"],
    ["fr", "3 nuits", "janvier", "Copier le nom du groupe", "Supprimer la réservation"],
    ["es", "3 noches", "enero", "Copiar nombre del grupo", "Eliminar reserva"],
  ] as const)("uses the selected locale for counts, group dates and controls in %s", (locale, nights, month, copy, remove) => {
    vi.stubEnv("TZ", "Pacific/Honolulu");
    const html = renderReservation(base, locale);
    expect(html).toContain(nights);
    expect(html).toContain(month);
    expect(html).toContain(copy);
    expect(html).toContain(`aria-label="${remove}"`);
    expect(html).not.toContain("Copy group name");
    expect(html).not.toContain("January");
  });

  it("uses calendar dates for a group crossing the new year", () => {
    vi.stubEnv("TZ", "Pacific/Honolulu");
    const html = renderReservation({
      ...base,
      checkIn: "2026-12-31T00:00:00.000Z",
      checkOut: "2027-01-01T00:00:00.000Z",
    }, "fr");
    expect(html).toContain("31 décembre 2026");
    expect(html).toContain("1 janvier 2027");
    expect(html).toContain("1 nuit");
  });

  it("uses Russian count forms without changing a saved group name", () => {
    const html = renderReservation({
      ...base,
      groupName: "Group A",
      checkOut: "2027-01-27T00:00:00.000Z",
    }, "ru");
    expect(html).toContain("21 ночь");
    expect(html).toContain("22 дня");
    expect(html).toContain('value="Group A"');
  });
});
