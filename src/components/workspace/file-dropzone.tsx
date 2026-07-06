"use client";

import * as React from "react";
import { UploadCloud, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

/** Cosmetic dropzone — any drop/browse triggers scripted playback (no real parse). */
export function FileDropzone({
  onFiles,
  disabled,
  hint = "PDF · up to 25 MB",
  label = "Drop a PDF here, or browse",
  compact,
}: {
  onFiles: () => void;
  disabled?: boolean;
  hint?: string;
  label?: string;
  compact?: boolean;
}) {
  const [drag, setDrag] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <div
      onDragOver={(e) => {
        if (disabled) return;
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDrag(false);
        if (!disabled) onFiles();
      }}
      onClick={() => !disabled && inputRef.current?.click()}
      role="button"
      tabIndex={disabled ? -1 : 0}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "Enter" || e.key === " ")) inputRef.current?.click();
      }}
      className={cn(
        "flex flex-col items-center justify-center text-center rounded-[var(--radius-lg)] border border-dashed transition-colors",
        compact ? "p-5" : "p-8",
        disabled
          ? "border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] cursor-not-allowed opacity-70"
          : drag
          ? "border-[var(--color-primary)] bg-[var(--color-primary)]/[0.04] cursor-pointer"
          : "border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-primary)]/[0.02] cursor-pointer"
      )}
    >
      <span
        className={cn(
          "grid place-items-center rounded-full border border-[var(--color-hairline)] bg-[var(--color-surface)] mb-3",
          compact ? "h-10 w-10" : "h-12 w-12"
        )}
      >
        {drag ? (
          <FileText className="h-5 w-5 text-[var(--color-primary)]" strokeWidth={1.75} />
        ) : (
          <UploadCloud className="h-5 w-5 text-[var(--color-ink-muted)]" strokeWidth={1.75} />
        )}
      </span>
      <p className="t-body-sm font-medium text-[var(--color-ink-secondary)]">{label}</p>
      <p className="t-caption text-[var(--color-ink-faint)] mt-0.5">{hint}</p>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        className="hidden"
        onChange={() => onFiles()}
        disabled={disabled}
      />
    </div>
  );
}
