import { describe, expect, it } from "vitest";
import {
  answerIssue,
  answerable,
  clockMask,
  dateFromText,
  dateMask,
  dateToText,
  greetingName,
  guestLocale,
  hasIssues,
  readReply,
  replyIssues,
  suggestedTimes,
  type GuestAnswer,
  type GuestQuestion,
} from "./guest-form";

const question = (type: string, required = true, options?: string[]): GuestQuestion => ({ id: "q", type, label: "Question", required, options });

describe("answerIssue", () => {
  it.each([
    ["short-text", "text"], ["long-text", "text"], ["number", "text"], ["email", "text"], ["phone", "text"],
    ["date", "text"], ["time", "text"], ["yes-no", "pick"], ["select", "pick"], ["multi-select", "many"],
  ])("asks for a required %s answer and lets an optional one pass", (type, issue) => {
    const options = type.includes("select") ? ["One"] : undefined;
    expect(answerIssue(question(type, true, options), undefined)).toBe(issue);
    expect(answerIssue(question(type, true, options), type === "multi-select" ? [] : " ")).toBe(issue);
    expect(answerIssue(question(type, false, options), undefined)).toBeNull();
  });

  it.each<[string, GuestAnswer, GuestAnswer, string]>([
    ["email", "anna@example.com", "anna@example", "email"],
    ["phone", "+49 30 1234567", "+49 30", "phone"],
    ["phone", "(030) 123-45-67".replace("(", "0("), "call me 1234567", "phone"],
    ["number", "2,5", "2-3", "number"],
    ["date", "2027-01-08", "31.02.2027", "date"],
    ["time", "08:30", "25:00", "clock"],
    ["yes-no", "yes", "maybe", "pick"],
  ])("checks %s answers, also in optional questions", (type, good, bad, issue) => {
    expect(answerIssue(question(type, false), good)).toBeNull();
    expect(answerIssue(question(type, false), bad)).toBe(issue);
  });

  it("accepts only the options the host offers", () => {
    const options = ["By car", "By train"];
    expect(answerIssue(question("select", true, options), "By car")).toBeNull();
    expect(answerIssue(question("select", true, options), "By boat")).toBe("pick");
    expect(answerIssue(question("multi-select", true, options), ["By car", "By boat"])).toBe("many");
  });

  it("never blocks the guest with a required choice that has no options", () => {
    expect(answerable(question("select", true, ["", " "]))).toBe(false);
    expect(answerIssue(question("select", true, []), undefined)).toBeNull();
  });
});

describe("replyIssues", () => {
  it("asks everyone for both times and accepts not knowing them yet", () => {
    expect(replyIssues([], { arrival: "", departure: "9", answers: {} })).toEqual({ arrival: "time", departure: "clock", answers: {} });
    expect(hasIssues(replyIssues([], { arrival: "?", departure: "10:00", answers: {} }))).toBe(false);
  });
});

describe("readReply", () => {
  it("drops unknown questions, wrong shapes and oversized text", () => {
    const questions = [{ ...question("short-text"), id: "a" }, { ...question("multi-select", true, ["x"]), id: "b" }, { ...question("number"), id: "c" }];
    const reply = readReply({ arrival: "18:00", departure: 5, answers: { a: "y".repeat(9000), b: ["x", 1], c: 3, other: "z", __proto__: "p" } }, questions);
    expect(reply).toEqual({ arrival: "18:00", departure: "", answers: { a: "y".repeat(500), b: ["x"], c: "3" } });
    expect(readReply(null, questions)).toEqual({ arrival: "", departure: "", answers: {} });
    expect(readReply({ answers: { a: ["text"] } }, questions).answers).toEqual({});
  });
});

describe("typing helpers", () => {
  it("formats dates and times while typing and stores only real dates", () => {
    expect(dateMask("08012027")).toBe("08.01.2027");
    expect(clockMask("2130")).toBe("21:30");
    expect(dateFromText("08.01.2027")).toBe("2027-01-08");
    expect(dateFromText("31.02.2027")).toBe("31.02.2027");
    expect(dateToText("2027-01-08")).toBe("08.01.2027");
  });

  it("offers hours next to the host's own times and stays within the day", () => {
    expect(suggestedTimes("15:00", "arrival")).toEqual(["15:00", "16:00", "17:00", "18:00", "19:00"]);
    expect(suggestedTimes("11:30", "departure")).toEqual(["07:30", "08:30", "09:30", "10:30", "11:30"]);
    expect(suggestedTimes("22:00", "arrival")).toEqual(["22:00", "23:00"]);
    expect(suggestedTimes("", "departure")).toContain("11:00");
  });
});

describe("greetingName", () => {
  it("uses a person's name and not a calendar label", () => {
    expect(greetingName(" Anna Muster ")).toBe("Anna Muster");
    for (const label of ["Airbnb", "Booking.com", "Reserved", "CLOSED - Not available", "Guest 12"]) expect(greetingName(label)).toBe("");
  });
});

describe("guestLocale", () => {
  it("prefers the saved choice, then the browser, then English", () => {
    expect(guestLocale("ru", "de")).toBe("ru");
    expect(guestLocale(undefined, "pl;q=0.9,fr-CH;q=0.8,en;q=0.5")).toBe("fr");
    expect(guestLocale(undefined, "en;q=0.5,es-MX")).toBe("es");
    expect(guestLocale("xx", "pl")).toBe("en");
    expect(guestLocale(undefined, null)).toBe("en");
  });
});
