/** Escape a user string so it can be placed inside a RegExp safely. */
export const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Split `text` into [{ text, match }] parts around case-insensitive matches. */
export function splitByQuery(text, query) {
  const q = query.trim();
  if (!q) return [{ text, match: false }];
  const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, "gi"));
  return parts
    .filter((part) => part !== "")
    .map((part) => ({ text: part, match: part.toLowerCase() === q.toLowerCase() }));
}
