import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import PrivacyPage, { generateMetadata as privacyMetadata } from "@/app/privacy/page";
import TermsPage, { generateMetadata as termsMetadata } from "@/app/terms/page";
import { localePath, SUPPORTED_LOCALES } from "@/lib/i18n/alternates";
import type { Locale } from "@/lib/i18n/translations";

const visitor = vi.hoisted((): { locale: Locale; session: object | null } => ({ locale: "ru", session: null }));
vi.mock("@/lib/i18n/server", () => ({ getLocale: async () => visitor.locale }));
vi.mock("@/lib/i18n/context", () => ({ useI18n: () => ({ locale: visitor.locale }) }));
vi.mock("@/lib/session-context", () => ({ useSession: () => visitor.session }));
vi.mock("@/lib/seo", () => ({ applySeoOverrides: async (base: object) => base }));
vi.mock("@/components/marketing-header", () => ({ MarketingHeader: () => null }));
vi.mock("@/components/site/site-footer", () => ({ SiteFooter: () => null }));

const PAGES = [["/privacy", PrivacyPage, privacyMetadata], ["/terms", TermsPage, termsMetadata]] as const;

beforeEach(() => {
  visitor.locale = "ru";
  visitor.session = null;
});

describe.each(PAGES)("%s", (path, Page, metadata) => {
  it.each(SUPPORTED_LOCALES)("has its own address and siblings in %s", async (locale) => {
    visitor.locale = locale;
    const meta = await metadata();
    expect(meta.alternates?.canonical).toBe(localePath(path, locale));
    expect(Object.keys(meta.alternates?.languages ?? {}).sort()).toEqual([...SUPPORTED_LOCALES, "x-default"].sort());
  });

  it("links every line of the contents to its section", async () => {
    const html = renderToStaticMarkup(await Page());
    const targets = [...html.matchAll(/href="#(p\d+)"/g)].map((match) => match[1]);
    expect(targets.length).toBeGreaterThan(8);
    for (const id of targets) expect(html).toContain(`id="${id}"`);
    expect(html).not.toContain("**");
  });

  it("leads to the profile, through sign-in when needed", async () => {
    expect(renderToStaticMarkup(await Page())).toContain('href="/ru/login?next=%2Fdashboard%2Fadmin%2Faccount%2Fprofile"');
    visitor.session = {};
    expect(renderToStaticMarkup(await Page())).toContain('href="/dashboard/admin/account/profile"');
  });
});

it("links the terms to the privacy policy in the same language", async () => {
  visitor.locale = "de";
  expect(renderToStaticMarkup(await TermsPage())).toContain('href="/de/privacy"');
});
