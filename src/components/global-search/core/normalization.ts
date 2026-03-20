import type { GlobalSearchItem, GlobalSearchSection } from "../types";

/**
 * Normalize raw items from a section resolver into GlobalSearchItem[].
 * Uses the section's normalize function if provided.
 */
export function normalizeItems<T>(
  items: T[],
  section: GlobalSearchSection<T>
): GlobalSearchItem[] {
  if (section.normalize) {
    return items.map(section.normalize);
  }
  // Assume items are already GlobalSearchItem-compatible
  return items as unknown as GlobalSearchItem[];
}
