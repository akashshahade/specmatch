"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import {
  VERDICT_META,
  VERDICT_ORDER,
  categoryBreakdown,
  type Verdict,
  type Vendor,
} from "@/data/fixtures";

export function ComplianceSnapshot({ vendor }: { vendor: Vendor }) {
  const donutData = VERDICT_ORDER.filter((v) => (vendor.distribution[v] ?? 0) > 0).map((v) => ({
    name: VERDICT_META[v].label,
    value: vendor.distribution[v] ?? 0,
    color: VERDICT_META[v as Verdict].color,
  }));
  const total = donutData.reduce((s, d) => s + d.value, 0);
  const cats = categoryBreakdown(vendor).filter((c) => c.total > 0);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* donut */}
      <div className="flex flex-col items-center">
        <span className="t-eyebrow text-[var(--color-ink-faint)] self-start mb-2">By verdict</span>
        <div className="relative h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={donutData}
                dataKey="value"
                nameKey="name"
                innerRadius={54}
                outerRadius={80}
                paddingAngle={2}
                stroke="none"
                isAnimationActive
              >
                {donutData.map((d) => (
                  <Cell key={d.name} fill={d.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid var(--color-hairline)",
                  fontSize: 13,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 grid place-items-center pointer-events-none">
            <div className="text-center">
              <div className="t-heading-2 tabular-nums leading-none">{total}</div>
              <div className="t-caption text-[var(--color-ink-faint)]">requirements</div>
            </div>
          </div>
        </div>
      </div>

      {/* category bars */}
      <div className="flex flex-col">
        <span className="t-eyebrow text-[var(--color-ink-faint)] mb-2">By category</span>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={cats}
              layout="vertical"
              margin={{ top: 4, right: 8, bottom: 4, left: 8 }}
              barCategoryGap={10}
            >
              <XAxis type="number" hide domain={[0, "dataMax"]} allowDecimals={false} />
              <YAxis
                type="category"
                dataKey="category"
                width={130}
                tick={{ fontSize: 12, fill: "var(--color-ink-muted)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "rgba(0,0,0,0.03)" }}
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid var(--color-hairline)",
                  fontSize: 13,
                }}
              />
              <Bar dataKey="ok" name="Met" stackId="a" fill="var(--verdict-complies)" radius={[3, 0, 0, 3]} />
              <Bar dataKey="issues" name="Open" stackId="a" fill="var(--verdict-deviates)" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center gap-4 mt-1 px-2">
          <span className="inline-flex items-center gap-1.5 t-caption text-[var(--color-ink-muted)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--verdict-complies)]" /> Met / exceeded
          </span>
          <span className="inline-flex items-center gap-1.5 t-caption text-[var(--color-ink-muted)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--verdict-deviates)]" /> Open items
          </span>
        </div>
      </div>
    </div>
  );
}
