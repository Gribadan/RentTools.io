export const PRECHECKIN_STATUSES = [
  "NOT_INVITED",
  "INVITED",
  "IN_PROGRESS",
  "COMPLETE",
  "OWNER_REVIEW_REQUIRED",
  "OWNER_APPROVED",
  "REVOKED",
] as const;

export type PrecheckinStatus = (typeof PRECHECKIN_STATUSES)[number];

export const DOCUMENT_TYPES = ["PASSPORT", "IDENTITY_CARD", "OTHER"] as const;
export type DocumentType = (typeof DOCUMENT_TYPES)[number];

export const GENDERS = ["M", "F", "X", "UNSPECIFIED"] as const;
export type TravelerGender = (typeof GENDERS)[number];

export const ARRIVAL_ORGANIZATIONS = [
  "INDIVIDUAL",
  "TRAVEL_AGENCY",
  "TOUR_OPERATOR",
  "OTHER",
] as const;

export const SERVICE_TYPES = ["ACCOMMODATION", "OTHER"] as const;

// ISO 3166-1 alpha-2. Keeping the accepted values in code makes the public
// endpoint fail closed instead of accepting arbitrary country text that later
// cannot be mapped to eVisitor.
const ISO_COUNTRY_CODES = `AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW`;

export const COUNTRY_CODES = ISO_COUNTRY_CODES.split(" ");
const COUNTRY_CODE_SET = new Set(COUNTRY_CODES);

const EU_COUNTRY_CODES = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE".split(" "),
);

export interface PrecheckinTraveler {
  /** Server-issued stable ID. It is added only at final submission and is
   * never accepted from the public draft as an authority value. */
  guestId?: string;
  clientId: string;
  isLead: boolean;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: TravelerGender;
  citizenshipCountry: string;
  birthCountry: string;
  birthPlace: string;
  residenceCountry: string;
  residencePlace: string;
  residenceAddress: string;
  documentType: DocumentType;
  documentNumber: string;
  borderEntryDate?: string;
  borderEntryPlace?: string;
  borderEntryPoint?: string;
  taxCategorySuggestion?: "EXEMPT_UNDER_12" | "REDUCED_12_TO_17" | "STANDARD_ADULT";
}

export interface PrecheckinPayload {
  version: 1;
  expectedArrivalDate: string;
  expectedDepartureDate: string;
  expectedArrivalTime: string;
  arrivalOrganization: (typeof ARRIVAL_ORGANIZATIONS)[number];
  serviceType: (typeof SERVICE_TYPES)[number];
  travelers: PrecheckinTraveler[];
  customAnswers: Array<{
    fieldId: string;
    type: string;
    label: string;
    value: unknown;
  }>;
}

function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function ageOnDate(dateOfBirth: string, referenceDate: string): number | null {
  if (!isIsoDate(dateOfBirth) || !isIsoDate(referenceDate)) return null;
  const birth = new Date(`${dateOfBirth}T00:00:00Z`);
  const reference = new Date(`${referenceDate}T00:00:00Z`);
  let age = reference.getUTCFullYear() - birth.getUTCFullYear();
  const monthDelta = reference.getUTCMonth() - birth.getUTCMonth();
  if (monthDelta < 0 || (monthDelta === 0 && reference.getUTCDate() < birth.getUTCDate())) {
    age -= 1;
  }
  return age;
}

export function suggestTaxCategory(
  dateOfBirth: string,
  referenceDate: string,
): PrecheckinTraveler["taxCategorySuggestion"] | null {
  const age = ageOnDate(dateOfBirth, referenceDate);
  if (age === null || age < 0) return null;
  if (age < 12) return "EXEMPT_UNDER_12";
  if (age < 18) return "REDUCED_12_TO_17";
  return "STANDARD_ADULT";
}

export function requiresNonEuBorderFields(residenceCountry: string): boolean {
  // eVisitor's CheckInTourist validation keys this requirement to the
  // tourist's country of residence, not citizenship.
  return COUNTRY_CODE_SET.has(residenceCountry) && !EU_COUNTRY_CODES.has(residenceCountry);
}

export function precheckinWarnings(payload: PrecheckinPayload): string[] {
  const warnings: string[] = [];
  for (const traveler of payload.travelers) {
    if (requiresNonEuBorderFields(traveler.residenceCountry)) {
      if (!traveler.borderEntryDate || !traveler.borderEntryPlace || !traveler.borderEntryPoint) {
        warnings.push(`${traveler.firstName} ${traveler.lastName}: non-EU border data incomplete`);
      }
    }
  }
  return warnings;
}
