// ── Public API ───────────────────────────────────────────────────────────────

// Types
export type {
  GlobalSearchItem,
  GlobalSearchSection,
  GlobalSearchResolver,
  GlobalSearchConfig,
  GlobalSearchTheme,
  GlobalSearchState,
  GlobalSearchContextValue,
  SectionState,
  HydrationStatus,
} from "./types";

// Providers
export { GlobalSearchProvider } from "./providers/global-search-provider";
export { SearchThemeProvider } from "./providers/theme-provider";
export { ShortcutProvider } from "./providers/shortcut-provider";

// Hooks
export { useGlobalSearch } from "./hooks/use-global-search";
export { useGlobalSearchState } from "./hooks/use-global-search-state";
export { useGlobalSearchSections } from "./hooks/use-global-search-sections";
export { useGlobalSearchKeyboard } from "./hooks/use-global-search-keyboard";
export { useRecentSearches } from "./hooks/use-recent-searches";

// Components
export { default as GlobalSearchShell } from "./components/shell";
export { default as GlobalSearchTrigger } from "./components/trigger";
export { default as GlobalSearchInput } from "./components/search-input";
export { default as GlobalSearchSectionList } from "./components/section-list";
export { default as GlobalSearchSectionComponent } from "./components/section";
export { default as GlobalSearchSubPageHeader } from "./components/sub-page-header";
export { default as GlobalSearchCommandItem } from "./components/command-item";
export { default as GlobalSearchEmptyState } from "./components/empty-state";
export { default as GlobalSearchLoadingState } from "./components/loading-state";
export { default as GlobalSearchFooter } from "./components/footer";
export { default as Kbd } from "./components/kbd";

// Adapters
export { createStaticResolver } from "./adapters/static";
export { createAsyncResolver } from "./adapters/async";
export { createServerResolver } from "./adapters/server";
export { createApiResolver } from "./adapters/api";

// Core utilities
export { SectionRegistry } from "./core/registry";
export { defaultFilter } from "./core/filtering";
export { rankItems, scoreItem } from "./core/ranking";
export { normalizeItems } from "./core/normalization";
export { hydrateSection, hydrateAllSections } from "./core/hydration";

// Styles
export { resolveTheme, themeToStyleVars } from "./styles/tokens";
export {
  DEFAULT_THEME,
  DEFAULT_PLACEHOLDER,
  DEFAULT_MAX_RECENTS,
  DEFAULT_RECENTS_KEY,
} from "./utils/constants";
