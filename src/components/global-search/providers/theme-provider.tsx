import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { GlobalSearchTheme } from "../types";
import { resolveTheme } from "../styles/tokens";

type ThemeContextValue = {
  theme: Required<GlobalSearchTheme>;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useSearchTheme(): Required<GlobalSearchTheme> {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useSearchTheme must be used within a ThemeProvider");
  }
  return ctx.theme;
}

type ThemeProviderProps = {
  theme?: GlobalSearchTheme;
  children: ReactNode;
};

export function SearchThemeProvider({ theme, children }: ThemeProviderProps) {
  const resolved = useMemo(() => resolveTheme(theme), [theme]);

  return (
    <ThemeContext.Provider value={{ theme: resolved }}>
      {children}
    </ThemeContext.Provider>
  );
}
