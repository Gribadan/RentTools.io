import type { ArticleCard } from "./catalogue";

/** Sections inside a topic and the articles that were placed there by hand. */
const SECTIONS = {
  schedule: [
    "guest-property-switch-cleaning-handover",
    "cleaning-handover-property-local-time",
    "checkout-message-cleaner-task-list",
    "cleaning-schedule-copy-refresh",
    "same-guest-consecutive-bookings-cleaning",
    "mid-stay-cleaning-long-booking",
    "checkout-confirmation-cleaning-handover",
    "cancelled-booking-cleaning-decision",
    "one-cleaner-two-rental-turnovers",
    "reservation-date-change-cleaning-checklist",
    "check-in-check-out-time-turnover-math",
    "cleaning-schedule-automation",
    "cleaning-buffer-days",
  ],
  cleaner: [
    "host-self-cleaning-one-turnover",
    "same-address-rentals-cleaner-unit-check",
    "cleaner-invoice-visit-reconciliation",
    "cleaner-contact-profile-vs-login",
    "cleaner-cannot-access-property",
    "host-unavailable-turnover-contact",
    "guest-cleaning-complaint-revisit",
    "new-cleaner-first-turnover-brief",
    "two-cleaners-one-turnover-handover",
    "cleaning-photos-visit-review",
    "cleaner-cancels-turnover-backup",
    "cleaner-pay-short-term-rental",
    "cleaner-no-show-backup-cleaner-math",
  ],
  ready: [
    "fragrance-free-cleaning-request-handover",
    "smoke-alarm-chirping-turnover-handover",
    "missing-tv-remote-turnover-check",
    "dishwasher-unavailable-before-check-in",
    "missed-bin-collection-turnover-check",
    "twin-bed-request-cleaning-handover",
    "repair-visit-cleaning-handover",
    "owner-stay-cleaning-reset",
    "guest-count-change-arrival-preparation",
    "airbnb-no-hot-water-host-response",
  ],
  supplies: [
    "cleaning-supplies-missing-on-arrival",
    "linen-delivery-delay-checkin",
    "restock-check-before-guest-arrival",
    "short-term-rental-laundry-cost-math",
    "consumables-cost-per-stay-math",
    "linen-inventory-short-term-rental",
  ],
  arrival: [
    "split-guest-arrivals-key-handover",
    "guest-parcel-before-check-in",
    "luggage-after-checkout-pickup-plan",
    "delayed-arrival-handover",
    "parking-unavailable-arrival-plan",
    "missing-checkout-key-handover",
    "guest-not-arrived-booked-nights",
    "luggage-drop-off-before-check-in",
    "guest-damage-found-after-checkout",
    "guest-left-items-behind",
    "guest-arrives-before-cleaning",
    "self-check-in-failure-playbook",
  ],
  messages: [
    "guest-message-language-handover",
    "guest-guidebook-link-not-opening",
    "guest-message-template-stale-details",
    "wifi-details-after-password-change",
    "digital-guidebook-short-term-rental",
  ],
  forms: [
    "guest-form-link-wrong-recipient",
    "guest-form-translation-check",
    "pre-arrival-guest-forms",
  ],
  reviews: [
    "airbnb-rating-recovery-math",
    "vrbo-premier-host-requirements-math",
    "airbnb-superhost-requirements-math",
    "responding-to-bad-airbnb-review",
  ],
  linking: [
    "minimum-stay-calendar-sync-check",
    "property-rename-calendar-handover",
    "wrong-property-calendar-link-check",
    "replace-calendar-feed-checklist",
    "ical-feed-url-security",
    "self-hosting-property-manager-droplet",
    "free-property-management-tools-2026",
    "channel-manager-break-even-math",
    "airbnb-booking-calendar-sync-free",
  ],
  dates: [
    "year-boundary-reservation-calendar-check",
    "availability-window-rollover-check",
    "whole-home-room-calendar-check",
    "unlisted-airbnb-existing-bookings",
    "direct-booking-selling-calendar-check",
    "maintenance-calendar-hold-reopening",
  ],
  errors: [
    "calendar-support-export-redaction",
    "duplicate-calendar-entry-check",
    "blocked-calendar-dates-not-reservations",
    "ical-checkout-day-blocked",
    "airbnb-calendar-not-syncing",
    "overbooking-relocation-cost-math",
    "avoiding-double-bookings",
  ],
  nightly: [
    "off-season-close-or-stay-open-math",
    "seasonal-pricing-short-term-rental-math",
    "new-airbnb-listing-pricing-math",
    "short-term-rental-occupancy-rate-math",
    "booking-lead-time-short-term-rental",
    "weekend-pricing-premium-math",
    "break-even-nightly-rate-math",
    "mid-term-rental-math",
    "orphan-night-gap-night-math",
    "revpar-short-term-rental-math",
    "airbnb-extra-guest-fee-math",
    "same-day-booking-math",
    "dynamic-pricing-short-term-rental",
    "length-of-stay-discount-math",
    "minimum-night-stay-math",
  ],
  fees: [
    "security-deposit-direct-booking",
    "early-check-in-fee-math",
    "airbnb-cleaning-fee-vs-all-in-pricing",
    "pet-fee-math-short-term-rental",
    "late-checkout-fee-policy",
  ],
  payouts: [
    "airbnb-payout-currency-conversion-fee",
    "booking-com-commission-vat-math",
    "booking-com-virtual-card-declined",
    "booking-com-preferred-partner-math",
    "direct-booking-website-math",
    "airbnb-booking-com-payout-timing",
    "airbnb-host-only-fee-vs-split-fee-math",
    "booking-com-genius-levels-math",
    "payout-reconciliation-airbnb-booking-com-vrbo",
    "vrbo-12-percent-commission-math",
  ],
  disputes: [
    "chargeback-direct-booking-dispute",
    "airbnb-guest-refund-compensation-math",
    "airbnb-host-cancellation-penalty-math",
    "booking-com-no-show-fee",
    "airbnb-cancellation-policy-math",
  ],
  costs: [
    "ev-charger-roi-short-term-rental-math",
    "air-conditioning-roi-short-term-rental-math",
    "furnishing-short-term-rental-cost-math",
    "utility-cost-short-term-rental-math",
    "hot-tub-roi-short-term-rental-math",
    "maintenance-reserve-short-term-rental-math",
  ],
  damage: [
    "short-term-rental-insurance-cost",
    "airbnb-aircover-vs-booking-damage-deposit",
  ],
  rules: [
    "dac7-airbnb-booking-tax-reporting",
    "tourist-tax-airbnb-booking-vrbo",
    "guest-registration-laws-short-term-rental",
    "gdpr-for-vacation-rental-hosts",
    "guest-id-verification-short-term-rental",
  ],
  devices: [
    "wifi-short-term-rental-setup",
    "noise-monitoring-short-term-rental",
    "wifi-setup-short-term-rental",
    "smart-lock-vs-lockbox-cost-math",
  ],
  listing: [
    "remove-co-host-access-checklist",
    "airbnb-listing-photo-math",
    "airbnb-instant-book-vs-request-to-book",
    "airbnb-co-host-commission-math",
  ],
} satisfies Record<string, string[]>;

