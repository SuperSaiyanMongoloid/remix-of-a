import type { GlobalSearchItem, GlobalSearchResolver } from "../types";

/**
 * Create a resolver from a static array.
 */
export function createStaticResolver(
  items: GlobalSearchItem[]
): GlobalSearchResolver<GlobalSearchItem> {
  return items;
}
