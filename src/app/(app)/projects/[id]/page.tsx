"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useDemo } from "@/lib/demo-state";
import { PageHeader } from "@/components/app-shell/page-header";
import { PageContainer } from "@/components/app-shell/page-container";
import { Stepper, type StepId } from "@/components/app-shell/stepper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table2 } from "lucide-react";
import { SpecPanel } from "@/components/workspace/spec-panel";
import { OfferPanel } from "@/components/workspace/offer-panel";
import { SPEC_DOC } from "@/data/fixtures";

export default function WorkspacePage() {
  const { projectTitle, projectSubject, specStatus, offers, compared } = useDemo();
  const router = useRouter();

  const bothReady = offers.apex === "ready" && offers.shakti === "ready";
  const step: StepId = compared
    ? 5
    : bothReady
    ? 4
    : specStatus === "locked"
    ? 3
    : specStatus === "ready"
    ? 2
    : 1;

  const onStepClick = (id: StepId) => {
    if (id === 5 && compared) router.push("/reports/apex");
  };

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/home" },
          { label: projectTitle, href: "/projects/demo" },
          { label: "Workspace" },
        ]}
        actions={
          compared ? (
            <Button size="sm" variant="secondary" onClick={() => router.push("/projects/demo/matrix")}>
              <Table2 className="h-4 w-4" strokeWidth={1.75} />
              <span className="hidden sm:inline">Vendor matrix</span>
            </Button>
          ) : undefined
        }
      />

      <PageContainer size="wide">
        <div className="mb-5 flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="t-heading-2">{projectTitle}</h1>
              <Badge tone="subject" className="capitalize">
                {projectSubject}
              </Badge>
            </div>
            <p className="t-body-sm text-[var(--color-ink-muted)] mt-1">
              Verifying vendor offers against the {SPEC_DOC.title}.
            </p>
          </div>
        </div>

        <div className="mb-6 p-3 rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface)] overflow-x-auto">
          <Stepper current={step} onStepClick={onStepClick} />
        </div>

        <div className="grid gap-5 lg:grid-cols-5 items-start">
          <div className="lg:col-span-3">
            <SpecPanel />
          </div>
          <div className="lg:col-span-2">
            <OfferPanel />
          </div>
        </div>
      </PageContainer>
    </>
  );
}
