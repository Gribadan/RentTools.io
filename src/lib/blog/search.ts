/** Lowercase without accents, letter for letter, so positions match the original text. */
function plain(text: string): string {
  return text.split("").map((letter) => letter.normalize("NFD")[0].toLowerCase()).join("");
}

/** Word beginnings: the endings are cut off, so "уборка" also finds "уборку". */
function beginnings(query: string): string[] {
  const words = plain(query).split(/[^\p{L}\p{N}-]+/u).filter((word) => word.length > 1);
  const long = words.filter((word) => word.length > 2);
  return (long.length > 0 ? long : words).map((word) => {
    if (word.length > 4) return word.slice(0, Math.max(4, word.length - 2));
    return word.length === 4 ? word.slice(0, 3) : word;
  });
}

/** Articles with every word of the query; those that have them in the title come first. */
export function searchArticles<T extends { title: string; excerpt: string }>(articles: T[], query: string): T[] {
  const words = beginnings(query);
  if (words.length === 0) return [];
  const has = (text: string) => words.every((word) => plain(text).includes(word));
  const inTitle = articles.filter((article) => has(article.title));
  const named = new Set(inTitle);
  return [...inTitle, ...articles.filter((article) => !named.has(article) && has(`${article.title} ${article.excerpt}`))];
}

/** Splits a title around the first word found, up to the end of that word. */
export function highlight(title: string, query: string): [before: string, found: string, after: string] {
  const [word] = beginnings(query);
  const start = word ? plain(title).indexOf(word) : -1;
  if (start < 0) return [title, "", ""];
  let end = start + word.length;
  while (end < title.length && /[\p{L}\p{N}\p{M}]/u.test(title[end])) end += 1;
  return [title.slice(0, start), title.slice(start, end), title.slice(end)];
}
