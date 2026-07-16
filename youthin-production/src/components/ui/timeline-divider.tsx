import { formatTimecode } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function TimelineDivider({ label, className }: { label?: string; className?: string }) {
  return (
    <div className={cn("mx-auto flex max-w-7xl items-center gap-4 px-6 lg:px-10", className)}>
      <span className="font-mono text-[10px] text-ink-400">{label ?? formatTimecode(0)}</span>
      <div className="timeline-ruler flex-1 text-ink-300 dark:text-ink-600" />
      <span className="font-mono text-[10px] text-ink-400">REC ●</span>
    </div>
  );
}
