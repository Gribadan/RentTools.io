import { beforeEach, describe, expect, it, vi } from "vitest";

const { prisma } = vi.hoisted(() => {
  const many = () => ({ findMany: vi.fn() });
  return {
    prisma: {
      user: { findUnique: vi.fn() }, property: many(), auditLog: many(), extractionLog: many(), propertyManager: many(),
      propertyManagerInvite: many(), cleaner: many(), blogComment: many(), feedback: many(), syncLog: many(),
    },
  };
});
vi.mock("@/lib/prisma", () => ({ prisma }));
vi.mock("@/lib/precheckin-crypto", () => ({
  decryptGuestData: (text: string) => {
    if (text === "broken") throw new Error("bad key");
    return { passportNumber: text, draft: { arrival: "not sent yet" } };
  },
}));

import { collectAccountData } from "./account-export";

const submission = (id: number, securePayload: string) => ({
  id, templateId: 3, status: "submitted", createdAt: "a", submittedAt: "b", answers: '[{"q":"Arrival","a":"18:00"}]', securePayload, token: "secret-token", tokenHash: "secret-hash",
});

beforeEach(() => {
  vi.clearAllMocks();
  for (const table of Object.values(prisma)) if ("findMany" in table) table.findMany.mockResolvedValue([]);
  prisma.user.findUnique.mockResolvedValue({ id: 10, email: "host@example.com" });
  prisma.property.findMany.mockResolvedValue([
    { id: 1, reservations: [{ id: 5, guests: [{ id: 7, passportNumber: "FICTION1" }], guestFormSubmissions: [submission(8, "FICTION2"), submission(9, "broken"), submission(11, "")] }] },
  ]);
  prisma.cleaner.findMany.mockResolvedValue([{ id: 20 }]);
  prisma.blogComment.findMany.mockResolvedValue([{ id: 21 }]);
  prisma.feedback.findMany.mockResolvedValue([{ id: 22 }]);
  prisma.syncLog.findMany.mockResolvedValue([{ id: 23 }]);
});

describe("data export", () => {
  it("holds the address, form answers, cleaners, comments, feedback and logs", async () => {
    const data = await collectAccountData(10, false);
    expect(data.user?.email).toBe("host@example.com");
    expect([data.cleaners, data.blogComments, data.feedback, data.syncLogs]).toEqual([[{ id: 20 }], [{ id: 21 }], [{ id: 22 }], [{ id: 23 }]]);
    const [full, broken, empty] = data.properties[0].reservations[0].guestFormSubmissions;
    expect(full).toMatchObject({ answers: [{ q: "Arrival", a: "18:00" }], details: { passportNumber: "FICTION2" } });
    expect([broken.details, empty.details]).toEqual([null, null]);
  });

  it("asks only for the user's own rows", async () => {
    await collectAccountData(10, false);
    expect(prisma.property.findMany.mock.calls[0][0].where).toEqual({ userId: 10 });
    expect(prisma.cleaner.findMany.mock.calls[0][0].where).toEqual({ ownerUserId: 10 });
    expect(prisma.blogComment.findMany.mock.calls[0][0].where).toEqual({ userId: 10 });
    expect(prisma.feedback.findMany.mock.calls[0][0].where).toEqual({ userId: 10 });
    expect(prisma.syncLog.findMany.mock.calls[0][0].where).toEqual({ propertyId: { in: [1] } });
  });

  it("leaves out answers the guest has not sent", async () => {
    expect(JSON.stringify(await collectAccountData(10, false))).not.toContain("not sent yet");
  });

  it("carries no link tokens", async () => {
    expect(JSON.stringify(await collectAccountData(10, false))).not.toContain("secret-");
  });

  it("hides documents from an impersonating superadmin", async () => {
    const text = JSON.stringify(await collectAccountData(10, true));
    expect(text).not.toContain("FICTION");
  });
});
