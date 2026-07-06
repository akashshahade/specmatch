"use client";

import { UploadCloud, Lock, Building2, FileCheck2 } from "lucide-react";
import { PageHeader } from "@/components/app-shell/page-header";
import { PageContainer } from "@/components/app-shell/page-container";
import { Card } from "@/components/ui/card";
import { VerdictChip } from "@/components/verdict-chip";
import { VERDICT_ORDER, type Verdict } from "@/data/fixtures";

const STEPS = [
  { icon: UploadCloud, title: "Upload the specification", body: "SpecMatch reads the tender and lists every technical requirement, each with a page and clause citation." },
  { icon: Lock, title: "Review & lock requirements", body: "Confirm the requirement set. Locking fixes the baseline so every vendor is judged the same way." },
  { icon: Building2, title: "Add vendor offers", body: "Upload one or more vendor offers. Each is read and its facts extracted with citations." },
  { icon: FileCheck2, title: "Read the report", body: "A line-by-line verdict with proof into both documents, a compliance snapshot, and exports." },
];

const VERDICT_HELP: Record<Verdict, string> = {
  complies: "The offer meets the requirement, backed by a cited line.",
  superior: "The offer exceeds the requirement (for example IE4 against an IE3 minimum).",
  deviates: "The offer falls short of the requirement.",
  not_stated: "The offer is silent on this requirement. Silence never counts as compliance.",
  assertion_only: "The offer claims compliance but provides no verifiable value to check.",
  needs_review: "Partially addressed or ambiguous — an engineer must confirm.",
  not_applicable: "The requirement does not apply to this offer.",
};

export default function HelpPage() {
  return (
    <>
      <PageHeader breadcrumbs={[{ label: "Home", href: "/home" }, { label: "Help" }]} />
      <PageContainer size="narrow">
        <div className="mb-6">
          <h1 className="t-heading-1">Help</h1>
          <p className="t-body-md text-[var(--color-ink-muted)] mt-1.5">
            How SpecMatch turns two documents into a compliance verdict — with proof.
          </p>
        </div>

        <h2 className="t-heading-3 mb-3">How it works</h2>
        <div className="grid gap-3 sm:grid-cols-2 mb-8">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <Card key={i} className="p-5">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="grid place-items-center h-8 w-8 rounded-[var(--radius-md)] bg-[var(--color-primary)]/[0.08] text-[var(--color-primary)]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="t-caption font-semibold text-[var(--color-ink-faint)] tabular-nums">
                    Step {i + 1}
                  </span>
                </div>
                <h3 className="t-body-md font-semibold">{s.title}</h3>
                <p className="t-body-sm text-[var(--color-ink-muted)] mt-1">{s.body}</p>
              </Card>
            );
          })}
        </div>

        <h2 className="t-heading-3 mb-1">Verdicts</h2>
        <p className="t-body-sm text-[var(--color-ink-muted)] mb-3">
          Every requirement resolves to exactly one of seven verdicts.
        </p>
        <Card className="divide-y divide-[var(--color-hairline)]">
          {VERDICT_ORDER.map((v) => (
            <div key={v} className="flex items-start gap-4 p-4">
              <div className="w-32 shrink-0">
                <VerdictChip verdict={v} />
              </div>
              <p className="t-body-sm text-[var(--color-ink-secondary)]">{VERDICT_HELP[v]}</p>
            </div>
          ))}
        </Card>
      </PageContainer>
    </>
  );
}
