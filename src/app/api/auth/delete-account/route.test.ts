import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const { prisma, jar, clearSession, verifyPassword } = vi.hoisted(() => {
  const erase = (table: string) => ({ deleteMany: vi.fn((args: unknown) => ({ table, args })) });
  return {
    prisma: {
      user: { findUnique: vi.fn(), count: vi.fn(), delete: vi.fn((args: unknown) => ({ table: "user", args })) },
      extractionLog: erase("extractionLog"),
      auditLog: erase("auditLog"),
      syncLog: erase("syncLog"),
      feedback: erase("feedback"),
      emailCode: erase("emailCode"),
      onboardingDraft: erase("onboardingDraft"),
      $transaction: vi.fn(),
    },
    jar: { get: vi.fn(), delete: vi.fn() },
    clearSession: vi.fn(),
    verifyPassword: vi.fn(),
  };
});
vi.mock("@/lib/prisma", () => ({ prisma }));
vi.mock("next/headers", () => ({ cookies: async () => jar }));
vi.mock("@/lib/auth", () => ({ getSession: async () => ({ userId: 10, username: "host@example.com", role: "user" }), verifyPassword, clearSession }));
vi.mock("@/lib/onboarding", () => ({ ONBOARD_COOKIE: "onboard" }));

import { POST } from "./route";

const ask = (body: object) => POST(new NextRequest("http://localhost/api/auth/delete-account", { method: "POST", body: JSON.stringify(body) }));
const confirmed = { confirmUsername: "host@example.com", password: "plum-river-204" };

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
  prisma.$transaction.mockResolvedValue([]);
  verifyPassword.mockResolvedValue(true);
  jar.get.mockReturnValue({ value: "draft-token" });
  prisma.user.findUnique.mockResolvedValue({
    id: 10, username: "host@example.com", email: "second@example.com", password: "hash", role: "user", hasPassword: true, properties: [{ id: 1 }, { id: 2 }],
  });
});

describe("account deletion", () => {
  it("erases everything that is not tied to the account by the database, in one transaction", async () => {
    expect((await ask(confirmed)).status).toBe(200);
    const addresses = { in: ["host@example.com", "second@example.com"] };
    expect(prisma.$transaction).toHaveBeenCalledTimes(1);
    expect(prisma.$transaction.mock.calls[0][0]).toEqual([
      { table: "extractionLog", args: { where: { userId: 10 } } },
      { table: "auditLog", args: { where: { userId: 10 } } },
      { table: "syncLog", args: { where: { propertyId: { in: [1, 2] } } } },
      { table: "feedback", args: { where: { OR: [{ userId: 10 }, { contactEmail: addresses }] } } },
      { table: "emailCode", args: { where: { OR: [{ userId: 10 }, { email: addresses }] } } },
      { table: "onboardingDraft", args: { where: { OR: [{ claimedByUserId: 10 }, { sessionToken: "draft-token" }] } } },
      { table: "user", args: { where: { id: 10 } } },
    ]);
    expect(jar.delete).toHaveBeenCalledWith("onboard");
    expect(clearSession).toHaveBeenCalled();
  });

  it("looks up no drafts by an absent cookie", async () => {
    jar.get.mockReturnValue(undefined);
    await ask(confirmed);
    expect(prisma.onboardingDraft.deleteMany).toHaveBeenCalledWith({ where: { OR: [{ claimedByUserId: 10 }] } });
  });

  it.each([
    ["another name", { ...confirmed, confirmUsername: "x" }, 400],
    ["no password", { ...confirmed, password: "" }, 400],
  ])("erases nothing with %s", async (_, body, status) => {
    expect((await ask(body)).status).toBe(status);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("erases nothing with a wrong password", async () => {
    verifyPassword.mockResolvedValue(false);
    expect((await ask(confirmed)).status).toBe(403);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("keeps the session when the transaction fails", async () => {
    prisma.$transaction.mockRejectedValue(new Error("locked"));
    expect((await ask(confirmed)).status).toBe(500);
    expect(clearSession).not.toHaveBeenCalled();
  });
});
