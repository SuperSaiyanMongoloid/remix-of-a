import type { GlobalSearchTheme } from "../types";

/**
 * Default theme values applied when no overrides are provided.
 *
 * All colors reference CSS custom-properties from the design system
 * so they automatically adapt to light/dark mode.
 */
export const DEFAULT_THEME: Required<GlobalSearchTheme> = {
  width: "100%",
  maxWidth: "920px",
  maxHeight: "480px",
  radius: "0.5rem",
  overlayOpacity: 0.5,
  overlayBlur: "4px",
  spacing: "0.25rem",
  sectionGap: "0.25rem",
  itemHeight: "2.25rem",
  typographyScale: 1,
  shadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
  border: "1px solid hsl(var(--border))",
  focusRing: "2px solid hsl(var(--ring))",
  iconSize: "1.25rem",
  translucent: true,
  showDetailPanel: true,
  colors: {},
};

/** Default input placeholder. */
export const DEFAULT_PLACEHOLDER = "Search commands...";

/** Default debounce for the search input in ms. */
export const DEFAULT_DEBOUNCE_MS = 150;

/** Default trigger shortcut key (combined with ⌘ / Ctrl). */
export const DEFAULT_TRIGGER_SHORTCUT = "k";

/** Default max number of persisted recent searches. */
export const DEFAULT_MAX_RECENTS = 5;

/** Default localStorage key for recent searches. */
export const DEFAULT_RECENTS_KEY = "global-search-recent";
