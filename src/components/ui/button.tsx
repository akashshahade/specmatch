import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40 focus-visible:ring-offset-1 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:bg-[var(--color-primary-active)] shadow-soft",
        secondary:
          "bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-hairline)] hover:bg-[var(--color-canvas-soft)]",
        utility:
          "bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-hairline)] hover:bg-[var(--color-canvas-soft)]",
        ghost: "text-[var(--color-ink)] hover:bg-black/[0.04]",
        subtle:
          "bg-black/[0.04] text-[var(--color-ink)] hover:bg-black/[0.07]",
        danger:
          "bg-[var(--color-surface)] text-[var(--verdict-deviates)] border border-[var(--color-hairline)] hover:bg-[var(--verdict-deviates-soft)]",
        link: "text-[var(--color-primary)] hover:underline underline-offset-2 px-0",
      },
      size: {
        sm: "h-8 px-3.5 text-[14px] rounded-full",
        md: "h-10 px-4.5 text-[15px] rounded-full",
        lg: "h-11 px-5.5 text-[16px] rounded-full",
        pill: "h-10 px-5 text-[15px] rounded-full",
        pillLg: "h-12 px-7 text-[16px] rounded-full",
        icon: "h-9 w-9 rounded-full",
        iconRound: "h-9 w-9 rounded-full",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-[sm-spin_0.8s_linear_infinite]" strokeWidth={1.75} />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
