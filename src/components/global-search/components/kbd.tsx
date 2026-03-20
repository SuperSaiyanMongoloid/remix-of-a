import { cn } from "@/lib/utils";

type KbdProps = {
  children: React.ReactNode;
  className?: string;
};

const Kbd = ({ children, className }: KbdProps) => {
  return (
    <kbd
      className={cn(
        "inline-flex items-center justify-center px-1 rounded-sm font-medium font-sans",
        "bg-card text-foreground ring ring-inset ring-border",
        "h-5 min-w-[20px] text-[11px]",
        className
      )}
    >
      {children}
    </kbd>
  );
};

export default Kbd;
