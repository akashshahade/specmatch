"use client";

import * as React from "react";
import { PenLine, CheckCircle2 } from "lucide-react";
import { useDemo } from "@/lib/demo-state";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Dialog, DialogHeader, DialogBody, DialogFooter } from "@/components/ui/dialog";
import { Input, Label } from "@/components/ui/input";

const DATE = "6 July 2026";

/** Compact end-of-journey sign-off — lives in the report header (top-right). */
export function SignOff({ vendorName }: { vendorName: string }) {
  const { profile } = useDemo();
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState(profile.name);
  const [signing, setSigning] = React.useState(false);
  const [signed, setSigned] = React.useState<{ name: string; date: string } | null>(null);

  const complete = () => {
    setSigning(true);
    setTimeout(() => {
      setSigned({ name: name.trim() || profile.name, date: DATE });
      setSigning(false);
      setOpen(false);
      toast({
        tone: "success",
        title: "Comparison signed off",
        description: `${vendorName} report reviewed and completed.`,
      });
    }, 600);
  };

  if (signed) {
    return (
      <span
        className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full t-caption font-semibold whitespace-nowrap"
        style={{
          color: "var(--verdict-complies)",
          background: "var(--verdict-complies-soft)",
          border: "1px solid color-mix(in srgb, var(--verdict-complies) 25%, transparent)",
        }}
        title={`Reviewed by ${signed.name} · ${signed.date}`}
      >
        <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
        Completed · {signed.name.split(" ")[0]}
      </span>
    );
  }

  return (
    <>
      <Button size="sm" className="h-9 px-4" onClick={() => setOpen(true)}>
        <PenLine className="h-4 w-4" strokeWidth={2} />
        <span className="hidden sm:inline">Sign off &amp; complete</span>
        <span className="sm:hidden">Sign off</span>
      </Button>

      <Dialog open={open} onClose={() => setOpen(false)} className="max-w-md">
        <DialogHeader
          title="Sign off comparison"
          description="Your name is recorded as the reviewer. SpecMatch surfaces evidence; the engineer signs the bid."
          onClose={() => setOpen(false)}
        />
        <DialogBody>
          <Label htmlFor="reviewer">Reviewed by</Label>
          <Input id="reviewer" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={complete} loading={signing} disabled={!name.trim()}>
            <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
            Complete comparison
          </Button>
        </DialogFooter>
      </Dialog>
    </>
  );
}
