export type TopicSlug = "cleaning" | "pricing" | "airbnb" | "tools" | "guest-comms" | "calendar-sync" | "booking-com" | "taxes";
export type TopicTone = "a" | "b" | "w" | "n";

/** Topics in the order they are shown. A topic lives at the address of its main tag. */
export const TOPICS: { slug: TopicSlug; tone: TopicTone; tags: string[] }[] = [
  { slug: "cleaning", tone: "w", tags: ["cleaning"] },
  { slug: "pricing", tone: "n", tags: ["pricing"] },
  { slug: "airbnb", tone: "a", tags: ["airbnb"] },
  { slug: "tools", tone: "n", tags: ["tools", "automation", "infrastructure", "self-hosting"] },
  { slug: "guest-comms", tone: "n", tags: ["guest-comms"] },
  { slug: "calendar-sync", tone: "n", tags: ["calendar-sync", "ical", "double-bookings"] },
  { slug: "booking-com", tone: "b", tags: ["booking-com"] },
  { slug: "taxes", tone: "n", tags: ["taxes", "gdpr", "data-protection"] },
];

/** The topic named next to an article that belongs to several: the most specific one wins. */
const MAIN_TOPIC_ORDER: TopicSlug[] = ["calendar-sync", "cleaning", "guest-comms", "taxes", "pricing", "tools", "airbnb", "booking-com"];

/** Former tag addresses that have no topic of their own. */
const RETIRED_TAGS: Record<string, string> = { "host-tips": "/blog", vrbo: "/blog?q=Vrbo" };

export function topicsOf(tags: string[]): TopicSlug[] {
  return TOPICS.filter((topic) => topic.tags.some((tag) => tags.includes(tag))).map((topic) => topic.slug);
}

export function mainTopic(topics: TopicSlug[]): TopicSlug | null {
  return MAIN_TOPIC_ORDER.find((slug) => topics.includes(slug)) ?? null;
}

export function asTopic(value: string | undefined): TopicSlug | null {
  return TOPICS.find((topic) => topic.slug === value)?.slug ?? null;
}

/** Where a former tag address leads now; null when there never was such a tag. */
export function addressOfTag(tag: string): string | null {
  const topic = TOPICS.find((item) => item.tags.includes(tag));
  return topic ? `/blog/tag/${topic.slug}` : RETIRED_TAGS[tag] ?? null;
}

export function parseTags(json: string): string[] {
  try {
    const parsed: unknown = JSON.parse(json);
    return Array.isArray(parsed) ? parsed.filter((tag): tag is string => typeof tag === "string") : [];
  } catch {
    return [];
  }
}
