import Kbd from "./kbd";
import { cn } from "@/lib/utils";

type FooterProps = {
  className?: string;
};

const Footer = ({ className }: FooterProps) => {
  return (
    <div className={cn("p-1 border-t border-border", className)}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 text-muted-foreground text-xs">
          <span className="px-1.5 py-1">Navigate</span>
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd>
        </div>
        <div className="flex items-center gap-1">
          <button className="rounded-md font-medium inline-flex items-center transition-colors px-2 py-1 text-xs gap-1 hover:bg-accent text-muted-foreground">
            <span className="truncate">Open</span>
            <Kbd>↵</Kbd>
          </button>
          <div className="flex items-center align-center text-center flex-col h-4">
            <div className="border-border h-full border-solid border-s" />
          </div>
          <button className="rounded-md font-medium inline-flex items-center transition-colors px-2 py-1 text-xs gap-1 hover:bg-accent text-muted-foreground">
            <span className="truncate">Actions</span>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Footer;
