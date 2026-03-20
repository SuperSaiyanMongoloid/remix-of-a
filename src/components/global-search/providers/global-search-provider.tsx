import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type {
  GlobalSearchConfig,
  GlobalSearchContextValue,
  GlobalSearchItem,
  SectionState,
} from "../types";
import { searchReducer, initialState } from "../core/controller";
import { hydrateAllSections } from "../core/hydration";
import { defaultFilter } from "../core/filtering";
import { rankItems } from "../core/ranking";
import { useRecentSearches } from "../hooks/use-recent-searches";
import { DEFAULT_MAX_RECENTS, DEFAULT_RECENTS_KEY } from "../utils/constants";

/** @internal Shared context — never import directly; use useGlobalSearchContext(). */
const GlobalSearchContext = createContext<GlobalSearchContextValue | null>(null);

export function useGlobalSearchContext(): GlobalSearchContextValue {
  const ctx = useContext(GlobalSearchContext);
  if (!ctx) {
    throw new Error(
      "useGlobalSearchContext must be used within a GlobalSearchProvider"
    );
  }
  return ctx;
}

type ProviderProps = {
  config: GlobalSearchConfig;
  children: ReactNode;
  defaultOpen?: boolean;
};

export function GlobalSearchProvider({
  config,
  children,
  defaultOpen = false,
}: ProviderProps) {
  const [state, dispatch] = useReducer(searchReducer, {
    ...initialState,
    isOpen: defaultOpen,
  });

  const { recents, addRecent, clearRecents } = useRecentSearches(
    config.recentSearchesKey ?? DEFAULT_RECENTS_KEY,
    config.maxRecentSearches ?? DEFAULT_MAX_RECENTS
  );

  // ── Hydrate sections on mount / config change
  useEffect(() => {
    let cancelled = false;
    dispatch({
      type: "SET_SECTIONS",
      sections: config.sections.map((s) => ({
        sectionId: s.id,
        status: "loading" as const,
        items: [],
      })),
    });
    hydrateAllSections(config.sections).then((results) => {
      if (!cancelled) dispatch({ type: "SET_SECTIONS", sections: results });
    });
    return () => { cancelled = true; };
  }, [config.sections]);

  // ── Sub-page: if we're drilled down, show children as items
  const currentSubPage = state.subPageStack.length > 0
    ? state.subPageStack[state.subPageStack.length - 1]
    : null;

  // ── Filtered + ranked items per section
  const filteredSections = useMemo<SectionState[]>(() => {
    // If drilled into a sub-page, show a virtual section with the parent's children
    if (currentSubPage) {
      const children = currentSubPage.item.children ?? [];
      const filterFn = defaultFilter;
      const filtered = children.filter((item) => filterFn(item, state.query));
      const ranked = rankItems(filtered, state.query);
      return [{
        sectionId: "__subpage",
        status: "success" as const,
        items: ranked,
      }];
    }

    return state.sections.map((sectionState) => {
      const sectionDef = config.sections.find(
        (s) => s.id === sectionState.sectionId
      );
      const filterFn = sectionDef?.filter ?? defaultFilter;
      const filtered = sectionState.items.filter((item) =>
        filterFn(item, state.query)
      );
      const ranked = rankItems(filtered, state.query);
      return { ...sectionState, items: ranked };
    });
  }, [state.sections, state.query, config.sections, currentSubPage]);

  const allItems = useMemo<GlobalSearchItem[]>(
    () => filteredSections.flatMap((s) => s.items),
    [filteredSections]
  );

  // Auto-select first item
  useEffect(() => {
    if (allItems.length > 0) {
      dispatch({ type: "SET_SELECTED", id: allItems[0].id });
    } else {
      dispatch({ type: "SET_SELECTED", id: null });
    }
  }, [allItems]);

  // ── Actions
  const open = useCallback(() => dispatch({ type: "SET_OPEN", open: true }), []);
  const close = useCallback(() => dispatch({ type: "SET_OPEN", open: false }), []);
  const toggle = useCallback(
    () => dispatch({ type: "SET_OPEN", open: !state.isOpen }),
    [state.isOpen]
  );
  const setQuery = useCallback(
    (query: string) => dispatch({ type: "SET_QUERY", query }),
    []
  );
  const setSelectedId = useCallback(
    (id: string | null) => dispatch({ type: "SET_SELECTED", id }),
    []
  );

  const selectNext = useCallback(() => {
    if (!allItems.length) return;
    const idx = allItems.findIndex((i) => i.id === state.selectedId);
    const next = idx < allItems.length - 1 ? idx + 1 : 0;
    dispatch({ type: "SET_SELECTED", id: allItems[next].id });
  }, [allItems, state.selectedId]);

  const selectPrevious = useCallback(() => {
    if (!allItems.length) return;
    const idx = allItems.findIndex((i) => i.id === state.selectedId);
    const prev = idx > 0 ? idx - 1 : allItems.length - 1;
    dispatch({ type: "SET_SELECTED", id: allItems[prev].id });
  }, [allItems, state.selectedId]);

  const drillDown = useCallback((item: GlobalSearchItem) => {
    if (item.children && item.children.length > 0) {
      dispatch({ type: "DRILL_DOWN", item, previousQuery: state.query });
    }
  }, [state.query]);

  const drillUp = useCallback(() => {
    dispatch({ type: "DRILL_UP" });
  }, []);

  const executeSelected = useCallback(() => {
    const item = allItems.find((i) => i.id === state.selectedId);
    if (item) {
      // If item has children, drill down instead
      if (item.children && item.children.length > 0) {
        drillDown(item);
        return;
      }
      addRecent(item);
      if (item.action) item.action();
      if (config.closeOnSelect !== false) close();
    }
  }, [allItems, state.selectedId, config.closeOnSelect, close, addRecent, drillDown]);

  const contextValue = useMemo<GlobalSearchContextValue>(
    () => ({
      state: { ...state, sections: filteredSections },
      config,
      open,
      close,
      toggle,
      setQuery,
      setSelectedId,
      selectNext,
      selectPrevious,
      executeSelected,
      allItems,
      recentItems: recents,
      addRecent,
      clearRecents,
      drillDown,
      drillUp,
      subPageDepth: state.subPageStack.length,
      currentSubPage,
    }),
    [
      state, filteredSections, config,
      open, close, toggle, setQuery, setSelectedId,
      selectNext, selectPrevious, executeSelected,
      allItems, recents, addRecent, clearRecents,
      drillDown, drillUp, currentSubPage,
    ]
  );

  return (
    <GlobalSearchContext.Provider value={contextValue}>
      {children}
    </GlobalSearchContext.Provider>
  );
}
