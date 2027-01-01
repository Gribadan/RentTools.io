export function isPlatformAvailabilityBlock(event: { platform: string; summary?: string | null }): boolean {
  const text = event.summary?.trim() ?? "";
  // Restricted overview responses redact recognized markers to "Blocked".
  // Booking's CLOSED entries and named reservations can represent real stays.
  switch (event.platform) {
    case "airbnb": return /\b(?:not\s+available|blocked)\b/i.test(text);
    case "vrbo": return /^blocked$/i.test(text);
    case "hometogo": return /^(not available|blocked)$/i.test(text);
    case "ferienhausmiete-de":
    case "hundeurlaub-de": return /^(belegt|blocked)$/i.test(text);
    case "travanto": return /^(blocked|belegt von \d{2}\.\d{2}\.\d{4} bis \d{2}\.\d{2}\.\d{4})$/i.test(text);
    case "traum-ferienwohnungen-de": return !text || /^blocked$/i.test(text);
    default: return false;
  }
}
