import { type ReactNode } from "react";
import { useShortcut } from "@remcostoeten/use-shortcut";
import { useGlobalSearchContext } from "./global-search-provider";

type ShortcutProviderProps = {
  children: ReactNode;
};

/**
 * Registers all global keyboard shortcuts for the search palette.
 * Must be rendered inside GlobalSearchProvider.
 */
export function ShortcutProvider({ children }: ShortcutProviderProps) {
  const {
    toggle, close, selectNext, selectPrevious, executeSelected,
    state, drillUp, subPageDepth,
  } = useGlobalSearchContext();

  const hotkeys = useShortcut();

  // Global trigger: ⌘K
  hotkeys.mod.key("k").on((e) => {
    e.preventDefault();
    toggle();
  });

  if (state.isOpen) {
    // Escape: drill up if in sub-page, otherwise close
    hotkeys.key("escape").on((e) => {
      e.preventDefault();
      if (subPageDepth > 0) {
        drillUp();
      } else {
        close();
      }
    });

    // Backspace when query is empty: drill up
    hotkeys.key("backspace").on((e) => {
      if (state.query === "" && subPageDepth > 0) {
        e.preventDefault();
        drillUp();
      }
    });

    // Arrow navigation
    hotkeys.key("arrowdown").on((e) => {
      e.preventDefault();
      selectNext();
    });

    hotkeys.key("arrowup").on((e) => {
      e.preventDefault();
      selectPrevious();
    });

    // Enter to execute
    hotkeys.key("enter").on((e) => {
      e.preventDefault();
      executeSelected();
    });
  }

  return <>{children}</>;
}
