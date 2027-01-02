import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { HOME_COPY } from "@/lib/i18n/home-copy";
import type { Locale } from "@/lib/i18n/translations";

const visitor = vi.hoisted(() => ({ locale: "ru", session: null as null | { userId: number } }));
const redirect = vi.hoisted(() => vi.fn((to: string) => { throw new Error(`redirect ${to}`); }));
vi.mock("next/navigation", () => ({ redirect, usePathname: () => "/", useRouter: () => ({}) }));
vi.mock("@/lib/auth", () => ({ getSession: async () => visitor.session }));
vi.mock("@/lib/seo", () => ({ applySeoOverrides: async (base: object) => base }));
vi.mock("@/lib/i18n/server", () => ({ getLocale: async () => visitor.locale }));
vi.mock("@/lib/i18n/context", () => ({ useI18n: () => ({ locale: visitor.locale, setLocale: () => undefined }) }));
vi.mock("@/components/google-one-tap", () => ({ GoogleOneTap: () => null }));
import HomePage from "./page";

const LOCALES = Object.keys(HOME_COPY) as Locale[];
const shape = (value: unknown): unknown =>
  Array.isArray(value) ? value.map(shape)
    : value && typeof value === "object" ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]))
      : typeof value;

describe("home page", () => {
  beforeEach(() => Object.assign(visitor, { locale: "ru", session: null }));

  it("sends a signed-in host to the dashboard", async () => {
    visitor.session = { userId: 1 };
    await expect(HomePage()).rejects.toThrow("redirect /dashboard");
  });

  it.each(LOCALES)("speaks %s everywhere and links to pages in the same language", async (locale) => {
    visitor.locale = locale;
    const html = renderToStaticMarkup(await HomePage());
    const prefix = locale === "en" ? "" : `/${locale}`;
    expect(html).toContain(`href="${prefix}/onboard"`);
    expect(html).toContain(`href="${prefix}/privacy"`);
    expect(html).toContain(HOME_COPY[locale].hero.start);
    expect(html).toContain(`"inLanguage":"${locale}"`);
  });

  it.each(LOCALES)("has every text in %s", (locale) => {
    expect(shape(HOME_COPY[locale])).toEqual(shape(HOME_COPY.en));
    const { title, lead, taken, booked } = HOME_COPY[locale].hero;
    expect(title.split("*")).toHaveLength(3);
    expect(title.split("\n")).toHaveLength(2);
    expect(lead.split("**")).toHaveLength(5);
    expect(taken).toContain("{own}");
    expect(booked).toContain("{own}");
    expect(booked).toContain("{rest}");
  });

  it.each(LOCALES)("shows an example search that finds someone in %s", (locale) => {
    const { query, people } = HOME_COPY[locale].search;
    expect(people.filter(([name]) => name.includes(query))).toHaveLength(2);
  });
});
