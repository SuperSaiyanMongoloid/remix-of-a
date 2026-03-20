import type { GlobalSearchItem, GlobalSearchResolver } from "../types";

/**
 * Create a resolver from a server action or remote function.
 */
export function createServerResolver<T = GlobalSearchItem>(
  serverAction: () => Promise<T[]>
): GlobalSearchResolver<T> {
  return serverAction;
}
