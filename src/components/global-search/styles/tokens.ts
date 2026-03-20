import type { GlobalSearchTheme } from "../types";
import { DEFAULT_THEME } from "../utils/constants";

/**
 * Merge user theme with defaults to produce final CSS variable map.
 */
export function resolveTheme(
  userTheme?: GlobalSearchTheme
): Required<GlobalSearchTheme> {
  if (!userTheme) return DEFAULT_THEME;
  return {
    ...DEFAULT_THEME,
    ...userTheme,
    colors: {
      ...DEFAULT_THEME.colors,
      ...userTheme.colors,
    },
  };
}

/**
 * Convert theme to inline CSS custom properties for the shell.
 */
export function themeToStyleVars(
  theme: Required<GlobalSearchTheme>
): React.CSSProperties {
  return {
    "--gs-width": theme.width,
    "--gs-max-width": theme.maxWidth,
    "--gs-max-height": theme.maxHeight,
    "--gs-radius": theme.radius,
    "--gs-shadow": theme.shadow,
    "--gs-spacing": theme.spacing,
    "--gs-section-gap": theme.sectionGap,
    "--gs-item-height": theme.itemHeight,
    "--gs-icon-size": theme.iconSize,
    "--gs-overlay-opacity": String(theme.overlayOpacity),
    "--gs-overlay-blur": theme.overlayBlur,
  } as React.CSSProperties;
}
