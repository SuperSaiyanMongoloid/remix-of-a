import { cn } from "@/lib/utils";
import { Search } from "lucide-react";

type EmptyStateProps = {
  query?: string;
  className?: string;
};

const EmptyState = ({ query, className }: EmptyStateProps) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-10 text-muted-foreground",
        className
      )}
      role="status"
    >
      <Search className="size-8 mb-2 opacity-40" />
      <p className="text-sm">
        {query ? `No results for "${query}"` : "No commands available"}
      </p>
    </div>
  );
};

export default EmptyState;
