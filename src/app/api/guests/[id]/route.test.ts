import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const { prisma, logAudit } = vi.hoisted(() => ({
  prisma: { guest: { findUnique: vi.fn(), update: vi.fn() } },
  logAudit: vi.fn(),
}));
vi.mock("@/lib/prisma", () => ({ prisma }));
vi.mock("@/lib/audit", () => ({ logAudit }));
vi.mock("@/lib/auth", () => ({ getSession: async () => ({ userId: 10, role: "user" }) }));
vi.mock("@/lib/ownership", () => ({ canManageProperty: async () => true }));

import { PATCH } from "./route";

beforeEach(() => {
  prisma.guest.findUnique.mockResolvedValue({ id: 7, reservation: { propertyId: 1 } });
  prisma.guest.update.mockResolvedValue({ id: 7 });
});

describe("guest edit", () => {
  it("writes the changed fields to the history without their values", async () => {
    const body = JSON.stringify({ passportNumber: "FICTION 1", fullName: "Example Guest", dateOfBirth: "01.01.1990" });
    const response = await PATCH(new NextRequest("http://localhost/api/guests/7", { method: "PATCH", body }), { params: Promise.resolve({ id: "7" }) });
    expect(response.status).toBe(200);
    expect(prisma.guest.update.mock.calls[0][0].data.passportNumber).toBe("FICTION1");
    expect(logAudit).toHaveBeenCalledWith(10, "update", "guest", 7, { fullName: true, dateOfBirth: true, passportNumber: true });
  });
});
