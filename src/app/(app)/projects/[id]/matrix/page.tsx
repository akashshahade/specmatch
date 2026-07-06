"use client";

import Link from "next/link";
import { useDemo } from "@/lib/demo-state";
import { PageHeader } from "@/components/app-shell/page-header";
import { PageContainer } from "@/components/app-shell/page-container";
import { MatrixTable } from "@/components/report/matrix-table";
import { NOT_STATED_FOOTNOTE, VENDOR_ORDER, VENDORS } from "@/data/fixtures";
import { FileText } from "lucide-react";

export default function MatrixPage() {
  const { projectTitle } = useDemo();

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/home" },
          { label: projectTitle, href: "/projects/demo" },
          { label: "Vendor matrix" },
        ]}
      />
      <PageContainer size="wide">
        <div className="mb-6">
          <h1 className="t-heading-1">Vendor matrix</h1>
          <p className="t-body-md text-[var(--color-ink-muted)] mt-1.5">
            Every requirement across each vendor, side by side. Click any cell to see the evidence.
          </p>
        </div>

        <MatrixTable />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="t-caption text-[var(--color-ink-faint)]">{NOT_STATED_FOOTNOTE}</p>
          <div className="flex items-center gap-2">
            {VENDOR_ORDER.map((id) => (
              <Link
                key={id}
                href={`/reports/${id}`}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface)] t-caption font-medium hover:bg-[var(--color-canvas-soft)]"
              >
                <FileText className="h-4 w-4" strokeWidth={1.75} />
                {VENDORS[id].shortName} report
              </Link>
            ))}
          </div>
        </div>
      </PageContainer>
    </>
  );
}
