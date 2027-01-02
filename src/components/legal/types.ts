export type LegalBlock =
  | string
  | { heading: string; text: string }
  | { list: string[] }
  /** The first row is the header. Three columns turn into cards on a phone. */
  | { table: string[][] }
  | "profile-link";

export interface LegalCopy {
  /** The starred word carries the hand-drawn line. */
  headline: string;
  metaTitle: string;
  intro: string;
  short: string[];
  sections: { title: string; blocks: LegalBlock[] }[];
}
