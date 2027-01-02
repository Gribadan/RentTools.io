import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const findUnique = vi.hoisted(() => vi.fn());
vi.mock("@/lib/prisma", () => ({ prisma: { propertyManagerInvite: { findUnique } } }));
vi.mock("@/lib/auth", () => ({ getSession: async () => ({ userId: 10 }) }));
vi.mock("@/lib/audit", () => ({ logAudit: vi.fn() }));
import { GET } from "./route";

const invite = {
  propertyId: 7, property: { id: 7, name: "Sample flat", userId: 3 }, createdBy: { username: "owner" },
  revokedAt: null, acceptedById: null as number | null, expiresAt: new Date(Date.now() + 60_000),
};
const status = async (changes: object) => {
  findUnique.mockResolvedValue({ ...invite, ...changes });
  const response = await GET(new NextRequest("https://renttools.io/api/property-manager-invites/accept?token=sample"));
  return ((await response.json()) as { status: string }).status;
};

describe("invitation preview", () => {
  beforeEach(() => findUnique.mockReset());

  it("tells the owner that the property is already theirs", async () => {
    expect(await status({ property: { ...invite.property, userId: 10 } })).toBe("own");
  });

  it.each([
    ["valid", {}],
    ["already_accepted", { acceptedById: 10 }],
    ["used", { acceptedById: 11 }],
    ["expired", { expiresAt: new Date(0) }],
    ["revoked", { revokedAt: new Date(0) }],
  ])("answers %s", async (expected, changes) => {
    expect(await status(changes)).toBe(expected);
  });
});
