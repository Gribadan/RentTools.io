const NB = "\u00a0";
const SHORT = "а|в|и|к|о|с|у|я|во|до|за|из|ко|на|не|ни|но|об|от|по|со";

/** Keeps prepositions, numbers and French punctuation on the same line as the word they belong to. */
export function tie(text: string): string {
  return text
    .replace(new RegExp(`(?<=^|[\\s(«„“])(${SHORT}|\\d+) (?=\\S)`, "giu"), `$1${NB}`)
    .replace(/ (?=[:;?!»])/g, NB)
    .replace(/« /g, `«${NB}`);
}
