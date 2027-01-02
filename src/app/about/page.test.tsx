import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { getLocale } from "@/lib/i18n/server";
import { SUPPORTED_LOCALES, SITE_URL } from "@/lib/i18n/alternates";
import { founder, supportUrl } from "@/lib/project";
import type { Locale } from "@/lib/i18n/translations";
import { ABOUT_COPY } from "./copy";
import AboutPage, { generateMetadata } from "./page";

const visitor = vi.hoisted((): { locale: Locale; session: object | null } => ({ locale: "en", session: null }));
vi.mock("@/components/marketing-header", () => ({ MarketingHeader: () => null }));
vi.mock("@/components/site/site-footer", () => ({ SiteFooter: () => null }));
vi.mock("@/lib/i18n/server", () => ({ getLocale: vi.fn() }));
vi.mock("@/lib/i18n/context", () => ({ useI18n: () => ({ locale: visitor.locale }) }));
vi.mock("@/lib/auth", () => ({ getSession: async () => visitor.session }));
vi.mock("@/lib/seo", () => ({ applySeoOverrides: async (base: object) => base }));

describe("project discovery", () => {
  it.each(SUPPORTED_LOCALES)("links the author and localized canonical page for %s", async locale => {
    vi.mocked(getLocale).mockResolvedValue(locale);
    visitor.locale = locale;
    const canonical = locale === "en" ? "/about" : "/" + locale + "/about";
    const meta = await generateMetadata();
    expect(meta.alternates?.canonical).toBe(canonical);
    expect(meta.alternates?.languages).toMatchObject({ [locale]: canonical, "x-default": "/about" });
    const html = renderToStaticMarkup(await AboutPage());
    expect(html).toContain('href="' + founder.url + '"');
    expect(html).toContain(SITE_URL + canonical);
    expect(html).toContain(founder["@id"]);
    expect(html).not.toContain("paypal.com");
    expect(html).not.toMatch(/\{\d\}|\*/);
    expect(meta.description).not.toMatch(/\{\d\}|Asminkin|Асминкин/);
  });

  it.each(SUPPORTED_LOCALES)("has the whole copy in %s", locale => {
    const copy = ABOUT_COPY[locale];
    expect(Object.keys(copy)).toEqual(Object.keys(ABOUT_COPY.ru));
    expect(Object.values(copy).flat().every(Boolean)).toBe(true);
    expect(copy.story.match(/\{\d\}/g)?.sort()).toEqual(["{0}", "{1}", "{2}", "{3}"]);
  });

  it("offers the dashboard to those who are signed in", async () => {
    vi.mocked(getLocale).mockResolvedValue("ru");
    visitor.locale = "ru";
    expect(renderToStaticMarkup(await AboutPage())).toContain('href="/ru/onboard"');
    visitor.session = {};
    const html = renderToStaticMarkup(await AboutPage());
    visitor.session = null;
    expect(html).toContain('href="/dashboard"');
    expect(html).toContain("Открыть панель");
  });

  it("only allows a PayPal QR destination", () => {
    const base = "https://www.paypal.com/qrcodes/p2pqrc/";
    expect(supportUrl(base + "example")).toBe(base + "example");
    for (const url of [undefined, base, base + "../other", base + "example?redirect", "https://example.org/"]) {
      expect(supportUrl(url)).toBeNull();
    }
  });
});
