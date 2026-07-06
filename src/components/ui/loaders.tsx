"use client";

import { cn } from "@/lib/utils";

/** Spinning ring loader (SVG stroke-dash animation). */
export function Spinner({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 50 50"
      className={cn("text-[var(--color-primary)]", className)}
      role="status"
      aria-label="Loading"
    >
      <circle
        cx="25"
        cy="25"
        r="20"
        fill="none"
        stroke="currentColor"
        strokeOpacity={0.15}
        strokeWidth={4}
      />
      <circle
        cx="25"
        cy="25"
        r="20"
        fill="none"
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray="90 150"
        style={{ animation: "sm-spin 0.9s linear infinite", transformOrigin: "center" }}
      />
    </svg>
  );
}

/** Three-dot bouncing loader. */
export function DotsLoader({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1", className)} aria-label="Working">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]"
          style={{ animation: "sm-dot-bounce 1.2s ease-in-out infinite", animationDelay: `${i * 0.16}s` }}
        />
      ))}
    </span>
  );
}

/** Determinate progress bar. */
export function ProgressBar({
  value,
  className,
  tone = "primary",
}: {
  value: number;
  className?: string;
  tone?: "primary" | "green";
}) {
  const color = tone === "green" ? "var(--verdict-complies)" : "var(--color-primary)";
  return (
    <div
      className={cn(
        "h-2 w-full rounded-full bg-black/[0.06] overflow-hidden",
        className
      )}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full transition-[width] duration-500 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, value))}%`, background: color }}
      />
    </div>
  );
}

/** Animated concentric radar/scan ring — used during document "reading". */
export function ScanLoader({ size = 88, label }: { size?: number; label?: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        <div className="absolute inset-0 rounded-full border-2 border-[var(--color-primary)]/15" />
        <div
          className="absolute inset-2 rounded-full border-2 border-[var(--color-primary)]/25"
          style={{ animation: "sm-pulse-soft 1.8s ease-in-out infinite" }}
        />
        <svg viewBox="0 0 100 100" className="absolute inset-0">
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray="70 200"
            style={{ animation: "sm-spin 1.4s linear infinite", transformOrigin: "center" }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <DotsLoader />
        </div>
      </div>
      {label && (
        <p className="t-caption text-[var(--color-ink-muted)] tabular-nums">{label}</p>
      )}
    </div>
  );
}
