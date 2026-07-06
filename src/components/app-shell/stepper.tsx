"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type StepId = 1 | 2 | 3 | 4 | 5;

const STEPS: { id: StepId; label: string }[] = [
  { id: 1, label: "Upload specification" },
  { id: 2, label: "Review & lock requirements" },
  { id: 3, label: "Add vendor offers" },
  { id: 4, label: "Compare" },
  { id: 5, label: "Report" },
];

export function Stepper({
  current,
  onStepClick,
}: {
  current: StepId;
  onStepClick?: (id: StepId) => void;
}) {
  return (
    <ol className="flex items-center gap-1 overflow-x-auto py-1">
      {STEPS.map((step, i) => {
        const done = step.id < current;
        const active = step.id === current;
        const clickable = done && onStepClick;
        return (
          <li key={step.id} className="flex items-center gap-1 shrink-0">
            <button
              disabled={!clickable}
              onClick={() => clickable && onStepClick(step.id)}
              className={cn(
                "flex items-center gap-2 px-2.5 py-1.5 rounded-[var(--radius-md)] transition-colors",
                clickable && "hover:bg-black/[0.04] cursor-pointer",
                !clickable && "cursor-default"
              )}
            >
              <span
                className={cn(
                  "grid place-items-center h-6 w-6 rounded-full text-[12px] font-semibold shrink-0 transition-colors",
                  done && "bg-[var(--verdict-complies)] text-white",
                  active && "bg-[var(--color-primary)] text-white",
                  !done && !active && "bg-black/[0.06] text-[var(--color-ink-faint)]"
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : step.id}
              </span>
              <span
                className={cn(
                  "t-caption font-medium whitespace-nowrap",
                  active && "text-[var(--color-ink)]",
                  done && "text-[var(--color-ink-secondary)]",
                  !done && !active && "text-[var(--color-ink-faint)]"
                )}
              >
                {step.label}
              </span>
            </button>
            {i < STEPS.length - 1 && (
              <span className="h-px w-4 bg-[var(--color-hairline)] shrink-0" aria-hidden />
            )}
          </li>
        );
      })}
    </ol>
  );
}
