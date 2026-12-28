/**
 * True when every word the user typed matches the START of a word in the text.
 * "cat" matches "Cats" but not "communicate" (which only contains it in the middle).
 */
export function matchesSearch(text, query) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = text.toLowerCase();
  return words.every((w) => {
    const escaped = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${escaped}`).test(haystack);
  });
}
