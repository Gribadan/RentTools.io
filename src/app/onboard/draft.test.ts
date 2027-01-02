import { afterEach, describe, expect, it, vi } from "vitest";
import { checkLink, customRow, linksToSave, looksPasted, patchRow, platformSlug, presetRow, problemOf, rowsFromDraft, startRows, SWATCH_HEX, type Row } from "./draft";

const AIRBNB = "https://www.airbnb.com/calendar/ical/sample.ics";
const invalid = (url: string, reason: string): Row => ({ ...presetRow("booking"), url, state: "invalid", reason });

describe("rows of the set-up page", () => {
  it("starts with the three platforms and the first guide open", () => {
    expect(startRows().map((row) => [row.platform, row.open])).toEqual([["airbnb", true], ["booking", false], ["vrbo", false]]);
    expect(rowsFromDraft([])).toEqual(startRows());
  });

  it("brings a saved draft back as it was left", () => {
    const own = { ...customRow(startRows()), platform: "my-site", name: "My site", url: "https://example.org/ical", state: "invalid" as const, swatch: "t" as const };
    const links = linksToSave([{ ...presetRow("airbnb"), url: ` ${AIRBNB} `, state: "valid" }, presetRow("booking"), own]);
    expect(links).toEqual([
      { platform: "airbnb", icalExportUrl: AIRBNB, color: SWATCH_HEX.a, lastTestStatus: "valid" },
      { platform: "my-site", icalExportUrl: "https://example.org/ical", customName: "My site", color: SWATCH_HEX.t, lastTestStatus: "invalid" },
    ]);
    const rows = rowsFromDraft(links);
    expect(rows.map((row) => row.platform)).toEqual(["airbnb", "booking", "vrbo", "my-site"]);
    expect(rows[0]).toMatchObject({ url: AIRBNB, state: "valid", step: "give", open: false });
    expect(rows[3]).toMatchObject({ name: "My site", state: "invalid", swatch: "t" });
  });

  it("keeps the usual colour when the saved one is not offered any more", () => {
    expect(rowsFromDraft([{ platform: "vrbo", icalExportUrl: AIRBNB, color: "#123456" }])[2]).toMatchObject({ swatch: "v", state: "fresh" });
  });

  it("has one guide open at a time", () => {
    expect(patchRow(startRows(), "vrbo", { open: true }).map((row) => row.open)).toEqual([false, false, true]);
    expect(patchRow(startRows(), "vrbo", { url: AIRBNB }).map((row) => row.open)).toEqual([true, false, false]);
  });
});

describe("platformSlug", () => {
  const row = { ...customRow([]), id: "one" };
  it("never lets two platforms share one of our links", () => {
    expect(platformSlug("Мой сайт", row, [])).toBe("moy-sayt");
    expect(platformSlug("Airbnb", row, [])).toBe("airbnb-2");
    expect(platformSlug("My site", row, [{ ...row, id: "two", platform: "my-site" }])).toBe("my-site-2");
    expect(platformSlug("  ", row, [])).toBe("custom-one");
  });
});

describe("checking a link", () => {
  afterEach(() => vi.unstubAllGlobals());
  const answer = (status: number, body: object) => vi.stubGlobal("fetch", async () => new Response(JSON.stringify(body), { status }));

  it("checks a pasted link at once and waits while one is being typed", () => {
    expect(looksPasted("", AIRBNB)).toBe(true);
    expect(looksPasted("https://www.air", "https://www.airb")).toBe(false);
  });

  it("tells a listing page from a calendar that does not open", () => {
    expect(problemOf(invalid("https://www.booking.com/hotel/sample.html", "not_ical"))).toBe("listing");
    expect(problemOf(invalid(AIRBNB, "not_ical"))).toBe("notCalendar");
    expect(problemOf(invalid("www.airbnb.com", "bad_url"))).toBe("badUrl");
    expect(problemOf(invalid(AIRBNB, "unreachable"))).toBe("unreachable");
    expect(problemOf(presetRow("airbnb"))).toBeNull();
  });

  it("does not blame the link when the check itself failed", async () => {
    answer(429, { ok: false, reason: "rate_limited" });
    const limited = await checkLink(AIRBNB);
    expect(problemOf({ ...presetRow("airbnb"), url: AIRBNB, ...limited })).toBe("tooMany");
    vi.stubGlobal("fetch", async () => { throw new TypeError("offline"); });
    expect(problemOf({ ...presetRow("airbnb"), url: AIRBNB, ...(await checkLink(AIRBNB)) })).toBe("unchecked");
  });

  it("passes the verdict on", async () => {
    answer(200, { ok: true });
    expect((await checkLink(AIRBNB)).state).toBe("valid");
    answer(200, { ok: false, reason: "not_ical" });
    expect(await checkLink(AIRBNB)).toEqual({ state: "invalid", reason: "not_ical" });
  });
});
