"use client";

import * as React from "react";
import { FileText, Lock, LockOpen, RotateCcw, Sparkles } from "lucide-react";
import { useDemo } from "@/lib/demo-state";
import { useProgress } from "@/lib/use-progress";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar, Spinner } from "@/components/ui/loaders";
import { FileDropzone } from "./file-dropzone";
import { RequirementList } from "./requirement-list";
import { REQUIREMENTS, SPEC_DOC } from "@/data/fixtures";

const TOTAL = REQUIREMENTS.length;
const EXTRACT_MS = 2500;

export function SpecPanel() {
  const { specStatus, setSpecStatus, lockSpec } = useDemo();
  const { toast } = useToast();
  const [locking, setLocking] = React.useState(false);

  const progress = useProgress(specStatus === "processing", EXTRACT_MS, () => {
    setSpecStatus("ready");
    toast({
      tone: "success",
      title: `Requirements ready — ${TOTAL} found`,
      description: "Review the requirements, then lock them to start comparing.",
    });
  });

  const start = () => setSpecStatus("processing");

  const doLock = () => {
    setLocking(true);
    setTimeout(() => {
      lockSpec();
      setLocking(false);
      toast({ tone: "success", title: "Requirements locked", description: "Add vendor offers to compare." });
    }, 500);
  };

  const rescan = () => {
    toast({ tone: "info", title: "Rescanning the specification…" });
    setSpecStatus("processing");
  };

  const unlock = () => {
    setSpecStatus("ready");
    toast({ tone: "info", title: "Requirements unlocked", description: "You can revisit and re-lock them." });
  };

  // staged text
  const found = Math.min(TOTAL, Math.floor((progress / 100) * TOTAL) + (progress > 3 ? 1 : 0));
  const stageText =
    progress < 22
      ? "Reading document…"
      : `Extracting requirements — ${found} of ${TOTAL} sections`;

  return (
    <section className="bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[var(--radius-lg)] shadow-soft flex flex-col">
      <header className="flex items-center justify-between gap-3 p-4 border-b border-[var(--color-hairline)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="grid place-items-center h-9 w-9 rounded-[var(--radius-md)] bg-[var(--color-primary)]/[0.08] text-[var(--color-primary)] shrink-0">
            <FileText className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <h2 className="t-title leading-tight">Specification</h2>
            <p className="t-caption text-[var(--color-ink-muted)] truncate">
              {specStatus === "idle" ? "Upload the tender requirements" : SPEC_DOC.label}
            </p>
          </div>
        </div>

        {/* top actions — Lock is here so it's visible immediately */}
        {specStatus === "ready" && (
          <div className="flex items-center gap-2 shrink-0">
            <Button variant="ghost" size="sm" onClick={rescan}>
              <RotateCcw className="h-4 w-4" strokeWidth={1.75} />
              <span className="hidden md:inline">Rescan</span>
            </Button>
            <Button size="sm" loading={locking} onClick={doLock}>
              <Lock className="h-4 w-4" strokeWidth={2} />
              Lock requirements
            </Button>
          </div>
        )}
        {specStatus === "locked" && (
          <div className="flex items-center gap-2 shrink-0">
            <Badge tone="primary">
              <Lock className="h-3.5 w-3.5" strokeWidth={2} />
              Locked
            </Badge>
            <Button variant="ghost" size="sm" onClick={unlock}>
              <LockOpen className="h-4 w-4" strokeWidth={1.75} />
              <span className="hidden md:inline">Unlock</span>
            </Button>
          </div>
        )}
      </header>

      <div className="p-5 flex-1">
        {specStatus === "idle" && (
          <div className="space-y-3">
            <FileDropzone onFiles={start} label="Drop the specification PDF, or browse" />
            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-[var(--color-hairline)]" />
              <span className="t-caption text-[var(--color-ink-faint)]">or</span>
              <span className="h-px flex-1 bg-[var(--color-hairline)]" />
            </div>
            <Button variant="secondary" className="w-full" onClick={start}>
              <Sparkles className="h-4 w-4" strokeWidth={1.75} />
              Use sample tender
            </Button>
          </div>
        )}

        {specStatus === "processing" && (
          <div className="py-12 flex flex-col items-center gap-5">
            <Spinner size={38} />
            <p className="t-body-sm text-[var(--color-ink-muted)] tabular-nums text-center">{stageText}</p>
            <div className="w-full max-w-xs">
              <ProgressBar value={progress} />
            </div>
          </div>
        )}

        {(specStatus === "ready" || specStatus === "locked") && (
          <div>
            <div className="flex items-center justify-between mb-1">
              <p className="t-eyebrow text-[var(--color-ink-faint)]">
                {TOTAL} requirements · each cited
              </p>
              {specStatus === "ready" && (
                <p className="t-caption text-[var(--color-primary)] font-medium">
                  Lock to start comparing →
                </p>
              )}
            </div>
            <RequirementList locked={specStatus === "locked"} />
          </div>
        )}
      </div>
    </section>
  );
}
