"use client";

import * as React from "react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
}

/** Custom styled select (replaces the default native dropdown look). */
export function SelectMenu({
  value,
  onChange,
  options,
  placeholder = "Select…",
  className,
  id,
}: {
  value: string;
  onChange: (v: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  id?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value);

  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "w-full h-10 pl-3 pr-2.5 flex items-center justify-between gap-2 bg-[var(--color-surface)] border rounded-[var(--radius-md)] t-body-sm text-left transition-colors",
          open
            ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/15"
            : "border-[var(--color-hairline)] hover:border-[var(--color-ink-faint)]"
        )}
      >
        <span className={cn("truncate", selected ? "text-[var(--color-ink)]" : "text-[var(--color-ink-faint)]")}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={cn("h-4 w-4 text-[var(--color-ink-muted)] transition-transform shrink-0", open && "rotate-180")}
          strokeWidth={1.75}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute z-50 mt-1.5 w-full max-h-64 overflow-auto p-1.5 bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[var(--radius-lg)] shadow-elevated animate-fade-up"
        >
          {options.map((o) => {
            const active = o.value === value;
            return (
              <button
                key={o.value}
                role="option"
                aria-selected={active}
                type="button"
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className={cn(
                  "w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-[var(--radius-md)] t-body-sm text-left transition-colors",
                  active
                    ? "bg-[var(--color-primary)]/[0.09] text-[var(--color-primary)] font-medium"
                    : "text-[var(--color-ink-secondary)] hover:bg-black/[0.04]"
                )}
              >
                {o.label}
                {active && <Check className="h-4 w-4 shrink-0" strokeWidth={2} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
