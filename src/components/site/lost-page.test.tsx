import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const visitor = vi.hoisted(() => ({ locale: "ru", session: null as null | { userId: number } }));
vi.mock("@/lib/i18n/context", () => ({ useI18n: () => ({ locale: visitor.locale }) }));
vi.mock("@/lib/session-context", () => ({ useSession: () => visitor.session }));
vi.mock("@/components/marketing-header", () => ({ MarketingHeader: () => null }));
import { FailedPage, LostPage } from "./lost-page";

const links = (html: string) => [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);

describe("LostPage", () => {
  beforeEach(() => {
    visitor.locale = "ru";
    visitor.session = null;
  });

  it("leads a visitor to the home page in their language", () => {
    expect(links(renderToStaticMarkup(<LostPage what="page" />))).toEqual(["/ru", "/ru/blog"]);
  });

  it("leads a signed-in host to the dashboard", () => {
    visitor.session = { userId: 1 };
    expect(links(renderToStaticMarkup(<LostPage what="page" />))[0]).toBe("/dashboard");
  });

  it("leads from a missing article to the blog, signed in or not", () => {
    visitor.session = { userId: 1 };
    expect(links(renderToStaticMarkup(<LostPage what="post" />))).toEqual(["/ru/blog", "/ru"]);
  });
});

describe("FailedPage", () => {
  it("shows the error code and says when the second try failed too", () => {
    const html = (again: boolean, code?: string) => renderToStaticMarkup(<FailedPage code={code} retrying={false} failedAgain={again} onRetry={() => undefined} />);
    expect(html(false, "12345")).toContain("12345");
    expect(html(false)).not.toContain("Код ошибки");
    expect(html(true)).toContain("Снова не получилось");
  });
});
