"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface TabsContextValue {
  value: string;
  setValue: (v: string) => void;
}
const TabsContext = React.createContext<TabsContextValue | null>(null);

export function Tabs({
  defaultValue,
  value: controlled,
  onValueChange,
  children,
  className,
}: {
  defaultValue?: string;
  value?: string;
  onValueChange?: (v: string) => void;
  children: React.ReactNode;
  className?: string;
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? "");
  const value = controlled ?? internal;
  const setValue = (v: string) => {
    setInternal(v);
    onValueChange?.(v);
  };
  return (
    <TabsContext.Provider value={{ value, setValue }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex items-center gap-1 p-1 bg-[var(--color-canvas-soft)] border border-[var(--color-hairline)] rounded-[var(--radius-lg)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function TabsTrigger({ value, children }: { value: string; children: React.ReactNode }) {
  const ctx = React.useContext(TabsContext)!;
  const active = ctx.value === value;
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={() => ctx.setValue(value)}
      className={cn(
        "px-3.5 h-8 rounded-[var(--radius-md)] t-caption font-medium transition-colors",
        active
          ? "bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm"
          : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
      )}
    >
      {children}
    </button>
  );
}

export function TabsContent({
  value,
  children,
  className,
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ctx = React.useContext(TabsContext)!;
  if (ctx.value !== value) return null;
  return <div className={cn("animate-fade-up", className)}>{children}</div>;
}

/** Vertical nav-style tabs (settings sidebar). */
export function VerticalTabs({
  value,
  onValueChange,
  items,
}: {
  value: string;
  onValueChange: (v: string) => void;
  items: { value: string; label: string; icon?: React.ComponentType<{ className?: string; strokeWidth?: number }> }[];
}) {
  return (
    <nav className="flex flex-col gap-0.5">
      {items.map((it) => {
        const active = value === it.value;
        const Icon = it.icon;
        return (
          <button
            key={it.value}
            onClick={() => onValueChange(it.value)}
            className={cn(
              "flex items-center gap-2.5 px-3 h-9 rounded-[var(--radius-md)] t-body-sm text-left transition-colors",
              active
                ? "bg-[var(--color-primary)]/[0.08] text-[var(--color-primary)] font-medium"
                : "text-[var(--color-ink-secondary)] hover:bg-black/[0.04]"
            )}
          >
            {Icon && <Icon className="h-4 w-4" strokeWidth={1.75} />}
            {it.label}
          </button>
        );
      })}
    </nav>
  );
}
