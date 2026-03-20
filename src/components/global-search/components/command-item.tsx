import type { GlobalSearchItem } from "../types";
import { cn } from "@/lib/utils";
import Kbd from "./kbd";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

type CommandItemProps = {
  item: GlobalSearchItem;
  isSelected: boolean;
  onSelect: () => void;
  onHover: () => void;
  hasChildren?: boolean;
};

const CommandItem = ({ item, isSelected, onSelect, onHover, hasChildren }: CommandItemProps) => {
  return (
    <button
      role="option"
      aria-selected={isSelected}
      className={cn(
        "group relative w-full flex items-center gap-1.5 p-1.5 text-sm select-none outline-none",
        "transition-colors",
        isSelected
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground"
      )}
      onClick={onSelect}
      onMouseEnter={onHover}
      data-selected={isSelected}
    >
      {/* Shared layout highlight — animates position between items */}
      {isSelected && (
        <motion.div
          layoutId="gs-highlight"
          className="absolute inset-px rounded-md bg-muted z-[-1]"
          transition={{ type: "spring", stiffness: 500, damping: 38, mass: 0.8 }}
        />
      )}

      <div className="relative flex items-center justify-between w-full p-1">
        <div className="flex items-center gap-2.5">
          {item.icon && (
            <span className="flex items-center justify-center size-5 shrink-0">
              {typeof item.icon === "string" ? (
                <img src={item.icon} className="size-5" alt="" />
              ) : (
                item.icon
              )}
            </span>
          )}
          <span>{item.label}</span>
          {item.source && (
            <span className="text-muted-foreground font-medium">{item.source}</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {item.shortcut && item.shortcut.map((k) => <Kbd key={k}>{k}</Kbd>)}
          {hasChildren && (
            <ChevronRight className={cn(
              "size-3.5 transition-transform",
              isSelected ? "text-muted-foreground translate-x-0.5" : "text-muted-foreground/60"
            )} />
          )}
          {item.type && !hasChildren && (
            <span className="text-muted-foreground text-xs font-medium">{item.type}</span>
          )}
        </div>
      </div>
    </button>
  );
};

export default CommandItem;
