import Link from "next/link";
import {
  ShieldCheck,
  FileSearch,
  ScanEye,
  ArrowRight,
  UploadCloud,
  Lock,
  GitCompareArrows,
  Table2,
  FileText,
  Quote,
} from "lucide-react";
import { Footer } from "@/components/app-shell/footer";
import { VerdictChip } from "@/components/verdict-chip";
import { VERDICT_ORDER } from "@/data/fixtures";

const TRUST = [
  { icon: FileSearch, text: "No uncited verdicts, ever" },
  { icon: ScanEye, text: "Silence never counts as compliance" },
  { icon: ShieldCheck, text: "Proof into both documents" },
];

const STEPS = [
  { icon: UploadCloud, title: "Upload the specification", body: "SpecMatch reads the tender and lists every technical requirement, each with a page and clause citation." },
  { icon: Lock, title: "Lock the requirements", body: "Fix the baseline so every vendor is judged against exactly the same requirement set." },
  { icon: GitCompareArrows, title: "Compare & prove", body: "A line-by-line verdict with evidence you can open, side by side, in both documents." },
];

const FEATURES = [
  { icon: ScanEye, title: "Evidence drawer", body: "Every verdict opens to the tender clause and the vendor line, side by side and highlighted. No uncited claims.", tint: "var(--color-primary)" },
  { icon: Table2, title: "Vendor matrix", body: "Compare every vendor across all requirements at a glance, with per-cell verdicts and outcomes.", tint: "var(--verdict-superior)" },
  { icon: FileText, title: "Signed-off exports", body: "PDF, Excel and JSON reports — each ending in a human sign-off line, ready for the bid file.", tint: "var(--verdict-review)" },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* top nav */}
      <header className="sticky top-0 z-40 bg-[var(--color-canvas-soft)]/85 backdrop-blur border-b border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center h-8 w-8 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white">
              <ShieldCheck className="h-5 w-5" strokeWidth={2} />
            </span>
            <span className="t-title">SpecMatch</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="h-9 px-4 grid place-items-center rounded-full t-body-sm font-medium text-[var(--color-ink-secondary)] hover:bg-black/[0.05] transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/login"
              className="h-9 px-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary)] text-white t-body-sm font-medium hover:bg-[var(--color-primary-active)] transition-colors"
            >
              Open the demo
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* hero */}
        <section className="px-6 pt-20 pb-16">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-hairline)] bg-[var(--color-surface)] px-3 py-1 t-eyebrow text-[var(--color-primary)]">
              Engineering compliance for tender bids
            </span>
            <h1 className="t-display-1 mt-6 max-md:text-[44px] max-md:tracking-[-1.5px] max-md:leading-[1.05]">
              Every vendor deviation.
              <br />
              <span className="text-[var(--color-primary)]">Found. Proven.</span>
            </h1>
            <p className="t-body-md text-[var(--color-ink-muted)] mt-5 max-w-xl mx-auto">
              SpecMatch reads a tender specification and a vendor&apos;s offer, then produces a
              line-by-line compliance verdict — every one backed by a citation into both documents.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-[var(--color-primary)] text-white t-button hover:bg-[var(--color-primary-active)] transition-colors shadow-soft"
              >
                Open the demo
                <ArrowRight className="h-5 w-5" strokeWidth={2} />
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              {TRUST.map((t) => {
                const Icon = t.icon;
                return (
                  <span key={t.text} className="inline-flex items-center gap-2 t-caption text-[var(--color-ink-muted)]">
                    <Icon className="h-4 w-4 text-[var(--color-primary)]" strokeWidth={1.75} />
                    {t.text}
                  </span>
                );
              })}
            </div>
          </div>
        </section>

        {/* problem / the gap */}
        <section className="px-6 py-16 bg-[var(--color-surface)] border-y border-[var(--color-hairline)]">
          <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-2 items-center">
            <div>
              <span className="t-eyebrow text-[var(--color-primary)]">The gap</span>
              <h2 className="t-heading-1 mt-3 max-md:text-[30px]">
                Eligibility tools miss the engineering.
              </h2>
              <p className="t-body-md text-[var(--color-ink-muted)] mt-4">
                Tender platforms check turnover, certificates and EMD. None check whether a vendor&apos;s
                motor datasheet actually satisfies the tender&apos;s technical clauses.
              </p>
              <p className="t-body-md text-[var(--color-ink-secondary)] mt-3">
                One silently-omitted deviation — the tender says IP66, the datasheet says IP55, page 18
                vs page 4 — surfaces at inspection, after the purchase order. SpecMatch closes that gap.
              </p>
            </div>
            <div className="rounded-[var(--radius-xl)] border border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] p-6">
              <Quote className="h-6 w-6 text-[var(--color-primary)]" strokeWidth={1.75} />
              <p className="t-title mt-3 leading-snug">
                &ldquo;Given a requirements document and vendor offers, tell me — with proof — exactly
                which requirements are met, violated, exceeded, or silently omitted.&rdquo;
              </p>
              <p className="t-caption text-[var(--color-ink-muted)] mt-3">The core job, for OEM &amp; EPC bid teams.</p>
            </div>
          </div>
        </section>

        {/* how it works */}
        <section className="px-6 py-16">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <span className="t-eyebrow text-[var(--color-primary)]">How it works</span>
              <h2 className="t-heading-1 mt-3 max-md:text-[30px]">Three steps to a proven verdict</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="rounded-[var(--radius-xl)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6 shadow-soft">
                    <div className="flex items-center justify-between">
                      <span className="grid place-items-center h-10 w-10 rounded-full bg-[var(--color-primary)]/[0.09] text-[var(--color-primary)]">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className="t-display-2 text-[36px] text-[var(--color-hairline)] leading-none">{i + 1}</span>
                    </div>
                    <h3 className="t-title mt-4">{s.title}</h3>
                    <p className="t-body-sm text-[var(--color-ink-muted)] mt-1.5">{s.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* features */}
        <section className="px-6 py-16 bg-[var(--color-surface)] border-y border-[var(--color-hairline)]">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <span className="t-eyebrow text-[var(--color-primary)]">Built for proof</span>
              <h2 className="t-heading-1 mt-3 max-md:text-[30px]">Everything ends in evidence</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {FEATURES.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.title} className="rounded-[var(--radius-xl)] border border-[var(--color-hairline)] p-6">
                    <span
                      className="grid place-items-center h-11 w-11 rounded-[var(--radius-lg)]"
                      style={{ background: `color-mix(in srgb, ${f.tint} 12%, transparent)`, color: f.tint }}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="t-title mt-4">{f.title}</h3>
                    <p className="t-body-sm text-[var(--color-ink-muted)] mt-1.5">{f.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* verdicts */}
        <section className="px-6 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <span className="t-eyebrow text-[var(--color-primary)]">Seven verdicts</span>
            <h2 className="t-heading-1 mt-3 max-md:text-[30px]">A precise vocabulary</h2>
            <p className="t-body-md text-[var(--color-ink-muted)] mt-4 max-w-xl mx-auto">
              Every requirement resolves to exactly one verdict — and vendor silence is called out, never
              assumed compliant.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              {VERDICT_ORDER.map((v) => (
                <VerdictChip key={v} verdict={v} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA band */}
        <section className="px-6 pb-20">
          <div className="max-w-5xl mx-auto rounded-[var(--radius-xl)] bg-[var(--color-secondary)] text-white px-8 py-14 text-center">
            <h2 className="t-heading-1 max-md:text-[30px]">See it on a real BARC tender</h2>
            <p className="t-body-md text-white/75 mt-3 max-w-xl mx-auto">
              Walk the full workflow on genuine sample data — from upload to a proven, exportable report.
            </p>
            <Link
              href="/login"
              className="mt-7 inline-flex items-center gap-2 h-12 px-7 rounded-full bg-white text-[var(--color-secondary)] t-button font-semibold hover:bg-white/90 transition-colors"
            >
              Open the demo
              <ArrowRight className="h-5 w-5" strokeWidth={2} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
