import { useRef, useState } from "react";
import { useGlobalSearchContext } from "../providers/global-search-provider";
import Section from "./section";
import EmptyState from "./empty-state";
import SubPageHeader from "./sub-page-header";
import { cn } from "@/lib/utils";
import { Clock, X } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";

type SectionListProps = {
  className?: string;
};

/** Track navigation direction for exit/enter animations. */
const useNavigationDirection = (depth: number) => {
  const prevDepth = useRef(depth);
  const direction = depth > prevDepth.current ? 1 : -1;
  prevDepth.current = depth;
  return direction;
};

const pageVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir * 40,
    filter: "blur(4px)",
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir * -24,
    filter: "blur(4px)",
  }),
};

const pageTransition = {
  duration: 0.28,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
};

const SectionList = ({ className }: SectionListProps) => {
  const {
    state, config, setSelectedId,
    recentItems, clearRecents,
    currentSubPage, subPageDepth,
  } = useGlobalSearchContext();

  const direction = useNavigationDirection(subPageDepth);

  const showRecents =
    config.showRecentSearches !== false &&
    state.query.trim() === "" &&
    recentItems.length > 0 &&
    subPageDepth === 0;

  const visibleSections = state.sections.filter(
    (s) => s.items.length > 0 || s.status === "loading"
  );

  const isAllEmpty =
    !showRecents &&
    state.sections.every((s) => s.status === "success") &&
    visibleSections.length === 0;

  return (
    <LayoutGroup id="global-search">
      <div
        id="global-search-listbox"
        role="listbox"
        aria-label="Search results"
        className={cn(
          "relative overflow-hidden flex flex-col flex-1",
          className
        )}
      >
        {/* Sub-page breadcrumb header */}
        <AnimatePresence mode="wait">
          {currentSubPage && (
            <SubPageHeader key={`breadcrumb-${currentSubPage.item.id}`} />
          )}
        </AnimatePresence>

        {/* Page content with directional slide */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSubPage?.item.id ?? "root"}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={pageTransition}
            className="relative divide-y divide-border scroll-py-1 overflow-y-auto flex-1 focus:outline-none"
          >
            {isAllEmpty && <EmptyState query={state.query} />}

            {/* Recent searches section */}
            {showRecents && (
              <Section
                section={{
                  sectionId: "__recents",
                  status: "success",
                  items: recentItems.map((item) => ({
                    ...item,
                    icon: item.icon ?? undefined,
                  })),
                }}
                title="Recent Searches"
                titleIcon={<Clock className="size-3 text-muted-foreground" />}
                titleAction={
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      clearRecents();
                    }}
                    className="text-[10px] text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                    aria-label="Clear recent searches"
                  >
                    <X className="size-3" />
                    Clear
                  </button>
                }
                selectedId={state.selectedId}
                onSelect={setSelectedId}
                onHover={setSelectedId}
              />
            )}

            {/* Normal / sub-page sections */}
            {!isAllEmpty && state.sections.map((sectionState, idx) => {
              const sectionDef = config.sections.find(
                (s) => s.id === sectionState.sectionId
              );
              return (
                <motion.div
                  key={sectionState.sectionId}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.22,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                >
                  <Section
                    section={sectionState}
                    title={currentSubPage ? undefined : sectionDef?.title}
                    selectedId={state.selectedId}
                    onSelect={setSelectedId}
                    onHover={setSelectedId}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
};

export default SectionList;
