import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const visitor = vi.hoisted(() => ({ locale: "ru", path: "/ru", session: null as null | { userId: number } }));
vi.mock("next/navigation", () => ({ usePathname: () => visitor.path }));
vi.mock("@/lib/i18n/context", () => ({ useI18n: () => ({ locale: visitor.locale, setLocale: () => undefined }) }));
vi.mock("@/lib/session-context", () => ({ useSession: () => visitor.session }));
import { MarketingHeader } from "./marketing-header";
import { SupportProvider } from "./project-support";

const header = () => renderToStaticMarkup(<MarketingHeader />);

describe("MarketingHeader", () => {
  beforeEach(() => Object.assign(visitor, { locale: "ru", path: "/ru", session: null }));

  it("offers signing in and starting, in the language of the page", () => {
    expect(header()).toContain('href="/ru/login"');
    expect(header()).toContain('href="/ru/onboard"');
  });

  it("does not link to the page it stands on", () => {
    visitor.path = "/ru/login";
    expect(header()).not.toContain('href="/ru/login"');
    visitor.path = "/onboard";
    expect(header()).not.toContain("onboard");
  });

  it("gives a signed-in host the dashboard instead", () => {
    visitor.session = { userId: 1 };
    expect(header()).toContain('href="/dashboard"');
    expect(header()).not.toContain("/login");
  });

  it("marks the blog on every blog page", () => {
    visitor.path = "/ru/blog/some-article";
    expect(header()).toContain('aria-current="page"');
  });

  it("shows the support button only when a payment link is set", () => {
    const withLink = (url: string | null) => renderToStaticMarkup(<SupportProvider url={url}><MarketingHeader /></SupportProvider>);
    expect(withLink("https://www.paypal.com/qrcodes/p2pqrc/sample")).toContain("Поддержать");
    expect(withLink(null)).not.toContain("Поддержать");
  });
});
