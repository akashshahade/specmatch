"use client";

import { ScanSearch } from "lucide-react";
import {
  MATRIX,
  VENDORS,
  SPEC_DOC,
  type VendorId,
} from "@/data/fixtures";
import { VerdictChip } from "@/components/verdict-chip";
import { OutcomeChip } from "@/components/outcome-banner";
import { useEvidence } from "@/components/evidence/evidence-drawer";

export function MatrixTable() {
  const { openEvidence } = useEvidence();
  const vendors: VendorId[] = ["apex", "shakti"];

  return (
    <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface)]">
      <table className="w-full border-collapse min-w-[820px]">
        <thead>
          <tr className="bg-[var(--color-canvas-soft)]">
            <th className="sticky left-0 z-10 bg-[var(--color-canvas-soft)] text-left px-4 py-3 t-eyebrow text-[var(--color-ink-faint)] border-b border-[var(--color-hairline)] min-w-[220px]">
              Parameter
            </th>
            <th className="text-left px-4 py-3 border-b border-[var(--color-hairline)] min-w-[200px]">
              <span className="t-eyebrow text-[var(--color-ink-faint)]">Required</span>
              <p className="t-caption text-[var(--color-ink-muted)] font-normal mt-1">{SPEC_DOC.label}</p>
            </th>
            {vendors.map((id) => {
              const v = VENDORS[id];
              return (
                <th key={id} className="text-left px-4 py-3 border-b border-[var(--color-hairline)] min-w-[200px]">
                  <div className="flex flex-col gap-1.5">
                    <span className="t-body-sm font-semibold text-[var(--color-ink)]">{v.shortName}</span>
                    <OutcomeChip outcome={v.outcome} />
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {MATRIX.map((row) => (
            <tr key={row.reqId} className="border-t border-[var(--color-hairline)] align-top hover:bg-[var(--color-canvas-soft)]/50 transition-colors">
              <td className="sticky left-0 z-10 bg-[var(--color-surface)] px-4 py-3 border-b border-[var(--color-hairline)]">
                <div className="flex items-start gap-2">
                  <span className="t-caption font-semibold text-[var(--color-ink-faint)] tabular-nums">{row.reqId}</span>
                  <div>
                    <p className="t-body-sm text-[var(--color-ink)] capitalize">
                      {row.parameter.replace(/_/g, " ")}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 border-b border-[var(--color-hairline)]">
                <button
                  onClick={() => openEvidence(row.reqId, null)}
                  className="text-left t-body-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-primary)] transition-colors"
                >
                  {row.displayText}
                </button>
              </td>
              {vendors.map((id) => {
                const cell = row[id];
                return (
                  <td key={id} className="px-4 py-3 border-b border-[var(--color-hairline)]">
                    <button
                      onClick={() => openEvidence(row.reqId, id)}
                      className="group text-left w-full"
                      title="View evidence"
                    >
                      <VerdictChip verdict={cell.verdict} />
                      <p className="t-caption text-[var(--color-ink-muted)] mt-1.5 flex items-center gap-1 group-hover:text-[var(--color-primary)] transition-colors">
                        {cell.offered}
                        <ScanSearch className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={1.75} />
                      </p>
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
