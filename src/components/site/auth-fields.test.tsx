import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AUTH_COPY } from "@/lib/i18n/auth-copy";
import { passwordIssue } from "@/lib/security/password-strength";
import { NewPassword, safeNext } from "./auth-fields";

describe("safeNext", () => {
  it.each([null, "", "https://example.org/", "//example.org", "/\\example.org", "dashboard"])("sends %s to the dashboard", (raw) => {
    expect(safeNext(raw)).toBe("/dashboard");
  });

  it("keeps an address on this site", () => {
    expect(safeNext("/invite/sample-token")).toBe("/invite/sample-token");
  });
});

describe("NewPassword", () => {
  const hint = (password: string, locale: "en" | "ru" = "en", email = "host@example.com") =>
    renderToStaticMarkup(
      <NewPassword t={AUTH_COPY[locale]} label="Password" value={password} issue={passwordIssue(password, email)} onChange={() => undefined} />,
    );

  it("counts the characters that are still missing", () => {
    expect(hint("")).toContain("At least 8 characters");
    expect(hint("plum-ri")).toContain("1 more character<");
    expect(hint("plum", "ru")).toContain("Ещё 4 знака");
    expect(hint("plu", "ru")).toContain("Ещё 5 знаков");
  });

  it("names what is wrong with a long enough password", () => {
    expect(hint("password1")).toContain("Easy to guess");
    expect(hint("host@example.com")).toContain("Same as the email");
    expect(hint("plum-river-204")).toContain(">Good<");
    expect(hint("слива-река-204")).toContain("Cyrillic");
  });
});
