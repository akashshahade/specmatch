import { VERDICT_META, VERDICT_ORDER, type Verdict, type Vendor } from "@/data/fixtures";

/** Count-based distribution bar (never percentages). */
export function VerdictDistribution({ vendor }: { vendor: Vendor }) {
  const entries = VERDICT_ORDER.filter((v) => (vendor.distribution[v] ?? 0) > 0).map((v) => ({
    verdict: v as Verdict,
    count: vendor.distribution[v] ?? 0,
  }));
  const total = entries.reduce((s, e) => s + e.count, 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="t-eyebrow text-[var(--color-ink-faint)]">Verdict distribution</span>
        <span className="t-caption text-[var(--color-ink-muted)] tabular-nums">
          {total} requirements
        </span>
      </div>
      <div className="flex h-3 w-full overflow-hidden rounded-full">
        {entries.map((e) => (
          <div
            key={e.verdict}
            style={{
              width: `${(e.count / total) * 100}%`,
              background: VERDICT_META[e.verdict].color,
            }}
            title={`${VERDICT_META[e.verdict].label}: ${e.count}`}
          />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
        {entries.map((e) => (
          <span key={e.verdict} className="inline-flex items-center gap-1.5 t-caption">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: VERDICT_META[e.verdict].color }}
            />
            <span className="text-[var(--color-ink-secondary)]">{VERDICT_META[e.verdict].label}</span>
            <span className="font-semibold tabular-nums text-[var(--color-ink)]">{e.count}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
