import { cn } from "@/lib/utils";
import { VERDICT_META, type Verdict } from "@/data/fixtures";

export function VerdictChip({
  verdict,
  muted,
  className,
  size = "md",
}: {
  verdict: Verdict;
  muted?: boolean;
  className?: string;
  size?: "sm" | "md";
}) {
  const meta = VERDICT_META[verdict];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-semibold rounded-full border whitespace-nowrap",
        size === "sm" ? "text-[11px] px-2 py-0.5" : "text-[12px] px-2.5 py-0.5",
        muted && "opacity-55 line-through",
        className
      )}
      style={{
        color: meta.color,
        backgroundColor: meta.soft,
        borderColor: `color-mix(in srgb, ${meta.color} 22%, transparent)`,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: meta.color }}
        aria-hidden
      />
      {meta.label}
    </span>
  );
}
