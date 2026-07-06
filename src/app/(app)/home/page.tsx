"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileStack,
  Plus,
  MoreVertical,
  Trash2,
  FolderOpen,
  Clock,
  ListChecks,
  Building2,
  AlertTriangle,
  ArrowRight,
  UploadCloud,
  Lock,
  GitCompareArrows,
} from "lucide-react";
import { useDemo } from "@/lib/demo-state";
import { PageHeader } from "@/components/app-shell/page-header";
import { PageContainer } from "@/components/app-shell/page-container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/ui/dialog";
import { OutcomeChip } from "@/components/outcome-banner";
import {
  DropdownMenu,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
} from "@/components/ui/dropdown";
import { PROJECT, VENDORS } from "@/data/fixtures";

function useStageLabel() {
  const { specStatus, offers, compared } = useDemo();
  if (compared) return "Report ready";
  if (offers.apex === "ready" || offers.shakti === "ready") return "Ready to compare";
  if (specStatus === "locked") return "Add vendor offers";
  if (specStatus === "ready") return "Review requirements";
  if (specStatus === "processing") return "Reading specification";
  return "Upload specification";
}

const GETTING_STARTED = [
  { icon: UploadCloud, title: "Upload a specification", body: "SpecMatch extracts every requirement with a page and clause citation." },
  { icon: Lock, title: "Lock the requirements", body: "Fix the baseline so every vendor is judged the same way." },
  { icon: GitCompareArrows, title: "Compare vendor offers", body: "Get a line-by-line verdict with evidence into both documents." },
];

export default function HomePage() {
  const { projectCreated, projectTitle, projectSubject, profile, specStatus, offers, compared, deleteProject } =
    useDemo();
  const router = useRouter();
  const stage = useStageLabel();
  const [confirmDelete, setConfirmDelete] = React.useState(false);

  const firstName = profile.name.split(" ")[0];
  const reqCount = specStatus === "ready" || specStatus === "locked" ? 13 : 0;
  const vendorCount = (offers.apex === "ready" ? 1 : 0) + (offers.shakti === "ready" ? 1 : 0);
  const deviations = compared ? VENDORS.shakti.distribution.deviates ?? 0 : 0;

  const stats = [
    { label: "Comparisons", value: projectCreated ? 1 : 0, icon: FileStack },
    { label: "Requirements tracked", value: reqCount, icon: ListChecks },
    { label: "Vendors checked", value: vendorCount, icon: Building2 },
    { label: "Open deviations", value: deviations, icon: AlertTriangle },
  ];

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home" }]}
        actions={
          <Button size="sm" onClick={() => router.push("/projects/new")}>
            <Plus className="h-4 w-4" strokeWidth={2} />
            New comparison
          </Button>
        }
      />

      <PageContainer>
        {/* greeting */}
        <div className="mb-6">
          <h1 className="t-heading-1">Welcome back, {firstName} <span aria-hidden>👋</span></h1>
          <p className="t-body-md text-[var(--color-ink-muted)] mt-1.5">
            Verify vendor offers against your tender specifications — with proof on every line.
          </p>
        </div>

        {/* stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4"
              >
                <div className="flex items-center gap-2 text-[var(--color-ink-muted)]">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                  <span className="t-caption">{s.label}</span>
                </div>
                <p className="t-heading-2 mt-2 tabular-nums">{s.value}</p>
              </div>
            );
          })}
        </div>

        {/* comparisons */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="t-heading-3">Your comparisons</h2>
          {projectCreated && (
            <Link href={`/projects/${PROJECT.id}`} className="t-caption font-medium text-[var(--color-primary)] hover:underline">
              Open workspace
            </Link>
          )}
        </div>

        {!projectCreated ? (
          <div className="bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[var(--radius-xl)] shadow-soft p-12 text-center">
            <div className="mx-auto grid place-items-center h-14 w-14 rounded-full bg-[var(--color-canvas-soft)] border border-[var(--color-hairline)] mb-5">
              <FileStack className="h-7 w-7 text-[var(--color-ink-faint)]" strokeWidth={1.5} />
            </div>
            <h3 className="t-title">No comparisons yet</h3>
            <p className="t-body-sm text-[var(--color-ink-muted)] mt-1.5 max-w-sm mx-auto">
              Start by creating a comparison project — a specification and the vendor offers you want
              to check against it.
            </p>
            <div className="mt-6 flex justify-center">
              <Button size="lg" onClick={() => router.push("/projects/new")}>
                <Plus className="h-5 w-5" strokeWidth={2} />
                New comparison
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="group relative bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[var(--radius-lg)] p-5 shadow-soft hover:border-[var(--color-primary)]/30 transition-colors">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="grid place-items-center h-9 w-9 rounded-[var(--radius-md)] bg-[var(--color-primary)]/[0.08] text-[var(--color-primary)] shrink-0">
                    <FileStack className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <Badge tone="subject" className="capitalize">{projectSubject}</Badge>
                </div>
                <DropdownMenu>
                  <DropdownTrigger>
                    <button
                      className="p-1.5 rounded-full text-[var(--color-ink-muted)] hover:bg-black/[0.05]"
                      aria-label="Project options"
                    >
                      <MoreVertical className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </DropdownTrigger>
                  <DropdownContent>
                    <Link href={`/projects/${PROJECT.id}`}>
                      <DropdownItem icon={FolderOpen}>Open</DropdownItem>
                    </Link>
                    <DropdownItem icon={Trash2} destructive onSelect={() => setConfirmDelete(true)}>
                      Delete
                    </DropdownItem>
                  </DropdownContent>
                </DropdownMenu>
              </div>

              <Link href={`/projects/${PROJECT.id}`} className="block mt-4">
                <h3 className="t-title leading-snug group-hover:text-[var(--color-primary)] transition-colors">
                  {projectTitle}
                </h3>
                <div className="mt-3 flex items-center gap-2 flex-wrap">
                  {compared ? (
                    <>
                      <OutcomeChip outcome={VENDORS.apex.outcome} />
                      <OutcomeChip outcome={VENDORS.shakti.outcome} />
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 t-caption text-[var(--color-ink-muted)]">
                      <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                      {stage}
                    </span>
                  )}
                </div>
              </Link>
            </div>
          </div>
        )}

        {/* getting started */}
        <div className="mt-10">
          <h2 className="t-heading-3 mb-3">Getting started</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {GETTING_STARTED.map((g, i) => {
              const Icon = g.icon;
              return (
                <div key={i} className="rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="grid place-items-center h-8 w-8 rounded-full bg-[var(--color-primary)]/[0.09] text-[var(--color-primary)]">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                    </span>
                    <span className="t-caption font-semibold text-[var(--color-ink-faint)]">Step {i + 1}</span>
                  </div>
                  <h3 className="t-body-md font-semibold mt-3">{g.title}</h3>
                  <p className="t-body-sm text-[var(--color-ink-muted)] mt-1">{g.body}</p>
                </div>
              );
            })}
          </div>
          {!projectCreated && (
            <div className="mt-4">
              <Button variant="secondary" onClick={() => router.push("/projects/new")}>
                Start your first comparison
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Button>
            </div>
          )}
        </div>
      </PageContainer>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={() => {
          deleteProject();
          setConfirmDelete(false);
        }}
        title="Delete this comparison?"
        description="This clears the project and all its uploads from the demo. You can create a new one at any time."
        confirmLabel="Delete"
        destructive
      />
    </>
  );
}
