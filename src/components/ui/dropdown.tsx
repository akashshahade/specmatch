"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface DropdownContextValue {
  open: boolean;
  setOpen: (v: boolean) => void;
}
const DropdownContext = React.createContext<DropdownContextValue | null>(null);

export function DropdownMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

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
    <DropdownContext.Provider value={{ open, setOpen }}>
      <div ref={ref} className="relative inline-block">
        {children}
      </div>
    </DropdownContext.Provider>
  );
}

export function DropdownTrigger({ children }: { children: React.ReactElement }) {
  const ctx = React.useContext(DropdownContext)!;
  return React.cloneElement(children as React.ReactElement<Record<string, unknown>>, {
    onClick: (e: React.MouseEvent) => {
      e.stopPropagation();
      ctx.setOpen(!ctx.open);
    },
    "aria-haspopup": "menu",
    "aria-expanded": ctx.open,
  });
}

export function DropdownContent({
  children,
  align = "end",
  className,
}: {
  children: React.ReactNode;
  align?: "start" | "end";
  className?: string;
}) {
  const ctx = React.useContext(DropdownContext)!;
  if (!ctx.open) return null;
  return (
    <div
      role="menu"
      className={cn(
        "absolute z-50 mt-2 min-w-52 p-1.5 bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[var(--radius-xl)] shadow-elevated animate-fade-up",
        align === "end" ? "right-0" : "left-0",
        className
      )}
    >
      {children}
    </div>
  );
}

export function DropdownItem({
  children,
  onSelect,
  destructive,
  icon: Icon,
}: {
  children: React.ReactNode;
  onSelect?: () => void;
  destructive?: boolean;
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}) {
  const ctx = React.useContext(DropdownContext)!;
  return (
    <button
      role="menuitem"
      onClick={() => {
        ctx.setOpen(false);
        onSelect?.();
      }}
      className={cn(
        "w-full flex items-center gap-3 px-2.5 py-2 rounded-[var(--radius-md)] t-body-sm text-left transition-colors",
        destructive
          ? "text-[var(--verdict-deviates)] hover:bg-[var(--verdict-deviates-soft)]"
          : "text-[var(--color-ink-secondary)] hover:bg-[var(--color-primary)]/[0.07] hover:text-[var(--color-ink)]"
      )}
    >
      {Icon && <Icon className="h-[18px] w-[18px] shrink-0 opacity-80" strokeWidth={1.75} />}
      {children}
    </button>
  );
}

export function DropdownLabel({ children }: { children: React.ReactNode }) {
  return <div className="px-2.5 pt-1.5 pb-1 t-eyebrow text-[var(--color-ink-faint)]">{children}</div>;
}

export function DropdownSeparator() {
  return <div className="my-1.5 h-px bg-[var(--color-hairline)]" />;
}
