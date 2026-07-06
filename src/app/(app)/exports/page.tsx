"use client";

import { FileText, Sheet, Braces, Download } from "lucide-react";
import { PageHeader } from "@/components/app-shell/page-header";
import { PageContainer } from "@/components/app-shell/page-container";
import { useToast } from "@/components/ui/toast";
import { VENDOR_ORDER, VENDORS } from "@/data/fixtures";

type Kind = "PDF" | "XLSX" | "JSON";
const KIND_META: Record<Kind, { icon: typeof FileText; color: string }> = {
  PDF: { icon: FileText, color: "var(--verdict-deviates)" },
  XLSX: { icon: Sheet, color: "var(--verdict-complies)" },
  JSON: { icon: Braces, color: "var(--color-primary)" },
};

export default function ExportsPage() {
  const { toast } = useToast();

  const rows = VENDOR_ORDER.flatMap((id) => {
    const v = VENDORS[id];
    return [
      { vendor: v.shortName, kind: "PDF" as Kind, href: v.exports.pdf, date: "Today" },
      { vendor: v.shortName, kind: "XLSX" as Kind, href: v.exports.xlsx, date: "Today" },
      { vendor: v.shortName, kind: "JSON" as Kind, href: v.exports.json, date: "Today" },
    ];
  });

  return (
    <>
      <PageHeader breadcrumbs={[{ label: "Home", href: "/home" }, { label: "Exports" }]} />
      <PageContainer>
        <div className="mb-6">
          <h1 className="t-heading-1">Exports</h1>
          <p className="t-body-md text-[var(--color-ink-muted)] mt-1.5">
            Reports generated across your comparisons.
          </p>
        </div>

        <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface)]">
          <table className="w-full border-collapse min-w-[560px]">
            <thead>
              <tr className="bg-[var(--color-canvas-soft)] text-left">
                <th className="t-eyebrow text-[var(--color-ink-faint)] px-4 py-2.5">Report</th>
                <th className="t-eyebrow text-[var(--color-ink-faint)] px-4 py-2.5">Format</th>
                <th className="t-eyebrow text-[var(--color-ink-faint)] px-4 py-2.5">Created</th>
                <th className="t-eyebrow text-[var(--color-ink-faint)] px-4 py-2.5 text-right pr-4">Download</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const Icon = KIND_META[r.kind].icon;
                return (
                  <tr key={i} className="border-t border-[var(--color-hairline)]">
                    <td className="px-4 py-3 t-body-sm font-medium text-[var(--color-ink)]">
                      {r.vendor} — compliance report
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="inline-flex items-center gap-1.5 t-caption font-medium"
                        style={{ color: KIND_META[r.kind].color }}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                        {r.kind}
                      </span>
                    </td>
                    <td className="px-4 py-3 t-body-sm text-[var(--color-ink-secondary)]">{r.date}</td>
                    <td className="px-4 py-3 text-right pr-4">
                      <a
                        href={r.href}
                        download
                        onClick={() => toast({ tone: "success", title: `${r.kind} downloaded`, description: `${r.vendor} report` })}
                        className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] px-2.5 py-1 t-caption font-medium text-[var(--color-ink-secondary)] hover:border-[var(--color-primary)]/40 hover:text-[var(--color-primary)] transition-colors"
                      >
                        <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                        Download
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </PageContainer>
    </>
  );
}
