"use client";

import { Breadcrumbs, type Crumb } from "./breadcrumbs";

/** Secondary page header — breadcrumbs + page-level actions (sits under the TopBar). */
export function PageHeader({
  breadcrumbs,
  actions,
}: {
  breadcrumbs: Crumb[];
  actions?: React.ReactNode;
}) {
  return (
    <div className="sticky top-14 z-30 min-h-12 py-1.5 flex items-center gap-3 px-4 md:px-6 bg-[var(--color-canvas-soft)]/85 backdrop-blur border-b border-[var(--color-hairline)]">
      <Breadcrumbs items={breadcrumbs} className="flex-1" />
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}
