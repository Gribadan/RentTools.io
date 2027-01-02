import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const { prisma, generateContent, canManageProperty } = vi.hoisted(() => ({
  prisma: { extractionLog: { count: vi.fn(), create: vi.fn() }, reservation: { findUnique: vi.fn() }, guest: { create: vi.fn() } },
  generateContent: vi.fn(),
  canManageProperty: vi.fn(),
}));
vi.mock("@/lib/prisma", () => ({ prisma }));
vi.mock("@/lib/gemini", () => ({ PASSPORT_PROMPT: "", getGeminiModel: async () => ({ generateContent }) }));
vi.mock("@/lib/auth", () => ({ getSession: async () => ({ userId: 10, role: "user" }) }));
vi.mock("@/lib/ownership", () => ({ canManageProperty }));
vi.mock("@/lib/site-settings", () => ({ getSetting: async (_: string, fallback: string) => fallback }));

import { POST } from "./route";

const errors = vi.spyOn(console, "error").mockImplementation(() => {});
const upload = (reservationId: string) => {
  const body = new FormData();
  body.set("reservationId", reservationId);
  body.append("files", new File(["x"], "scan.png", { type: "image/png" }));
  return POST(new NextRequest("http://localhost/api/extract", { method: "POST", body }));
};
const reply = (text: string) => generateContent.mockResolvedValue({ response: { text: () => text } });

beforeEach(() => {
  vi.clearAllMocks();
  prisma.extractionLog.count.mockResolvedValue(0);
  prisma.extractionLog.create.mockResolvedValue({});
  prisma.reservation.findUnique.mockResolvedValue({ propertyId: 1 });
  canManageProperty.mockResolvedValue(true);
});

describe("document reading", () => {
  it("sends nothing to Google for someone else's booking", async () => {
    canManageProperty.mockResolvedValue(false);
    expect((await upload("5")).status).toBe(404);
    expect(generateContent).not.toHaveBeenCalled();
  });

  it.each(["404", "abc"])("answers the same for booking %s, which does not exist", async (id) => {
    prisma.reservation.findUnique.mockResolvedValue(null);
    expect((await upload(id)).status).toBe(404);
    expect(generateContent).not.toHaveBeenCalled();
  });

  it("reads documents for a booking the caller manages", async () => {
    generateContent.mockResolvedValue({ response: { text: () => '[{"type":"passport","fullName":"Example Guest"}]' } });
    prisma.guest.create.mockResolvedValue({ id: 7 });
    expect((await upload("5")).status).toBe(200);
    expect(canManageProperty).toHaveBeenCalledWith(1, 10, "user");
    expect(prisma.guest.create.mock.calls[0][0].data.reservationId).toBe(5);
  });

  it("keeps an unreadable reply out of the log", async () => {
    reply("Passport FICTION1 of Example Guest");
    expect((await upload("5")).status).toBe(200);
    expect(errors).toHaveBeenCalled();
    expect(JSON.stringify(errors.mock.calls)).not.toMatch(/FICTION1|Example Guest/);
  });

  it("keeps the values a database error quotes out of the log", async () => {
    reply('[{"type":"passport","passportNumber":"FICTION1"}]');
    const failure = Object.assign(new Error("Invalid value FICTION1"), { name: "PrismaClientValidationError" });
    prisma.guest.create.mockRejectedValue(failure);
    expect((await upload("5")).status).toBe(500);
    expect(JSON.stringify(errors.mock.calls)).toContain("PrismaClientValidationError");
    expect(JSON.stringify(errors.mock.calls)).not.toContain("FICTION1");
  });
});
