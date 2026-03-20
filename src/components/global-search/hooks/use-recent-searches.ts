import { useState, useCallback, useEffect } from "react";
import type { GlobalSearchItem } from "../types";

const STORAGE_KEY = "global-search-recent";
const DEFAULT_MAX = 5;

/**
 * Persisted recent-searches hook backed by `localStorage`.
 *
 * @param key   - Storage key (default `"global-search-recent"`).
 * @param max   - Maximum number of items to retain (default `5`).
 *
 * @returns `{ recents, addRecent, clearRecents, removeRecent }`
 *
 * @example
 * ```tsx
 * const { recents, addRecent, clearRecents } = useRecentSearches();
 * ```
 */
export function useRecentSearches(key = STORAGE_KEY, max = DEFAULT_MAX) {
  const [recents, setRecents] = useState<GlobalSearchItem[]>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as GlobalSearchItem[]) : [];
    } catch {
      return [];
    }
  });

  /** Persist to localStorage whenever the list changes. */
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(recents));
    } catch {
      /* quota exceeded – silently drop */
    }
  }, [recents, key]);

  /**
   * Push an item to the top of the recent list.
   * Deduplicates by `id` and trims to `max`.
   */
  const addRecent = useCallback(
    (item: GlobalSearchItem) => {
      setRecents((prev) => {
        const stripped: GlobalSearchItem = {
          id: item.id,
          label: item.label,
          description: item.description,
          icon: typeof item.icon === "string" ? item.icon : undefined,
          source: item.source,
          type: item.type,
          shortcut: item.shortcut,
          keywords: item.keywords,
        };
        const next = [stripped, ...prev.filter((i) => i.id !== item.id)];
        return next.slice(0, max);
      });
    },
    [max]
  );

  /** Remove a single item from recents by id. */
  const removeRecent = useCallback((id: string) => {
    setRecents((prev) => prev.filter((i) => i.id !== id));
  }, []);

  /** Clear all recent searches. */
  const clearRecents = useCallback(() => setRecents([]), []);

  return { recents, addRecent, clearRecents, removeRecent } as const;
}
