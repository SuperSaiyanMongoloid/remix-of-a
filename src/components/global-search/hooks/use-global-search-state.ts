import { useGlobalSearchContext } from "../providers/global-search-provider";

/**
 * Hook that returns just the state slice for read-only consumers.
 */
export function useGlobalSearchState() {
  const { state } = useGlobalSearchContext();
  return state;
}
