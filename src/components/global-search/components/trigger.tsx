import Kbd from "./kbd";
import { useGlobalSearchContext } from "../providers/global-search-provider";
import { cn } from "@/lib/utils";

type TriggerProps = {
  className?: string;
  label?: string;
};

const Trigger = ({ className, label = "Open Search" }: TriggerProps) => {
  const { open } = useGlobalSearchContext();

  return (
    <button
      onClick={open}
      className={cn(
        "inline-flex items-center gap-2 px-4 py-2 rounded-lg",
        "bg-card/70 backdrop-blur-xl ring-1 ring-border text-sm text-foreground",
        "hover:bg-accent/50 transition-colors animate-fade-in",
        className
      )}
    >
      <Kbd>⌘</Kbd>
      <span className="text-muted-foreground">{label}</span>
    </button>
  );
};

export default Trigger;
