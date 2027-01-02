import { slugify } from "@/lib/slugify";

export type Swatch = "a" | "b" | "v" | "g" | "t";
export type Preset = "airbnb" | "booking" | "vrbo";
export type LinkState = "empty" | "fresh" | "testing" | "valid" | "invalid" | "error";

export interface DraftLink {
  platform: string;
  customName?: string;
  color?: string;
  icalExportUrl: string;
  lastTestStatus?: "valid" | "invalid";
}

export interface Draft {
  propertyName: string;
  feedSlug: string | null;
  links: DraftLink[];
}

export interface Row {
  id: string;
  platform: string;
  name: string;
  swatch: Swatch;
  url: string;
  state: LinkState;
  reason?: string;
  open: boolean;
  step: "take" | "give";
}

export const PRESETS: Record<Preset, { title: string; swatch: Swatch; example: [string, string, string] }> = {
  airbnb: { title: "Airbnb", swatch: "a", example: ["https://www.airbnb.com/calendar/", "ical", "/12345678.ics?s=…"] },
  booking: { title: "Booking.com", swatch: "b", example: ["https://admin.booking.com/hotel/hoteladmin/", "ical", ".html?t=…"] },
  vrbo: { title: "Vrbo", swatch: "v", example: ["https://www.vrbo.com/", "icalendar", "/1a2b3c.ics"] },
};
export const ANY_EXAMPLE: [string, string, string] = ["https://", "ical", "…/calendar.ics"];

// Drafts keep a hex colour, the page paints with theme colours.
export const SWATCH_HEX: Record<Swatch, string> = { a: "#ff385c", b: "#003580", v: "#7c3aed", g: "#10b981", t: "#0d9488" };
export const SWATCHES = Object.keys(SWATCH_HEX) as Swatch[];

export const isPreset = (platform: string): platform is Preset => Object.hasOwn(PRESETS, platform);

const newId = () => Math.random().toString(36).slice(2, 10);

export function presetRow(platform: Preset): Row {
  return { id: platform, platform, name: "", swatch: PRESETS[platform].swatch, url: "", state: "empty", open: false, step: "take" };
}

export function customRow(rows: Row[]): Row {
  const id = newId();
  const customs = rows.filter((row) => !isPreset(row.platform)).length;
  return { id, platform: `custom-${id}`, name: "", swatch: customs % 2 ? "t" : "g", url: "", state: "empty", open: true, step: "take" };
}

export const startRows = (): Row[] => [{ ...presetRow("airbnb"), open: true }, presetRow("booking"), presetRow("vrbo")];

export function rowsFromDraft(links: DraftLink[]): Row[] {
  if (!links.length) return startRows();
  const saved = (row: Row, link: DraftLink): Row => {
    const swatch = SWATCHES.find((key) => SWATCH_HEX[key] === link.color) ?? row.swatch;
    return { ...row, swatch, url: link.icalExportUrl, state: link.lastTestStatus ?? "fresh", step: link.lastTestStatus === "valid" ? "give" : "take", open: false };
  };
  const rows = (Object.keys(PRESETS) as Preset[]).map((platform) => {
    const link = links.find((item) => item.platform === platform);
    return link ? saved(presetRow(platform), link) : presetRow(platform);
  });
  for (const link of links) {
    if (!isPreset(link.platform)) rows.push(saved({ ...customRow(rows), platform: link.platform, name: link.customName ?? "" }, link));
  }
  return rows;
}

export function linksToSave(rows: Row[]): DraftLink[] {
  return rows.filter((row) => row.url.trim()).map((row) => ({
    platform: row.platform,
    icalExportUrl: row.url.trim(),
    ...(row.name.trim() ? { customName: row.name.trim() } : {}),
    color: SWATCH_HEX[row.swatch],
    ...(row.state === "valid" || row.state === "invalid" ? { lastTestStatus: row.state } : {}),
  }));
}

/** The address part of our link for a platform the host named, free of clashes with the other rows. */
export function platformSlug(name: string, row: Row, rows: Row[]): string {
  if (!name.trim()) return `custom-${row.id}`;
  const base = slugify(name, 24);
  const taken = new Set([...Object.keys(PRESETS), ...rows.filter((other) => other.id !== row.id).map((other) => other.platform)]);
  let slug = base;
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
  return slug;
}

export const patchRow = (rows: Row[], id: string, patch: Partial<Row>): Row[] =>
  rows.map((row) => (row.id === id ? { ...row, ...patch } : patch.open ? { ...row, open: false } : row));

/** Typing adds a character or two at a time, a pasted link arrives whole and can be checked at once. */
export const looksPasted = (before: string, after: string) => after.trim().length - before.length > 10;

export const isConnected = (row: Row) => !isPreset(row.platform) || Boolean(row.url.trim());

export type Problem = "badUrl" | "listing" | "notCalendar" | "unreachable" | "tooMany" | "unchecked";

export function problemOf(row: Row): Problem | null {
  if (row.state === "error") return row.reason === "rate_limited" ? "tooMany" : "unchecked";
  if (row.state !== "invalid") return null;
  if (row.reason === "bad_url" || row.reason === "missing_url") return "badUrl";
  if (row.reason === "unreachable") return "unreachable";
  return /ical|\.ics/i.test(row.url) ? "notCalendar" : "listing";
}

export async function checkLink(url: string): Promise<Pick<Row, "state" | "reason">> {
  try {
    const response = await fetch("/api/onboard/test-platform", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url }) });
    const data = (await response.json()) as { ok?: boolean; reason?: string };
    if (data.ok) return { state: "valid", reason: undefined };
    const checked = response.ok || response.status === 400;
    return { state: checked ? "invalid" : "error", reason: data.reason };
  } catch {
    return { state: "error", reason: "network" };
  }
}
