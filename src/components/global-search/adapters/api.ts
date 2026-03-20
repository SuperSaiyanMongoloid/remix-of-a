import type { GlobalSearchItem, GlobalSearchResolver } from "../types";

/**
 * Create a resolver from an API endpoint.
 */
export function createApiResolver(
  url: string,
  options?: RequestInit
): GlobalSearchResolver<GlobalSearchItem> {
  return async () => {
    const res = await fetch(url, options);
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    return res.json();
  };
}
