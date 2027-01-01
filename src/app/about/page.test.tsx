import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { getLocale } from "@/lib/i18n/server";
import { SUPPORTED_LOCALES, SITE_URL } from "@/lib/i18n/alternates";
import { founder, supportUrl } from "@/lib/project";
import AboutPage, { generateMetadata } from "./page";

vi.mock("@/components/marketing-header", () => ({ MarketingHeader: () => null }));
vi.mock("@/lib/i18n/server", () => ({ getLocale: vi.fn() }));

describe("project discovery", () => {
  it.each(SUPPORTED_LOCALES)("links the author and localized canonical page for %s", async locale => {
    vi.mocked(getLocale).mockResolvedValue(locale);
    const canonical = locale === "en" ? "/about" : "/" + locale + "/about";
    const meta = await generateMetadata();
    expect(meta.alternates?.canonical).toBe(canonical);
    expect(meta.alternates?.languages).toMatchObject({ [locale]: canonical, "x-default": "/about" });
    const html = renderToStaticMarkup(await AboutPage());
    expect(html).toContain('href="' + founder.url + '"');
    expect(html).toContain(SITE_URL + canonical);
    expect(html).toContain(founder["@id"]);
    expect(html).not.toContain("paypal.com");
  });

  it("only allows a PayPal QR destination", () => {
    const base = "https://www.paypal.com/qrcodes/p2pqrc/";
    expect(supportUrl(base + "example")).toBe(base + "example");
    for (const url of [undefined, base, base + "../other", base + "example?redirect", "https://example.org/"]) {
      expect(supportUrl(url)).toBeNull();
    }
  });
});
