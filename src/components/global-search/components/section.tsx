import type { ReactNode } from "react";
import type { SectionState } from "../types";
import { useGlobalSearchContext } from "../providers/global-search-provider";
import CommandItem from "./command-item";
import LoadingState from "./loading-state";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

type SectionProps = {
  section: SectionState;
  title?: string;
  titleIcon?: ReactNode;
  titleAction?: ReactNode;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string) => void;
  className?: string;
};

const SectionHeader = ({
  title,
  titleIcon,
  titleAction,
}: Pick<SectionProps, "title" | "titleIcon" | "titleAction">) => {
  if (!title) return null;
  return (
    <div className="p-1.5 flex items-center justify-between">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
        {titleIcon}
        {title}
      </div>
      {titleAction}
    </div>
  );
};

const Section = ({
  section,
  title,
  titleIcon,
  titleAction,
  selectedId,
  onSelect,
  onHover,
  className,
}: SectionProps) => {
  const { drillDown } = useGlobalSearchContext();

  if (section.status === "loading") {
    return (
      <div className={cn("p-1 isolate", className)}>
        <SectionHeader title={title} titleIcon={titleIcon} titleAction={titleAction} />
        <LoadingState rows={2} />
      </div>
    );
  }

  if (section.status === "error") {
    return (
      <div className={cn("p-1 isolate", className)}>
        <SectionHeader title={title} titleIcon={titleIcon} titleAction={titleAction} />
        <div className="p-2 text-xs text-destructive">
          Failed to load results
        </div>
      </div>
    );
  }

  if (section.items.length === 0) return null;

  return (
    <div className={cn("p-1 isolate", className)}>
      <SectionHeader title={title} titleIcon={titleIcon} titleAction={titleAction} />
      {section.items.map((item) => (
        <CommandItem
          key={item.id}
          item={item}
          isSelected={selectedId === item.id}
          onSelect={() => {
            if (item.children && item.children.length > 0) {
              drillDown(item);
            } else {
              onSelect(item.id);
            }
          }}
          onHover={() => onHover(item.id)}
          hasChildren={!!item.children && item.children.length > 0}
        />
      ))}
    </div>
  );
};

export default Section;
