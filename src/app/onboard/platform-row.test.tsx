import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { Locale } from "@/lib/i18n/translations";
import { ONBOARD_COPY } from "./copy";
import { customRow, presetRow, type Row } from "./draft";
import { PlatformRow } from "./platform-row";

const LINK = "https://www.airbnb.com/calendar/ical/sample.ics";
const noop = () => undefined;
const render = (row: Row, props: { named?: boolean; feed?: string | null; locale?: Locale } = {}) => renderToStaticMarkup(
  <PlatformRow row={row} t={ONBOARD_COPY[props.locale ?? "ru"]} named={props.named ?? true} feed={props.feed === undefined ? "https://example.org/feed.ics" : props.feed} copied={false}
    onUrl={noop} onCheck={noop} onName={noop} onPatch={noop} onPaint={noop} onCopy={noop} onRemove={noop} onNameProperty={noop} />,
);

describe("PlatformRow", () => {
  it("shows where to find the link before anything is pasted", () => {
    const html = render({ ...presetRow("booking"), open: true });
    expect(html).toContain("Где взять ссылку в Booking.com");
    expect(html).toContain("<mark>ical</mark>");
    expect(html).not.toContain("Убрать площадку");
  });

  it("gives our link after a good one, and asks for a name first", () => {
    const row: Row = { ...presetRow("airbnb"), url: LINK, state: "valid", step: "give", open: true };
    expect(render(row)).toContain("https://example.org/feed.ics");
    expect(render(row, { feed: null })).toContain('aria-disabled="true"');
    expect(render(row, { named: false })).toContain("Назвать объект");
    expect(render(row, { named: false })).not.toContain("example.org");
  });

  it("ties the error to its field and offers another try", () => {
    const html = render({ ...presetRow("airbnb"), url: LINK, state: "invalid", reason: "unreachable" });
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain("Ссылка не открылась");
    expect(html).toContain("Ещё раз");
  });

  it("lets a host name a platform of their own", () => {
    const html = render({ ...customRow([]), name: "Мой сайт", step: "give" });
    expect(html).toContain('aria-label="Название площадки"');
    expect(html).toContain("Наша ссылка для Мой сайт");
  });
});

describe("texts", () => {
  const shape = (value: unknown, path = ""): string[] => {
    if (Array.isArray(value)) return [`${path}:${value.length}`, ...value.flatMap((item) => shape(item))];
    if (value && typeof value === "object") return Object.entries(value).flatMap(([key, item]) => shape(item, `${path}.${key}`));
    if (typeof value === "string") expect(value.trim(), path).not.toBe("");
    return [path];
  };

  it.each(["ru", "de", "fr", "es"] as const)("has every text and step in %s", (locale) => {
    expect(shape(ONBOARD_COPY[locale])).toEqual(shape(ONBOARD_COPY.en));
    expect(ONBOARD_COPY[locale].title.split("*")).toHaveLength(3);
    expect(ONBOARD_COPY[locale].finish.some(1, 2)).toMatch(/1.*2/);
  });
});
