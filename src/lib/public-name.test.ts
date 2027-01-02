import { describe, expect, it } from "vitest";
import { commenterName, publicUsername } from "./public-name";

describe("public names", () => {
  it("keeps a chosen username", () => {
    expect(publicUsername("synthetic-host")).toBe("synthetic-host");
    expect(commenterName(" synthetic-host ", "en")).toBe("synthetic-host");
  });

  it.each(["host@example.com", " host@example.com ", "@example.com", "host+tag@example.co.uk"])("never returns any part of an address: %s", (address) => {
    expect(publicUsername(address)).toBeNull();
    for (const locale of ["en", "ru", "de", "fr", "es"] as const) {
      expect(commenterName(address, locale)).not.toMatch(/@|host|example/i);
    }
  });

  it("names deleted accounts in the reader's language", () => {
    expect(commenterName(null, "ru")).toBe("Удалённый аккаунт");
    expect(commenterName(undefined, "en")).toBe("Deleted account");
  });
});
