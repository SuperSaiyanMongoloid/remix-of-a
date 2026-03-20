import type { ReactNode } from "react";

// ── Item Types ──────────────────────────────────────────────────────────────

/**
 * A single searchable item rendered inside a section.
 *
 * @property id          - Unique identifier for this item.
 * @property label       - Primary display text.
 * @property description - Optional longer description shown in the detail panel.
 * @property icon        - A `ReactNode` (JSX element) **or** a string image URL.
 * @property shortcut    - Keyboard shortcut hint, e.g. `["⌘", "K"]`.
 * @property type        - Categorical type label (e.g. `"Command"`, `"Action"`).
 * @property source      - Origin / extension name (e.g. `"Github"`, `"Spotify"`).
 * @property action      - Callback executed when the item is selected.
 * @property href        - Optional URL to navigate to on selection.
 * @property keywords    - Extra search terms for matching.
 * @property meta        - Arbitrary metadata bag for custom rendering.
 * @property children    - Nested sub-items for drill-down navigation.
 */
export type GlobalSearchItem = {
  id: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  shortcut?: string[];
  type?: string;
  source?: string;
  action?: () => void;
  href?: string;
  keywords?: string[];
  meta?: Record<string, unknown>;
  /** Nested sub-items — when present, selecting this item drills into a sub-page. */
  children?: GlobalSearchItem[];
};

// ── Resolver Types ──────────────────────────────────────────────────────────

/**
 * A resolver produces items for a section.
 *
 * Can be:
 * - A **static array** of items.
 * - A **sync factory** `() => T[]`.
 * - An **async factory** `() => Promise<T[]>`.
 */
export type GlobalSearchResolver<T = GlobalSearchItem> =
  | T[]
  | (() => T[])
  | (() => Promise<T[]>);

// ── Section Types ───────────────────────────────────────────────────────────

/**
 * Defines a logical section inside the command palette.
 */
export type GlobalSearchSection<T = GlobalSearchItem> = {
  id: string;
  title?: string;
  priority?: number;
  resolver: GlobalSearchResolver<T>;
  normalize?: (item: T) => GlobalSearchItem;
  filter?: (item: GlobalSearchItem, query: string) => boolean;
};

// ── State Types ─────────────────────────────────────────────────────────────

/** Lifecycle status of a section's data hydration. */
export type HydrationStatus = "idle" | "loading" | "success" | "error" | "partial";

/**
 * Runtime state for a single section.
 */
export type SectionState = {
  sectionId: string;
  status: HydrationStatus;
  items: GlobalSearchItem[];
  error?: Error;
};

/**
 * A breadcrumb entry in the sub-page navigation stack.
 */
export type SubPageEntry = {
  /** The parent item whose children are being displayed. */
  item: GlobalSearchItem;
  /** The query at the time of drill-down (restored on back). */
  previousQuery: string;
};

/**
 * Top-level state managed by the search controller.
 */
export type GlobalSearchState = {
  query: string;
  isOpen: boolean;
  selectedId: string | null;
  sections: SectionState[];
  /** Navigation stack for sub-page drill-down. */
  subPageStack: SubPageEntry[];
};

// ── Theme Types ─────────────────────────────────────────────────────────────

/**
 * Visual theme overrides for the command palette.
 *
 * All values are CSS strings unless noted.
 * Colors should be HSL values for consistency with the design system.
 */
export type GlobalSearchTheme = {
  width?: string;
  maxWidth?: string;
  maxHeight?: string;
  radius?: string;
  overlayOpacity?: number;
  overlayBlur?: string;
  spacing?: string;
  sectionGap?: string;
  itemHeight?: string;
  typographyScale?: number;
  shadow?: string;
  border?: string;
  focusRing?: string;
  iconSize?: string;
  /** Enable translucent / glassmorphism backdrop. */
  translucent?: boolean;
  /** Show the right-hand detail / preview panel. */
  showDetailPanel?: boolean;
  colors?: {
    background?: string;
    foreground?: string;
    muted?: string;
    mutedForeground?: string;
    accent?: string;
    accentForeground?: string;
    border?: string;
    input?: string;
    ring?: string;
  };
};

// ── Config Types ────────────────────────────────────────────────────────────

/**
 * Top-level configuration object for the command palette.
 */
export type GlobalSearchConfig = {
  sections: GlobalSearchSection<any>[];
  theme?: GlobalSearchTheme;
  placeholder?: string;
  triggerShortcut?: string;
  closeOnSelect?: boolean;
  debounceMs?: number;
  maxRecentSearches?: number;
  showRecentSearches?: boolean;
  recentSearchesKey?: string;
};

// ── Context Types ───────────────────────────────────────────────────────────

/**
 * Value exposed by `GlobalSearchProvider` via context.
 */
export type GlobalSearchContextValue = {
  state: GlobalSearchState;
  config: GlobalSearchConfig;
  open: () => void;
  close: () => void;
  toggle: () => void;
  setQuery: (query: string) => void;
  setSelectedId: (id: string | null) => void;
  selectNext: () => void;
  selectPrevious: () => void;
  executeSelected: () => void;
  allItems: GlobalSearchItem[];
  recentItems: GlobalSearchItem[];
  addRecent: (item: GlobalSearchItem) => void;
  clearRecents: () => void;
  /** Push into a sub-page showing the given item's children. */
  drillDown: (item: GlobalSearchItem) => void;
  /** Pop back one level in the sub-page stack. */
  drillUp: () => void;
  /** Current sub-page stack depth. */
  subPageDepth: number;
  /** Current sub-page parent item, if any. */
  currentSubPage: SubPageEntry | null;
};
