import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { hostAnswers, readSubmission, withDraft, withReply, type StoredAnswer } from "./guest-form-payload";
import { decryptGuestData, encryptGuestData } from "./precheckin-crypto";

const before = { key: process.env.GUEST_DATA_ENCRYPTION_KEY, version: process.env.GUEST_DATA_ENCRYPTION_KEY_VERSION };
beforeAll(() => {
  process.env.GUEST_DATA_ENCRYPTION_KEY = "11".repeat(32);
  delete process.env.GUEST_DATA_ENCRYPTION_KEY_VERSION;
});
afterAll(() => {
  if (before.key === undefined) delete process.env.GUEST_DATA_ENCRYPTION_KEY;
  else process.env.GUEST_DATA_ENCRYPTION_KEY = before.key;
  if (before.version !== undefined) process.env.GUEST_DATA_ENCRYPTION_KEY_VERSION = before.version;
});

const questions = [{ id: "note", type: "short-text", label: "Any wishes?", required: false }];
const reply = { arrival: "18:00", departure: "?", answers: { note: " Baby cot " } };
const words = { arrival: "Arrival", departure: "Departure", unknown: "Not sure yet" };
const note = (value: string | null): StoredAnswer => ({ fieldId: "note", type: "short-text", label: "Any wishes?", value });
const empty = { securePayload: "", answers: "[]", submittedAt: null };
const sentAt = new Date("2027-01-02");

describe("stored guest answers", () => {
  it("keeps a draft out of the host's sight until it is sent", () => {
    const securePayload = withDraft(empty, reply);
    expect(securePayload).not.toContain("Baby");
    expect(readSubmission({ ...empty, securePayload }, questions)).toEqual({ sent: null, reply });
    expect(hostAnswers(decryptGuestData(securePayload), [], words)).toEqual([]);
  });

  it("shows the host both times and the answers once sent", () => {
    const { securePayload, hasTravelers } = withReply(empty, questions, reply);
    expect(hasTravelers).toBe(false);
    expect(hostAnswers(decryptGuestData(securePayload), [], words)).toEqual([
      { fieldId: "expected-arrival", type: "time", label: "Arrival", value: "18:00" },
      { fieldId: "expected-departure", type: "time", label: "Departure", value: "Not sure yet" },
      note("Baby cot"),
    ]);
  });

  it("keeps what was sent while the guest is changing it", () => {
    const first = { ...empty, submittedAt: sentAt, securePayload: withReply(empty, questions, reply).securePayload };
    const draft = { arrival: "20:00", departure: "09:00", answers: {} };
    const changed = { ...first, securePayload: withDraft(first, draft) };
    const read = readSubmission(changed, questions);
    expect(read.sent?.arrival).toBe("18:00");
    expect(read.reply).toEqual(draft);
    const final = decryptGuestData<Record<string, unknown>>(withReply(changed, questions, draft).securePayload);
    expect(final).not.toHaveProperty("draft");
    expect(final.expectedArrivalTime).toBe("20:00");
  });

  it("reads and carries over answers stored before encryption", () => {
    const legacy = { securePayload: "", answers: JSON.stringify([note("Quiet room")]), submittedAt: sentAt };
    expect(readSubmission(legacy, questions).sent).toEqual({ arrival: "", departure: "", answers: { note: "Quiet room" } });
    const payload = decryptGuestData<{ customAnswers: StoredAnswer[] }>(withDraft(legacy, reply));
    expect(hostAnswers(payload, [], words)).toEqual([note("Quiet room")]);
  });

  it("never loses travelers sent through the earlier form", () => {
    const travelers = [{ clientId: "lead", firstName: "Anna" }];
    const old = { ...empty, submittedAt: sentAt, securePayload: encryptGuestData({ version: 1, travelers, expectedArrivalTime: "16:30", serviceType: "ACCOMMODATION", customAnswers: [note(null)] }) };
    expect(readSubmission(old, questions).sent?.arrival).toBe("16:30");
    const drafted = { ...old, securePayload: withDraft(old, reply) };
    const { securePayload, hasTravelers } = withReply(drafted, questions, reply);
    expect(hasTravelers).toBe(true);
    expect(decryptGuestData(securePayload)).toMatchObject({ version: 1, travelers, serviceType: "ACCOMMODATION", expectedArrivalTime: "18:00" });
  });

  it("fails instead of returning an empty form when the payload does not decrypt", () => {
    expect(() => readSubmission({ ...empty, securePayload: "v1.AAAA.AAAA.AAAA" }, questions)).toThrow();
  });
});
