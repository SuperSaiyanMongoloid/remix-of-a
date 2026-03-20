import { cn } from "@/lib/utils";

type LoadingStateProps = {
  rows?: number;
  className?: string;
};

const LoadingState = ({ rows = 3, className }: LoadingStateProps) => {
  return (
    <div className={cn("p-2 space-y-1", className)} role="status" aria-label="Loading results">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-2.5 p-2 animate-pulse">
          <div className="size-5 rounded bg-muted" />
          <div className="h-3.5 rounded bg-muted" style={{ width: `${60 + Math.random() * 30}%` }} />
        </div>
      ))}
      <span className="sr-only">Loading search results...</span>
    </div>
  );
};

export default LoadingState;
