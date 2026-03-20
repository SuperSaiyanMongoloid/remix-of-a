import type { GlobalSearchItem } from "../types";

/**
 * Default filter: match query against label, description, source, keywords.
 */
export function defaultFilter(item: GlobalSearchItem, query: string): boolean {
  if (!query.trim()) return true;
  const q = query.toLowerCase();
  const searchable = [
    item.label,
    item.description,
    item.source,
    ...(item.keywords ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return searchable.includes(q);
}
