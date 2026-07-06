import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex items-center gap-1 min-w-0", className)}>
      {items.map((c, i) => {
        const last = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-1 min-w-0">
            {c.href && !last ? (
              <Link
                href={c.href}
                className="t-body-sm text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors truncate"
              >
                {c.label}
              </Link>
            ) : (
              <span
                className={cn(
                  "t-body-sm truncate",
                  last ? "text-[var(--color-ink)] font-medium" : "text-[var(--color-ink-muted)]"
                )}
              >
                {c.label}
              </span>
            )}
            {!last && (
              <ChevronRight className="h-3.5 w-3.5 text-[var(--color-ink-faint)] shrink-0" strokeWidth={1.75} />
            )}
          </span>
        );
      })}
    </nav>
  );
}
