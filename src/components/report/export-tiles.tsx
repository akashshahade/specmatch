"use client";

import { FileText, Sheet, Braces, Mail, Download } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import type { Vendor } from "@/data/fixtures";

export function ExportTiles({ vendor }: { vendor: Vendor }) {
  const { toast } = useToast();

  const tiles = [
    { kind: "PDF", desc: "Signed-off report", icon: FileText, href: vendor.exports.pdf, color: "var(--verdict-deviates)" },
    { kind: "Excel", desc: "Spreadsheet (XLSX)", icon: Sheet, href: vendor.exports.xlsx, color: "var(--verdict-complies)" },
    { kind: "JSON", desc: "Structured data", icon: Braces, href: vendor.exports.json, color: "var(--color-primary)" },
  ] as const;

  const onDownload = (kind: string) => {
    toast({ tone: "success", title: `${kind} export downloaded`, description: `${vendor.shortName} report` });
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {tiles.map((t) => {
        const Icon = t.icon;
        return (
          <a
            key={t.kind}
            href={t.href}
            download
            onClick={() => onDownload(t.kind)}
            className="group flex items-center gap-3 rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4 hover:border-[var(--color-primary)]/30 hover:shadow-soft transition-all"
          >
            <span
              className="grid place-items-center h-10 w-10 rounded-[var(--radius-md)] shrink-0"
              style={{ background: `color-mix(in srgb, ${t.color} 12%, transparent)`, color: t.color }}
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="t-body-sm font-medium text-[var(--color-ink)]">{t.kind}</p>
              <p className="t-caption text-[var(--color-ink-faint)] truncate">{t.desc}</p>
            </div>
            <Download className="h-4 w-4 text-[var(--color-ink-faint)] group-hover:text-[var(--color-primary)] transition-colors" strokeWidth={1.75} />
          </a>
        );
      })}

      {/* Email — not configured */}
      <div className="flex items-center gap-3 rounded-[var(--radius-lg)] border border-dashed border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] p-4 opacity-70 cursor-not-allowed">
        <span className="grid place-items-center h-10 w-10 rounded-[var(--radius-md)] bg-[var(--color-surface)] text-[var(--color-ink-faint)] shrink-0">
          <Mail className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <div className="min-w-0">
          <p className="t-body-sm font-medium text-[var(--color-ink-muted)]">Email</p>
          <p className="t-caption text-[var(--color-ink-faint)]">Not configured</p>
        </div>
      </div>
    </div>
  );
}
