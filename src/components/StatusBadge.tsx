import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/types/portfolio";

type BadgeStatus =
  | ProjectStatus
  | "Active Research"
  | "Research Concept"
  | "Applied Exploration";

const STATUS_CLASS: Record<BadgeStatus, string> = {
  "Active Development": "border-line-strong bg-accent text-[#121114]",
  "Live Prototype": "border-line-strong bg-lime text-[#121114]",
  Completed: "border-line-strong bg-surface text-ink",
  "Research Framework": "border-line-strong bg-purple text-[#F3EEE4]",
  Concept: "border-dashed border-line-strong bg-transparent text-ink-secondary",
  "Active Research": "border-line-strong bg-purple text-[#F3EEE4]",
  "Applied Exploration": "border-line-strong bg-surface text-ink",
  "Research Concept": "border-dashed border-line-strong bg-transparent text-ink-secondary",
};

export function StatusBadge({
  status,
  className,
}: {
  status: BadgeStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider whitespace-nowrap uppercase",
        STATUS_CLASS[status],
        className
      )}
    >
      {status}
    </span>
  );
}
