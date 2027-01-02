import { describe, expect, it } from "vitest";
import {
  ageOnDate,
  precheckinWarnings,
  requiresNonEuBorderFields,
  suggestTaxCategory,
  type PrecheckinPayload,
} from "@/lib/precheckin";

const traveler = {
  clientId: "lead-1",
  isLead: true,
  firstName: "Ana",
  lastName: "Horvat",
  dateOfBirth: "1990-05-20",
  gender: "F",
  citizenshipCountry: "HR",
  birthCountry: "HR",
  birthPlace: "Zagreb",
  residenceCountry: "HR",
  residencePlace: "Zagreb",
  residenceAddress: "Example 1",
  documentType: "IDENTITY_CARD",
  documentNumber: "ABC123",
};

describe("travelers sent through the earlier form", () => {
  it("flags missing non-EU border data without inventing it", () => {
    const sent = (residenceCountry: string) => ({ travelers: [{ ...traveler, residenceCountry }] }) as PrecheckinPayload;
    expect(precheckinWarnings(sent("US"))).toHaveLength(1);
    expect(precheckinWarnings(sent("HR"))).toHaveLength(0);
    expect(requiresNonEuBorderFields("US")).toBe(true);
    expect(requiresNonEuBorderFields("HR")).toBe(false);
  });
});

describe("age and tax-category suggestions", () => {
  it("handles birthdays at the reference date boundary", () => {
    expect(ageOnDate("2015-05-17", "2027-05-16")).toBe(11);
    expect(ageOnDate("2015-05-16", "2027-05-16")).toBe(12);
  });

  it("suggests under-12, reduced, and adult categories", () => {
    expect(suggestTaxCategory("2016-01-01", "2027-05-16")).toBe("EXEMPT_UNDER_12");
    expect(suggestTaxCategory("2011-01-01", "2027-05-16")).toBe("REDUCED_12_TO_17");
    expect(suggestTaxCategory("1990-01-01", "2027-05-16")).toBe("STANDARD_ADULT");
  });
});
