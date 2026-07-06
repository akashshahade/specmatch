import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { OUTCOME_META, type Outcome } from "@/data/fixtures";

const ICONS = {
  acceptable: CheckCircle2,
  conditional: AlertTriangle,
  not_acceptable: XCircle,
} as const;

export function OutcomeBanner({
  outcome,
  vendorName,
  animate,
  className,
}: {
  outcome: Outcome;
  vendorName?: string;
  animate?: boolean;
  className?: string;
}) {
  const meta = OUTCOME_META[outcome];
  const Icon = ICONS[outcome];
  return (
    <div
      className={cn(
        "flex items-start gap-3.5 p-4 rounded-[var(--radius-lg)] border",
        className
      )}
      style={{
        backgroundColor: meta.soft,
        borderColor: `color-mix(in srgb, ${meta.color} 25%, transparent)`,
      }}
    >
      <Icon
        className={cn("h-7 w-7 shrink-0", animate && "animate-scale-in")}
        strokeWidth={1.75}
        style={{ color: meta.color }}
      />
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="t-heading-3" style={{ color: meta.color }}>
            {meta.label}
          </span>
        </div>
        <p className="t-body-sm text-[var(--color-ink-secondary)] mt-0.5">
          {vendorName ? `${vendorName} — ` : ""}
          {meta.blurb}
        </p>
      </div>
    </div>
  );
}

/** Compact outcome chip (matrix column headers, cards). */
export function OutcomeChip({ outcome, className }: { outcome: Outcome; className?: string }) {
  const meta = OUTCOME_META[outcome];
  const Icon = ICONS[outcome];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-semibold rounded-full border text-[11px] leading-none px-2 py-1 whitespace-nowrap",
        className
      )}
      style={{
        color: meta.color,
        backgroundColor: meta.soft,
        borderColor: `color-mix(in srgb, ${meta.color} 22%, transparent)`,
      }}
    >
      <Icon className="h-3 w-3 shrink-0" strokeWidth={2.25} />
      {meta.label}
    </span>
  );
}
