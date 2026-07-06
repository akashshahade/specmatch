"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  Sparkles,
  CheckCircle2,
  Lock,
  GitCompareArrows,
  ArrowRight,
  Table2,
} from "lucide-react";
import { useDemo, type VendorId } from "@/lib/demo-state";
import { useProgress } from "@/lib/use-progress";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Spinner, ProgressBar } from "@/components/ui/loaders";
import { OutcomeChip } from "@/components/outcome-banner";
import { FileDropzone } from "./file-dropzone";
import { VENDORS, VENDOR_ORDER } from "@/data/fixtures";
import { cn } from "@/lib/utils";

const OFFER_MS = 1800;
const COMPARE_MS = 1200;

export function OfferPanel() {
  const { specStatus, offers, setOfferStatus, compared, setCompared } = useDemo();
  const { toast } = useToast();
  const router = useRouter();
  const chainRef = React.useRef(false);
  const [comparing, setComparing] = React.useState(false);

  const locked = specStatus === "locked";
  const anyAdded = offers.apex !== "idle" || offers.shakti !== "idle";
  const bothReady = offers.apex === "ready" && offers.shakti === "ready";

  // sequential chain: once Apex is ready, kick Shakti (when "use sample offers" used)
  React.useEffect(() => {
    if (chainRef.current && offers.apex === "ready" && offers.shakti === "idle") {
      chainRef.current = false;
      setOfferStatus("shakti", "processing");
    }
  }, [offers.apex, offers.shakti, setOfferStatus]);

  const useSampleOffers = () => {
    chainRef.current = true;
    setOfferStatus("apex", "processing");
  };

  const runCompare = () => {
    setComparing(true);
    setTimeout(() => {
      setCompared(true);
      setComparing(false);
      const dev = VENDORS.shakti.distribution.deviates ?? 0;
      toast({
        tone: "warning",
        title: `Comparison ready — ${dev} deviations found`,
        description: "Apex is acceptable for bid; Shakti has open deviations.",
        href: "/reports/shakti",
        actionLabel: "View Shakti report",
      });
    }, COMPARE_MS);
  };

  return (
    <section className="bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[var(--radius-lg)] shadow-soft flex flex-col">
      <header className="flex items-center gap-2.5 p-5 border-b border-[var(--color-hairline)]">
        <span className="grid place-items-center h-9 w-9 rounded-[var(--radius-md)] bg-[var(--verdict-superior-soft)] text-[var(--verdict-superior)] shrink-0">
          <Building2 className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <div>
          <h2 className="t-title leading-tight">Vendor offers</h2>
          <p className="t-caption text-[var(--color-ink-muted)]">
            {locked ? "Add the offers to compare" : "Available after locking requirements"}
          </p>
        </div>
      </header>

      <div className="p-5 flex-1 space-y-3">
        {!locked && (
          <div className="grid place-items-center rounded-[var(--radius-lg)] border border-dashed border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] p-8 text-center">
            <div>
              <span className="grid place-items-center h-11 w-11 mx-auto rounded-full bg-[var(--color-surface)] border border-[var(--color-hairline)] mb-3">
                <Lock className="h-5 w-5 text-[var(--color-ink-faint)]" strokeWidth={1.5} />
              </span>
              <p className="t-body-sm text-[var(--color-ink-muted)] max-w-xs">
                Lock the specification to start comparing vendor offers.
              </p>
            </div>
          </div>
        )}

        {locked && (
          <>
            {VENDOR_ORDER.map((id) => (
              <OfferCard key={id} vendorId={id} />
            ))}

            {!anyAdded && (
              <div className="space-y-3 pt-1">
                <FileDropzone onFiles={useSampleOffers} compact label="Drop a vendor offer PDF, or browse" />
                <Button variant="secondary" className="w-full" onClick={useSampleOffers}>
                  <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                  Use sample offers
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {locked && bothReady && (
        <footer className="p-5 border-t border-[var(--color-hairline)]">
          {!compared ? (
            <>
              {comparing ? (
                <div className="flex items-center justify-center gap-3 h-11">
                  <Spinner size={20} />
                  <span className="t-body-sm text-[var(--color-ink-muted)]">
                    Comparing offers against requirements…
                  </span>
                </div>
              ) : (
                <Button className="w-full" size="lg" onClick={runCompare}>
                  <GitCompareArrows className="h-4 w-4" strokeWidth={2} />
                  Compare
                </Button>
              )}
            </>
          ) : (
            <CompareResult />
          )}
        </footer>
      )}
    </section>
  );
}

function OfferCard({ vendorId }: { vendorId: VendorId }) {
  const { offers, setOfferStatus, compared } = useDemo();
  const { toast } = useToast();
  const vendor = VENDORS[vendorId];
  const status = offers[vendorId];

  const progress = useProgress(status === "processing", OFFER_MS, () => {
    setOfferStatus(vendorId, "ready");
    toast({ tone: "info", title: `${vendor.shortName} processed`, description: vendor.docLabel });
  });

  if (status === "idle") return null;

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4 animate-fade-up">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="t-body-sm font-medium text-[var(--color-ink)] truncate">{vendor.shortName}</p>
          <p className="t-caption text-[var(--color-ink-faint)] truncate">{vendor.docLabel}</p>
        </div>
        {status === "ready" &&
          (compared ? (
            <OutcomeChip outcome={vendor.outcome} />
          ) : (
            <span className="inline-flex items-center gap-1.5 t-caption font-medium text-[var(--verdict-complies)]">
              <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
              Processed
            </span>
          ))}
        {status === "processing" && <Spinner size={18} />}
      </div>
      {status === "processing" && (
        <div className="mt-3">
          <ProgressBar value={progress} />
          <p className="t-caption text-[var(--color-ink-faint)] mt-1.5">Reading offer…</p>
        </div>
      )}
    </div>
  );
}

function CompareResult() {
  return (
    <div className="space-y-3 animate-fade-up">
      <div className="flex items-center gap-2 t-caption font-medium text-[var(--color-ink-muted)]">
        <CheckCircle2 className="h-4 w-4 text-[var(--verdict-complies)]" strokeWidth={2} />
        Comparison complete — two reports ready
      </div>
      {VENDOR_ORDER.map((id) => {
        const v = VENDORS[id];
        return (
          <Link
            key={id}
            href={`/reports/${id}`}
            className="flex items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--color-hairline)] p-3.5 hover:border-[var(--color-primary)]/30 transition-colors group"
          >
            <div className="min-w-0">
              <p className="t-body-sm font-medium truncate">{v.shortName}</p>
              <div className="mt-1">
                <OutcomeChip outcome={v.outcome} />
              </div>
            </div>
            <span className="inline-flex items-center gap-1 t-caption font-medium text-[var(--color-primary)] shrink-0">
              View report
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
            </span>
          </Link>
        );
      })}
      <Link href="/projects/demo/matrix">
        <Button variant="secondary" className="w-full">
          <Table2 className="h-4 w-4" strokeWidth={1.75} />
          Open vendor matrix
        </Button>
      </Link>
    </div>
  );
}
