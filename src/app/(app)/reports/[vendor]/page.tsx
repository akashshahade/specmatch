import Link from "next/link";
import { notFound } from "next/navigation";
import { Table2, ArrowLeftRight, FileText, Building2, CalendarDays, FileCheck2 } from "lucide-react";
import { PageHeader } from "@/components/app-shell/page-header";
import { PageContainer } from "@/components/app-shell/page-container";
import { Card } from "@/components/ui/card";
import { OutcomeBanner } from "@/components/outcome-banner";
import { VerdictDistribution } from "@/components/report/verdict-distribution";
import { ComplianceSnapshot } from "@/components/report/compliance-snapshot";
import { VerdictTable } from "@/components/report/verdict-table";
import { ExportTiles } from "@/components/report/export-tiles";
import { ExportMenu } from "@/components/report/export-menu";
import { SignOff } from "@/components/report/sign-off";
import {
  VENDORS,
  VENDOR_ORDER,
  SPEC_DOC,
  type VendorId,
} from "@/data/fixtures";

const REPORT_DATE = "6 July 2026";

export function generateStaticParams() {
  return VENDOR_ORDER.map((vendor) => ({ vendor }));
}

export default async function ReportPage({
  params,
}: {
  params: Promise<{ vendor: string }>;
}) {
  const { vendor: vendorParam } = await params;
  if (!(vendorParam in VENDORS)) notFound();
  const vendor = VENDORS[vendorParam as VendorId];
  const other = VENDOR_ORDER.find((v) => v !== vendor.id)!;

  const meta = [
    { icon: FileText, label: "Specification", value: SPEC_DOC.label },
    { icon: Building2, label: "Vendor offer", value: `${vendor.docLabel} · ${vendor.revision}` },
    { icon: FileCheck2, label: "Subject", value: "Motor" },
    { icon: CalendarDays, label: "Date", value: REPORT_DATE },
  ];

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/home" },
          { label: "BARC Triplex Pump — Motor Package", href: "/projects/demo" },
          { label: `${vendor.shortName} report` },
        ]}
        actions={
          <>
            <Link
              href={`/reports/${other}`}
              className="hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-[var(--color-hairline)] bg-[var(--color-surface)] t-caption font-medium hover:bg-[var(--color-canvas-soft)]"
            >
              <ArrowLeftRight className="h-4 w-4" strokeWidth={1.75} />
              {VENDORS[other].shortName}
            </Link>
            <Link
              href="/projects/demo/matrix"
              className="hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-[var(--color-hairline)] bg-[var(--color-surface)] t-caption font-medium hover:bg-[var(--color-canvas-soft)]"
            >
              <Table2 className="h-4 w-4" strokeWidth={1.75} />
              Matrix
            </Link>
            <SignOff vendorName={vendor.shortName} />
            <ExportMenu vendor={vendor} />
          </>
        }
      />

      <PageContainer>
        {/* title + metadata at top */}
        <div className="mb-5">
          <h1 className="t-heading-1">
            {vendor.shortName} offer vs {SPEC_DOC.title}
          </h1>
          <p className="t-body-md text-[var(--color-ink-muted)] mt-1.5">
            Line-by-line compliance report — every verdict backed by a citation.
          </p>
        </div>

        <Card className="p-0 mb-5 overflow-hidden">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-hairline)]">
            {meta.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.label} className="p-4">
                  <div className="flex items-center gap-1.5 t-eyebrow text-[var(--color-ink-faint)]">
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {m.label}
                  </div>
                  <p className="t-body-sm font-medium text-[var(--color-ink)] mt-1.5 break-words">{m.value}</p>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="space-y-5">
          <OutcomeBanner outcome={vendor.outcome} vendorName={vendor.shortName} animate />

          {/* export tiles near the top */}
          <ExportTiles vendor={vendor} />

          <Card elevated className="p-5">
            <VerdictDistribution vendor={vendor} />
          </Card>

          <Card elevated className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="t-heading-3">Compliance snapshot</h2>
            </div>
            <ComplianceSnapshot vendor={vendor} />
          </Card>

          <section>
            <h2 className="t-heading-3 mb-3">Line-by-line verdict</h2>
            <VerdictTable vendor={vendor} />
          </section>
        </div>
      </PageContainer>
    </>
  );
}
