import { describe, expect, it } from "vitest";
import { GUEST_REPLY_COPY } from "./guest-reply-copy";

const shape = (value: unknown): unknown =>
  value && typeof value === "object" ? Object.fromEntries(Object.entries(value).filter(([key]) => !["one", "few", "many"].includes(key) || typeof (value as Record<string, unknown>).other !== "string").map(([key, entry]) => [key, shape(entry)])) : typeof value;

describe("guest form texts", () => {
  it.each(Object.entries(GUEST_REPLY_COPY))("%s has every text", (_, copy) => {
    expect(shape(copy)).toEqual(shape(GUEST_REPLY_COPY.en));
    for (const headline of [copy.done("1").title, copy.already("1").title, copy.dead.title, copy.off.title, copy.broken.title]) expect(headline.split("*")).toHaveLength(3);
  });

  it("greets with and without a name", () => {
    expect(GUEST_REPLY_COPY.en.hello("Anna")).toBe("Anna, please answer before you arrive.");
    expect(GUEST_REPLY_COPY.en.hello("")).toBe("Please answer before you arrive.");
  });
});
