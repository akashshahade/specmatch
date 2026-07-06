import { cn } from "@/lib/utils";
import { FileText, ExternalLink, FileX2 } from "lucide-react";
import type { Citation } from "@/data/fixtures";

/**
 * Document-facsimile pane: a page-excerpt showing the cited clause with the
 * verbatim line highlighted. Reliable in a live demo and works even when the
 * source PDF isn't bundled (the real BARC tender). Offers an "open source PDF"
 * link when the underlying file is available.
 */
export function ClauseFacsimile({
  side,
  label,
  citation,
  verbatim,
  fileLabel,
  emptyMessage,
  className,
}: {
  side: "spec" | "offer";
  label: string;
  citation: Citation | null;
  verbatim: string | null;
  fileLabel: string;
  emptyMessage?: string;
  className?: string;
}) {
  const tint = side === "spec" ? "var(--color-primary)" : "var(--verdict-superior)";

  if (!citation || !verbatim) {
    return (
      <div className={cn("flex flex-col", className)}>
        <PaneHeader side={side} label={label} clause="—" page="—" fileLabel={fileLabel} tint={tint} noLink />
        <div className="flex-1 grid place-items-center rounded-[var(--radius-lg)] border border-dashed border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] p-8 text-center">
          <div>
            <FileX2 className="h-8 w-8 mx-auto text-[var(--color-ink-faint)]" strokeWidth={1.5} />
            <p className="t-body-sm text-[var(--color-ink-muted)] mt-3 max-w-xs">
              {emptyMessage ?? "This offer does not address the requirement."}
            </p>
          </div>
        </div>
        <p className="t-caption text-[var(--color-ink-faint)] mt-2">Sample document (demo)</p>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col min-w-0", className)}>
      <PaneHeader
        side={side}
        label={label}
        clause={citation.clause}
        page={String(citation.page)}
        fileLabel={fileLabel}
        tint={tint}
        pdf={citation.pdf}
      />

      {/* page excerpt */}
      <div className="flex-1 overflow-auto rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface)] shadow-soft">
        <div className="p-6 md:p-8">
          {/* faux page header */}
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-[var(--color-hairline)]">
            <span className="t-eyebrow text-[var(--color-ink-faint)]">{fileLabel}</span>
            <span className="t-caption text-[var(--color-ink-faint)] tabular-nums">Page {citation.page}</span>
          </div>

          <FauxLines n={2} />

          <div className="my-3">
            <div className="t-caption font-semibold text-[var(--color-ink-secondary)] mb-1.5">
              Clause {citation.clause}
            </div>
            <p
              className="t-body-md leading-relaxed rounded-[var(--radius-sm)] px-1.5 py-0.5 box-decoration-clone"
              style={{
                background: `color-mix(in srgb, ${tint} 16%, transparent)`,
              }}
            >
              {verbatim}
            </p>
          </div>

          <FauxLines n={3} />
        </div>
      </div>
      <p className="t-caption text-[var(--color-ink-faint)] mt-2">Sample document (demo)</p>
    </div>
  );
}

function PaneHeader({
  side,
  label,
  clause,
  page,
  fileLabel,
  tint,
  pdf,
  noLink,
}: {
  side: "spec" | "offer";
  label: string;
  clause: string;
  page: string;
  fileLabel: string;
  tint: string;
  pdf?: string;
  noLink?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2 mb-3">
      <div className="flex items-center gap-2 min-w-0">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 t-eyebrow"
          style={{ color: tint, background: `color-mix(in srgb, ${tint} 12%, transparent)` }}
        >
          <FileText className="h-3.5 w-3.5" strokeWidth={2} />
          {side === "spec" ? "Requirement" : "Offer"}
        </span>
        <span className="t-caption text-[var(--color-ink-muted)] truncate">{label}</span>
      </div>
      {!noLink && pdf && (
        <a
          href={pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 t-caption font-medium text-[var(--color-primary)] hover:underline shrink-0"
          title={`Open ${fileLabel}`}
        >
          Open PDF
          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
        </a>
      )}
    </div>
  );
}

function FauxLines({ n }: { n: number }) {
  const widths = ["100%", "94%", "88%", "97%", "82%"];
  return (
    <div className="space-y-2 py-1" aria-hidden>
      {Array.from({ length: n }).map((_, i) => (
        <div
          key={i}
          className="h-2.5 rounded-full bg-[var(--color-canvas-soft)]"
          style={{ width: widths[i % widths.length] }}
        />
      ))}
    </div>
  );
}
