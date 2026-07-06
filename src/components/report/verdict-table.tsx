"use client";

import { ScanSearch, Info } from "lucide-react";
import {
  REQUIREMENTS,
  NOT_STATED_FOOTNOTE,
  type Vendor,
} from "@/data/fixtures";
import { VerdictChip } from "@/components/verdict-chip";
import { Tooltip } from "@/components/ui/tooltip";
import { useEvidence } from "@/components/evidence/evidence-drawer";
import { cn } from "@/lib/utils";

export function VerdictTable({ vendor }: { vendor: Vendor }) {
  const { openEvidence } = useEvidence();
  const hasNotStated = vendor.rows.some((r) => r.verdict === "not_stated");

  return (
    <div>
      <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface)] shadow-soft">
        <table className="w-full border-collapse min-w-[720px]">
          <thead>
            <tr className="bg-[var(--color-canvas-soft)] text-left">
              <Th className="w-10">#</Th>
              <Th>Requirement</Th>
              <Th>Required</Th>
              <Th>Offered</Th>
              <Th>Verdict</Th>
              <Th className="text-right pr-4">Evidence</Th>
            </tr>
          </thead>
          <tbody>
            {vendor.rows.map((row, i) => {
              const req = REQUIREMENTS.find((r) => r.id === row.reqId)!;
              return (
                <tr
                  key={row.reqId}
                  className={cn(
                    "border-t border-[var(--color-hairline)] align-top transition-colors hover:bg-[var(--color-primary)]/[0.03]",
                    i % 2 === 1 && "bg-[var(--color-canvas-soft)]/40"
                  )}
                >
                  <Td className="text-[var(--color-ink-faint)] font-semibold tabular-nums">{row.reqId}</Td>
                  <Td>
                    <div className="max-w-[260px]">
                      <p className="text-[var(--color-ink)]">{req.displayText}</p>
                      <p className="t-caption text-[var(--color-ink-faint)] mt-0.5">
                        p.{req.citation.page} · {req.citation.clause}
                      </p>
                    </div>
                  </Td>
                  <Td className="text-[var(--color-ink-secondary)]">{req.displayText.split(",")[0]}</Td>
                  <Td>
                    <div className="flex items-start gap-1.5 max-w-[200px]">
                      <span className="text-[var(--color-ink)]">{row.offered}</span>
                      {row.assumption && (
                        <Tooltip content={row.assumption}>
                          <Info className="h-3.5 w-3.5 mt-0.5 text-[var(--color-primary)] shrink-0" strokeWidth={1.75} />
                        </Tooltip>
                      )}
                    </div>
                    {row.note && (
                      <p className="t-caption text-[var(--color-ink-faint)] mt-1 max-w-[200px]">{row.note}</p>
                    )}
                  </Td>
                  <Td>
                    <VerdictChip verdict={row.verdict} />
                  </Td>
                  <Td className="text-right pr-4">
                    <button
                      onClick={() => openEvidence(row.reqId, vendor.id)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-canvas-soft)] border border-[var(--color-hairline)] px-3 py-1.5 t-caption font-medium text-[var(--color-ink-secondary)] hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-colors"
                    >
                      <ScanSearch className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Evidence
                    </button>
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {hasNotStated && (
        <p className="t-caption text-[var(--color-ink-faint)] mt-2.5 flex items-center gap-1.5">
          <Info className="h-3.5 w-3.5" strokeWidth={1.75} />
          {NOT_STATED_FOOTNOTE}
        </p>
      )}
    </div>
  );
}

function Th({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <th className={`t-eyebrow text-[var(--color-ink-faint)] font-semibold px-3 py-2.5 ${className ?? ""}`}>
      {children}
    </th>
  );
}

function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-3 py-3 t-body-sm ${className ?? ""}`}>{children}</td>;
}
