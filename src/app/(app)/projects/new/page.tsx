"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { FileStack, ArrowRight } from "lucide-react";
import { useDemo } from "@/lib/demo-state";
import { PageHeader } from "@/components/app-shell/page-header";
import { PageContainer } from "@/components/app-shell/page-container";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { SelectMenu } from "@/components/ui/select-menu";
import { Card } from "@/components/ui/card";
import { PROJECT } from "@/data/fixtures";

export default function NewProjectPage() {
  const { createProject } = useDemo();
  const router = useRouter();
  const [title, setTitle] = React.useState(PROJECT.title);
  const [subject, setSubject] = React.useState(PROJECT.subject);
  const [loading, setLoading] = React.useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      createProject(title, subject);
      router.push(`/projects/${PROJECT.id}`);
    }, 500);
  };

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/home" }, { label: "New comparison" }]}
      />
      <PageContainer size="narrow">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid place-items-center h-11 w-11 rounded-[var(--radius-lg)] bg-[var(--color-primary)]/[0.08] text-[var(--color-primary)]">
            <FileStack className="h-6 w-6" strokeWidth={1.75} />
          </span>
          <div>
            <h1 className="t-heading-2">New comparison</h1>
            <p className="t-body-sm text-[var(--color-ink-muted)] mt-0.5">
              Name the project and pick the item you&apos;re verifying.
            </p>
          </div>
        </div>

        <Card elevated>
          <form onSubmit={onSubmit} className="p-6">
            <div className="mb-5">
              <Label htmlFor="title">Project title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. BARC Triplex Pump — Motor Package"
              />
            </div>
            <div className="mb-6">
              <Label htmlFor="subject">Subject item</Label>
              <SelectMenu
                id="subject"
                value={subject}
                onChange={setSubject}
                options={[
                  { value: "motor", label: "Motor" },
                  { value: "pump", label: "Pump" },
                  { value: "valve", label: "Valve" },
                  { value: "dampener", label: "Dampener" },
                ]}
              />
              <p className="t-caption text-[var(--color-ink-faint)] mt-1.5">
                The subject scopes which extracted requirements apply.
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => router.push("/home")}>
                Cancel
              </Button>
              <Button type="submit" loading={loading} disabled={!title.trim()}>
                Create
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Button>
            </div>
          </form>
        </Card>
      </PageContainer>
    </>
  );
}
