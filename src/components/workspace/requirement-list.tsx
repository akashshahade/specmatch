"use client";

import { MapPin } from "lucide-react";
import { REQUIREMENTS } from "@/data/fixtures";
import { useEvidence } from "@/components/evidence/evidence-drawer";
import { cn } from "@/lib/utils";

export function RequirementList({ locked }: { locked?: boolean }) {
  const { openEvidence } = useEvidence();

  return (
    <ul className="divide-y divide-[var(--color-hairline)]">
      {REQUIREMENTS.map((r, i) => (
        <li
          key={r.id}
          className="flex items-start gap-3 py-3 animate-fade-up"
          style={{ animationDelay: `${Math.min(i * 40, 400)}ms` }}
        >
          <span className="mt-0.5 t-caption font-semibold text-[var(--color-ink-faint)] tabular-nums w-7 shrink-0">
            {r.id}
          </span>
          <div className="min-w-0 flex-1">
            <p className="t-body-sm text-[var(--color-ink)]">{r.displayText}</p>
            <p className="t-caption text-[var(--color-ink-faint)] mt-0.5 capitalize">
              {r.parameter.replace(/_/g, " ")}
            </p>
          </div>
          <button
            onClick={() => openEvidence(r.id, null)}
            className={cn(
              "shrink-0 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 t-caption font-medium transition-colors",
              "border-[var(--color-hairline)] text-[var(--color-ink-muted)] hover:border-[var(--color-primary)]/40 hover:text-[var(--color-primary)]"
            )}
            title="View source clause"
          >
            <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
            p.{r.citation.page} · {r.citation.clause}
          </button>
        </li>
      ))}
    </ul>
  );
}
