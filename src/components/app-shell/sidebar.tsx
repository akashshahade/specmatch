"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus, Home, Building2, Download, Settings, LifeBuoy } from "lucide-react";
import { cn } from "@/lib/utils";
import { useChrome } from "./chrome";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const TOP: NavItem[] = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/vendors", label: "Vendors", icon: Building2 },
  { href: "/exports", label: "Exports", icon: Download },
];

const BOTTOM: NavItem[] = [
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/help", label: "Help", icon: LifeBuoy },
];

function Row({ item, active }: { item: NavItem; active: boolean }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 h-10 px-3 rounded-[var(--radius-lg)] transition-colors relative",
        active
          ? "bg-[var(--color-primary)]/[0.09] text-[var(--color-primary)] font-medium"
          : "text-[var(--color-ink-secondary)] hover:bg-black/[0.05] hover:text-[var(--color-ink)]"
      )}
    >
      {active && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-[var(--color-primary)]" />
      )}
      <Icon className="h-[20px] w-[20px] shrink-0" strokeWidth={1.75} />
      <span className="t-body-sm">{item.label}</span>
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen } = useChrome();

  const isActive = (href: string) =>
    href === "/home" ? pathname === "/home" : pathname.startsWith(href);

  if (!sidebarOpen) return null;

  return (
    <>
      {/* spacer keeps content clear of the fixed rail */}
      <div className="w-60 shrink-0" aria-hidden />
      <aside className="fixed left-0 top-14 bottom-0 z-40 w-60 bg-[var(--color-surface)] border-r border-[var(--color-hairline)]">
        <div className="flex flex-col h-full p-3">
          <Link
            href="/projects/new"
            className="flex items-center justify-center gap-2 h-11 rounded-full bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-active)] transition-colors shadow-soft"
          >
            <Plus className="h-5 w-5 shrink-0" strokeWidth={2.25} />
            <span className="t-body-sm font-semibold">New comparison</span>
          </Link>

          <p className="t-eyebrow text-[var(--color-ink-faint)] px-3 mt-6 mb-1.5">Workspace</p>
          <nav className="flex flex-col gap-1">
            {TOP.map((it) => (
              <Row key={it.href} item={it} active={isActive(it.href)} />
            ))}
          </nav>

          <div className="flex-1" />

          <nav className="flex flex-col gap-1">
            {BOTTOM.map((it) => (
              <Row key={it.href} item={it} active={isActive(it.href)} />
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
