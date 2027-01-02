import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const findUnique = vi.hoisted(() => vi.fn());
const claimOnboardingDraft = vi.hoisted(() => vi.fn());
vi.mock("@/lib/prisma", () => ({ prisma: { user: { findUnique, update: vi.fn() } } }));
vi.mock("@/lib/auth", () => ({ createSession: vi.fn(), verifyPassword: async (given: string) => given === "right" }));
vi.mock("@/lib/onboarding", () => ({ claimOnboardingDraft }));
import { POST } from "./route";

const signIn = (password: string) =>
  POST(new NextRequest("https://renttools.io/api/auth/login", { method: "POST", body: JSON.stringify({ username: "sample-host", password }) }));

describe("password sign-in", () => {
  beforeEach(() => {
    claimOnboardingDraft.mockReset();
    findUnique.mockResolvedValue({ id: 10, username: "sample-host", role: "user", password: "hash", suspendedAt: null });
  });

  it("brings the calendars set up before sign-in into the account", async () => {
    expect((await signIn("right")).status).toBe(200);
    expect(claimOnboardingDraft).toHaveBeenCalledWith(10);
  });

  it("leaves them alone after a wrong password", async () => {
    expect((await signIn("wrong")).status).toBe(401);
    expect(claimOnboardingDraft).not.toHaveBeenCalled();
  });

  it("does not give a cleaner a property", async () => {
    findUnique.mockResolvedValue({ id: 11, username: "sample-cleaner", role: "cleaner", password: "hash", suspendedAt: null });
    expect((await signIn("right")).status).toBe(200);
    expect(claimOnboardingDraft).not.toHaveBeenCalled();
  });
});
