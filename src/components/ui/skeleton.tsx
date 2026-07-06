import { cn } from "@/lib/utils";

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[var(--color-canvas-soft)] rounded-[var(--radius-md)]",
        className
      )}
      {...props}
    >
      <div
        className="absolute inset-0 -translate-x-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)",
          animation: "sm-shimmer 1.6s infinite",
        }}
      />
    </div>
  );
}
