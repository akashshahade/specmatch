"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/** Lightweight CSS hover/focus tooltip. */
export function Tooltip({
  content,
  children,
  side = "top",
  className,
}: {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom";
  className?: string;
}) {
  return (
    <span className="relative inline-flex group/tt">
      {children}
      <span
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-1/2 -translate-x-1/2 z-[300] whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--color-ink)] px-2.5 py-1.5 text-[12px] font-medium leading-none text-white opacity-0 translate-y-0.5 shadow-elevated transition-all duration-150 group-hover/tt:opacity-100 group-hover/tt:translate-y-0 group-focus-within/tt:opacity-100",
          side === "top" ? "bottom-full mb-2" : "top-full mt-2",
          className
        )}
      >
        {content}
        <span
          className={cn(
            "absolute left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 bg-[var(--color-ink)]",
            side === "top" ? "top-full -mt-1" : "bottom-full -mb-1"
          )}
          aria-hidden
        />
      </span>
    </span>
  );
}
