import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import Kbd from "./kbd";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};

const SearchInput = ({
  value,
  onChange,
  placeholder = "Search commands...",
  className,
}: SearchInputProps) => {
  return (
    <div className={cn("relative inline-flex items-center border-b border-border", className)}>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent rounded-md border-0 placeholder:text-muted-foreground focus:outline-none transition-colors px-2.5 py-1.5 text-sm h-12 ps-9 pe-9 text-foreground"
        autoFocus
        role="combobox"
        aria-expanded="true"
        aria-controls="global-search-listbox"
        aria-autocomplete="list"
        aria-label="Search"
      />
      <span className="absolute inset-y-0 start-0 flex items-center ps-2.5">
        <Search className="shrink-0 text-muted-foreground size-5" />
      </span>
      <span className="absolute inset-y-0 end-0 flex items-center pe-2.5">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground font-medium text-sm">Ask AI</span>
          <Kbd>Tab</Kbd>
        </div>
      </span>
    </div>
  );
};

export default SearchInput;
