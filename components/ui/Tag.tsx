import { cn } from "@/lib/cn";

export default function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full border border-line-2 px-3 py-1 font-mono text-[11px] tracking-[0.04em] text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
