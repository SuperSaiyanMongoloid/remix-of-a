import { useGlobalSearchContext } from "../providers/global-search-provider";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Breadcrumb header shown when drilled into a sub-page.
 * Uses shared layout animations for icon continuity.
 */
const SubPageHeader = () => {
  const { drillUp, currentSubPage, subPageDepth, state } = useGlobalSearchContext();

  if (!currentSubPage) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden border-b border-border bg-muted/20"
    >
      <div className="flex items-center gap-1.5 px-3 py-2">
        <button
          onClick={drillUp}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group"
          aria-label="Go back"
        >
          <motion.span
            initial={{ x: 4 }}
            animate={{ x: 0 }}
            className="inline-flex"
          >
            <ArrowLeft className="size-3.5 group-hover:-translate-x-0.5 transition-transform" />
          </motion.span>
          <span>Back</span>
        </button>

        {/* Breadcrumb chain for nested depth */}
        {state.subPageStack.map((entry, idx) => (
          <motion.div
            key={entry.item.id}
            className="flex items-center gap-1.5"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05, duration: 0.18 }}
          >
            <ChevronRight className="size-3 text-muted-foreground/40" />
            <div className="flex items-center gap-1">
              {entry.item.icon && (
                <motion.span
                  layoutId={`gs-icon-${entry.item.id}`}
                  className="flex items-center justify-center size-4 shrink-0"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                >
                  {typeof entry.item.icon === "string" ? (
                    <img src={entry.item.icon} className="size-4" alt="" />
                  ) : (
                    entry.item.icon
                  )}
                </motion.span>
              )}
              <span className={`text-xs font-medium ${
                idx === state.subPageStack.length - 1
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}>
                {entry.item.label}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default SubPageHeader;