export type SectionKey = keyof typeof SECTIONS | "other";

const PLACED = new Map<string, SectionKey>(
  (Object.keys(SECTIONS) as (keyof typeof SECTIONS)[]).flatMap((key) => SECTIONS[key].map((slug): [string, SectionKey] => [slug, key])),
);

/** New articles find their section by the words of the address until somebody places them. First match wins. */
const GUESSES: [SectionKey, RegExp][] = [
  ["forms", /\bforms?\b/],
  ["rules", /\b(tax|dac7|gdpr|laws?|registration|verification|vat)\b/],
  ["damage", /\b(insurance|damage|aircover)\b/],
  ["disputes", /\b(cancellation|refund|dispute|chargeback|no-show-fee)\b/],
  ["payouts", /\b(payout|commission|virtual-card|host-only-fee)\b/],
  ["reviews", /\b(review|rating|superhost|premier-host)\b/],
  ["supplies", /\b(linen|laundry|supplies|restock|consumables)\b/],
  ["devices", /\b(wifi|lock|lockbox|noise|sensor|camera)\b/],
  ["errors", /\b(double-bookings?|overbooking|duplicate|not-syncing|blocked)\b/],
  ["linking", /\b(ical|feed|sync|channel-manager|calendar-link)\b/],
  ["schedule", /\b(schedule|turnovers|buffer|reservation-date|consecutive)\b/],
  ["cleaner", /\b(cleaners?)\b/],
  ["dates", /\b(calendar|availability)\b/],
  ["fees", /\b(fee|deposit)\b/],
  ["costs", /\b(roi|cost|utility|reserve)\b/],
  ["nightly", /\b(pricing|rate|night|discount|revpar|stay-math)\b/],
  ["messages", /\b(message|guidebook|template)\b/],
  ["arrival", /\b(arrival|arrives|checkout|check-in|luggage|key|keys|parking|parcel)\b/],
  ["ready", /\b(cleaning|turnover|handover)\b/],
  ["listing", /\b(listing|co-host|instant-book)\b/],
];

export function sectionOf(slug: string): SectionKey {
  return PLACED.get(slug) ?? GUESSES.find(([, words]) => words.test(slug))?.[0] ?? "other";
}

const PLAIN_LIST_BELOW = 10;
const SMALLEST_SECTION = 3;

/**
 * Sections of one topic, the largest first. Sections of one or two articles
 * are gathered at the end; a small topic is one plain list (key null).
 */
export function sectionsOf(articles: ArticleCard[]): { key: SectionKey | null; articles: ArticleCard[] }[] {
  if (articles.length < PLAIN_LIST_BELOW) return [{ key: null, articles }];
  const large = (Object.keys(SECTIONS) as SectionKey[])
    .map((key) => ({ key, articles: articles.filter((article) => sectionOf(article.slug) === key) }))
    .filter((section) => section.articles.length >= SMALLEST_SECTION)
    .sort((left, right) => right.articles.length - left.articles.length);
  const kept = new Set(large.map(({ key }) => key));
  const rest = articles.filter((article) => !kept.has(sectionOf(article.slug)));
  return [
    ...large,
    ...(rest.length > 0 ? [{ key: "other" as const, articles: rest }] : []),
  ];
}
