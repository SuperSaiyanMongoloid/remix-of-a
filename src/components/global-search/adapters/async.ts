import type { GlobalSearchItem, GlobalSearchResolver } from "../types";

/**
 * Create a resolver from an async function.
 */
export function createAsyncResolver<T = GlobalSearchItem>(
  fetcher: () => Promise<T[]>
): GlobalSearchResolver<T> {
  return fetcher;
}
