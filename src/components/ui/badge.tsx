import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-semibold rounded-full border transition-colors",
  {
    variants: {
      tone: {
        neutral:
          "bg-[var(--color-canvas-soft)] text-[var(--color-ink-secondary)] border-[var(--color-hairline)]",
        primary:
          "bg-[var(--color-surface)] text-[var(--color-primary)] border-[var(--color-primary)]/25",
        amber:
          "bg-[var(--color-amber-soft)] text-[var(--color-amber)] border-[var(--color-amber)]/20",
        subject:
          "bg-[var(--verdict-superior-soft)] text-[var(--verdict-superior)] border-[var(--verdict-superior)]/20",
        green:
          "bg-[var(--verdict-complies-soft)] text-[var(--verdict-complies)] border-[var(--verdict-complies)]/20",
      },
      size: {
        sm: "text-[11px] px-2 py-0.5",
        md: "text-[12px] px-2.5 py-0.5",
      },
    },
    defaultVariants: { tone: "neutral", size: "md" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone, size }), className)} {...props} />;
}
