import { useMemo } from "react";
import { useGlobalSearchContext } from "../providers/global-search-provider";
import type { SectionState } from "../types";

/**
 * Returns filtered sections with their hydration status.
 */
export function useGlobalSearchSections(): SectionState[] {
  const { state } = useGlobalSearchContext();
  return useMemo(
    () => state.sections.filter((s) => s.items.length > 0 || s.status === "loading"),
    [state.sections]
  );
}
