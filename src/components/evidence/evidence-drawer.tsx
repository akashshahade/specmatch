"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import {
  REQUIREMENTS,
  VENDORS,
  getRequirement,
  SPEC_DOC,
  type VendorId,
} from "@/data/fixtures";
import { VerdictChip } from "@/components/verdict-chip";
import { ClauseFacsimile } from "./clause-facsimile";
import { cn } from "@/lib/utils";

interface EvidenceState {
  reqId: string;
  vendorId: VendorId | null;
}

interface EvidenceContextValue {
  openEvidence: (reqId: string, vendorId?: VendorId | null) => void;
  close: () => void;
}

const EvidenceContext = React.createContext<EvidenceContextValue | null>(null);

export function useEvidence() {
  const ctx = React.useContext(EvidenceContext);
  if (!ctx) throw new Error("useEvidence must be used within EvidenceProvider");
  return ctx;
}

export function EvidenceProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<EvidenceState | null>(null);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const openEvidence = React.useCallback(
    (reqId: string, vendorId: VendorId | null = null) => setState({ reqId, vendorId }),
    []
  );
  const close = React.useCallback(() => setState(null), []);

  const go = React.useCallback(
    (dir: -1 | 1) => {
      setState((s) => {
        if (!s) return s;
        const idx = REQUIREMENTS.findIndex((r) => r.id === s.reqId);
        const next = (idx + dir + REQUIREMENTS.length) % REQUIREMENTS.length;
        return { ...s, reqId: REQUIREMENTS[next].id };
      });
    },
    []
  );

  React.useEffect(() => {
    if (!state) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [state, close, go]);

  return (
    <EvidenceContext.Provider value={{ openEvidence, close }}>
      {children}
      {mounted &&
        state &&
        createPortal(<Drawer state={state} onClose={close} onNav={go} />, document.body)}
    </EvidenceContext.Provider>
  );
}

function Drawer({
  state,
  onClose,
  onNav,
}: {
  state: EvidenceState;
  onClose: () => void;
  onNav: (dir: -1 | 1) => void;
}) {
  const req = getRequirement(state.reqId);
  const vendor = state.vendorId ? VENDORS[state.vendorId] : null;
  const row = vendor ? vendor.rows.find((r) => r.reqId === req.id) ?? null : null;
  const idx = REQUIREMENTS.findIndex((r) => r.id === req.id);

  return (
    <div className="fixed inset-0 z-[120] flex justify-end">
      <div className="absolute inset-0 bg-black/30 animate-overlay-in" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Evidence"
        className="relative w-full max-w-[min(1000px,92vw)] bg-[var(--color-canvas-soft)] border-l border-[var(--color-hairline)] shadow-elevated flex flex-col animate-drawer-in"
      >
        {/* header */}
        <div className="flex items-center gap-3 h-14 px-5 border-b border-[var(--color-hairline)] bg-[var(--color-surface)] shrink-0">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="t-caption font-semibold text-[var(--color-ink-faint)] tabular-nums">
                {req.id}
              </span>
              <h2 className="t-title truncate">{req.displayText}</h2>
            </div>
          </div>
          {row && <VerdictChip verdict={row.verdict} />}
          <div className="flex items-center gap-1 ml-1">
            <button
              onClick={() => onNav(-1)}
              className="p-1.5 rounded-[var(--radius-md)] text-[var(--color-ink-muted)] hover:bg-black/[0.04]"
              aria-label="Previous requirement"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <span className="t-caption text-[var(--color-ink-faint)] tabular-nums w-12 text-center">
              {idx + 1} / {REQUIREMENTS.length}
            </span>
            <button
              onClick={() => onNav(1)}
              className="p-1.5 rounded-[var(--radius-md)] text-[var(--color-ink-muted)] hover:bg-black/[0.04]"
              aria-label="Next requirement"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 ml-1 rounded-[var(--radius-md)] text-[var(--color-ink-muted)] hover:bg-black/[0.04]"
              aria-label="Close evidence"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* split panes */}
        <div className={cn("flex-1 overflow-auto p-5 grid gap-5", "lg:grid-cols-2")}>
          <ClauseFacsimile
            side="spec"
            label={`${SPEC_DOC.title} · ${req.parameter}`}
            citation={req.citation}
            verbatim={req.verbatim}
            fileLabel={SPEC_DOC.label}
            className="min-h-[320px]"
          />
          <ClauseFacsimile
            side="offer"
            label={
              vendor
                ? `${vendor.shortName} · ${row?.offered ?? "—"}`
                : "Compare a vendor to see the offer side"
            }
            citation={row?.citation ?? null}
            verbatim={row?.verbatim ?? null}
            fileLabel={vendor ? vendor.docLabel : "—"}
            emptyMessage={
              vendor
                ? "This offer does not address the requirement."
                : "Add and compare a vendor offer to view its side of the evidence."
            }
            className="min-h-[320px]"
          />
        </div>

        {row?.note && (
          <div className="px-5 py-3 border-t border-[var(--color-hairline)] bg-[var(--color-surface)]">
            <p className="t-caption text-[var(--color-ink-muted)]">
              <span className="font-semibold text-[var(--color-ink-secondary)]">Note: </span>
              {row.note}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
