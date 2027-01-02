import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const db = vi.hoisted(() => ({ findUnique: vi.fn(), update: vi.fn() }));
vi.mock("@/lib/prisma", () => ({ prisma: { guestFormSubmission: db } }));
vi.stubEnv("GUEST_DATA_ENCRYPTION_KEY", "22".repeat(32));
vi.stubEnv("PUBLIC_APP_URL", "https://renttools.test");
import { decryptGuestData, encryptGuestData } from "@/lib/precheckin-crypto";
import { PUT } from "./draft/route";
import { POST } from "./submit/route";

const fields = [
  { id: "phone", type: "phone", label: "Phone number", required: true },
  { id: "gone", type: "select", label: "Empty choice", required: true, options: [] },
];
const stored = {
  id: 7, securePayload: "", answers: "[]", status: "INVITED", submittedAt: null as Date | null, revokedAt: null as Date | null,
  expiresAt: new Date(Date.now() + 864e5), template: { fields: JSON.stringify(fields) },
};
const reply = { arrival: "18:00", departure: "?", answers: { phone: "+49 30 1234567" } };
let visitor = 0;
const call = (handler: typeof POST, body: unknown, changes: object = {}, origin = "https://renttools.test") => {
  db.findUnique.mockResolvedValue({ ...stored, ...changes });
  const headers = { "content-type": "application/json", origin, "x-forwarded-for": `192.0.2.${++visitor}` };
  const token = `sample-token-${visitor}`.padEnd(40, "x");
  return handler(new NextRequest("https://renttools.test/api/g/x", { method: "POST", headers, body: JSON.stringify(body) }), { params: Promise.resolve({ token }) });
};
const saved = () => db.update.mock.calls[0][0].data;

describe("guest form writes", () => {
  beforeEach(() => {
    db.findUnique.mockReset();
    db.update.mockReset();
  });

  it("stores the answers encrypted and asks for nothing else", async () => {
    expect((await call(POST, reply)).status).toBe(200);
    expect(saved()).toMatchObject({ status: "COMPLETE", answers: "[]", submittedAt: expect.any(Date) });
    expect(decryptGuestData(saved().securePayload)).toMatchObject({ expectedArrivalTime: "18:00", expectedDepartureTime: "?", travelers: [] });
  });

  it("names every wrong answer and saves nothing", async () => {
    const response = await call(POST, { arrival: "", departure: "27:00", answers: { phone: "12" } });
    expect(response.status).toBe(400);
    expect((await response.json()).issues).toEqual({ arrival: "time", departure: "clock", answers: { phone: "phone" } });
    expect(db.update).not.toHaveBeenCalled();
  });

  it("takes changes after sending and keeps the host's decision about travelers", async () => {
    const securePayload = encryptGuestData({ version: 1, travelers: [{ clientId: "lead" }], customAnswers: [] });
    const response = await call(POST, reply, { status: "OWNER_APPROVED", submittedAt: new Date(), securePayload });
    expect(response.status).toBe(200);
    expect(saved().status).toBe("OWNER_APPROVED");
    expect(decryptGuestData(saved().securePayload)).toMatchObject({ travelers: [{ clientId: "lead" }] });
  });

  it("saves an unfinished form without marking a sent one as unfinished", async () => {
    await call(PUT, { arrival: "18:00", answers: { phone: "+49" } });
    expect(saved().status).toBe("IN_PROGRESS");
    db.update.mockReset();
    await call(PUT, { arrival: "18:00" }, { status: "COMPLETE", submittedAt: new Date() });
    expect(saved()).not.toHaveProperty("status");
  });

  it.each([
    [410, { revokedAt: new Date() }],
    [410, { expiresAt: new Date(0) }],
  ])("answers %s on a closed link", async (status, changes) => {
    expect((await call(POST, reply, changes)).status).toBe(status);
    expect((await call(PUT, reply, changes)).status).toBe(status);
    expect(db.update).not.toHaveBeenCalled();
  });

  it("refuses another site", async () => {
    expect((await call(POST, reply, {}, "https://other.test")).status).toBe(403);
  });
});
