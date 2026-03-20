import { useGlobalSearchContext } from "../providers/global-search-provider";
import { AnimatePresence, motion } from "framer-motion";

const DetailPanel = () => {
  const { state, allItems } = useGlobalSearchContext();
  const selectedItem = allItems.find((i) => i.id === state.selectedId);

  if (!selectedItem) return null;

  return (
    <div className="w-[280px] shrink-0 border-l border-border bg-card/40 p-4 flex flex-col gap-4 overflow-y-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedItem.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="flex flex-col gap-4 h-full"
        >
          {/* Icon + Title */}
          <div className="flex flex-col items-center gap-3 pt-4 pb-2">
            {selectedItem.icon && (
              <motion.span
                className="flex items-center justify-center size-12 rounded-lg bg-muted/50 p-2"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.2, ease: "easeOut", delay: 0.05 }}
              >
                {typeof selectedItem.icon === "string" ? (
                  <img src={selectedItem.icon} className="size-8" alt="" />
                ) : (
                  selectedItem.icon
                )}
              </motion.span>
            )}
            <div className="text-center space-y-1">
              <h3 className="text-sm font-semibold text-foreground leading-tight">
                {selectedItem.label}
              </h3>
              {selectedItem.source && (
                <p className="text-xs text-muted-foreground">{selectedItem.source}</p>
              )}
            </div>
          </div>

          {/* Description */}
          {selectedItem.description && (
            <motion.div
              className="space-y-1.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.08 }}
            >
              <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground/70">
                Description
              </span>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {selectedItem.description}
              </p>
            </motion.div>
          )}

          {/* Meta info */}
          <motion.div
            className="space-y-2 mt-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {selectedItem.type && (
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground/70">
                  Type
                </span>
                <span className="text-xs text-muted-foreground bg-muted/50 px-2 py-0.5 rounded">
                  {selectedItem.type}
                </span>
              </div>
            )}
            {selectedItem.shortcut && selectedItem.shortcut.length > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground/70">
                  Shortcut
                </span>
                <div className="flex gap-1">
                  {selectedItem.shortcut.map((k) => (
                    <kbd
                      key={k}
                      className="px-1.5 py-0.5 text-[10px] font-medium rounded bg-muted/70 text-muted-foreground border border-border"
                    >
                      {k}
                    </kbd>
                  ))}
                </div>
              </div>
            )}
            {selectedItem.keywords && selectedItem.keywords.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground/70">
                  Keywords
                </span>
                <div className="flex flex-wrap gap-1">
                  {selectedItem.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="text-[10px] px-1.5 py-0.5 rounded bg-muted/40 text-muted-foreground"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default DetailPanel;
