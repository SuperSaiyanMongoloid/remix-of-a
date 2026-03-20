import type { GlobalSearchItem } from "../types";

/**
 * Score an item against a query. Higher = better match.
 */
export function scoreItem(item: GlobalSearchItem, query: string): number {
  if (!query.trim()) return 0;
  const q = query.toLowerCase();
  const label = item.label.toLowerCase();

  // Exact match
  if (label === q) return 100;
  // Starts with query
  if (label.startsWith(q)) return 80;
  // Word boundary match
  if (label.split(/\s+/).some((w) => w.startsWith(q))) return 60;
  // Contains
  if (label.includes(q)) return 40;
  // Source match
  if (item.source?.toLowerCase().includes(q)) return 20;
  // Keyword match
  if (item.keywords?.some((k) => k.toLowerCase().includes(q))) return 10;
  return 0;
}

/**
 * Rank items by relevance to a query.
 */
export function rankItems(
  items: GlobalSearchItem[],
  query: string
): GlobalSearchItem[] {
  if (!query.trim()) return items;
  return [...items].sort((a, b) => scoreItem(b, query) - scoreItem(a, query));
}
