"use client";

import Link from "next/link";
import { Building2, FileText, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/app-shell/page-header";
import { PageContainer } from "@/components/app-shell/page-container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { OutcomeChip } from "@/components/outcome-banner";
import { VENDOR_ORDER, VENDORS } from "@/data/fixtures";

export default function VendorsPage() {
  return (
    <>
      <PageHeader breadcrumbs={[{ label: "Home", href: "/home" }, { label: "Vendors" }]} />
      <PageContainer>
        <div className="mb-6">
          <h1 className="t-heading-1">Vendors</h1>
          <p className="t-body-md text-[var(--color-ink-muted)] mt-1.5">
            Vendor offers seen across your comparisons.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {VENDOR_ORDER.map((id) => {
            const v = VENDORS[id];
            return (
              <Card key={id} elevated className="p-5">
                <div className="flex items-start gap-3">
                  <Avatar seed={v.name} name={v.name} size={44} variant="glass" />
                  <div className="min-w-0 flex-1">
                    <h3 className="t-title leading-tight">{v.shortName}</h3>
                    <p className="t-caption text-[var(--color-ink-muted)] truncate">{v.name}</p>
                    <div className="mt-2">
                      <OutcomeChip outcome={v.outcome} />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 t-caption text-[var(--color-ink-muted)]">
                  <FileText className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  <span className="truncate">{v.docLabel}</span>
                  <Badge tone="neutral" className="ml-auto shrink-0">{v.revision}</Badge>
                </div>

                <Link
                  href={`/reports/${id}`}
                  className="mt-4 inline-flex items-center gap-1.5 t-body-sm font-medium text-[var(--color-primary)] hover:underline"
                >
                  View report
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Link>
              </Card>
            );
          })}
        </div>

        <p className="mt-6 t-caption text-[var(--color-ink-faint)] inline-flex items-center gap-1.5">
          <Building2 className="h-3.5 w-3.5" strokeWidth={1.75} />
          A full vendor directory is available in the full product.
        </p>
      </PageContainer>
    </>
  );
}
