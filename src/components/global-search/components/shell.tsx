import { useRef } from "react";
import { useGlobalSearchContext } from "../providers/global-search-provider";
import { useSearchTheme } from "../providers/theme-provider";
import { themeToStyleVars } from "../styles/tokens";
import SearchInput from "./search-input";
import SectionList from "./section-list";
import DetailPanel from "./detail-panel";
import Footer from "./footer";
import { cn } from "@/lib/utils";

type ShellProps = {
  className?: string;
  closing?: boolean;
};

/**
 * The main command palette shell.
 *
 * Renders search input, section list, optional detail panel, and footer.
 * Respects `theme.showDetailPanel` and `theme.translucent` from the theme provider.
 */
const Shell = ({ className, closing = false }: ShellProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { state, setQuery, config } = useGlobalSearchContext();
  const theme = useSearchTheme();
  const styleVars = themeToStyleVars(theme);

  const showDetail = theme.showDetailPanel !== false;
  const translucent = theme.translucent !== false;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className={cn(
        "w-full rounded-lg shadow-2xl shadow-black/50 ring-1 ring-border overflow-hidden",
        "border border-accent/70 flex flex-col",
        translucent
          ? "bg-card/70 backdrop-blur-xl"
          : "bg-card",
        closing ? "animate-scale-out" : "animate-scale-in",
        className
      )}
      style={{
        ...styleVars,
        maxWidth: theme.maxWidth,
        height: theme.maxHeight,
        maxHeight: "calc(100dvh - 4rem)",
        borderRadius: theme.radius,
      }}
    >
      <div className="min-h-0 min-w-0 flex flex-col h-full">
        <SearchInput
          value={state.query}
          onChange={setQuery}
          placeholder={config.placeholder}
        />
        <div className="flex flex-1 min-h-0 divide-x divide-border">
          <div className="flex flex-col flex-1 min-w-0">
            <SectionList />
            <Footer />
          </div>
          {showDetail && <DetailPanel />}
        </div>
      </div>
    </div>
  );
};

export default Shell;
