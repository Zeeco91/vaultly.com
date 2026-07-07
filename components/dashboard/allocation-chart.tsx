"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useSettings } from "@/hooks/use-settings"
import { formatCurrency } from "@/utils/format"
import type { AllocationSlice } from "@/types/portfolio"

interface AllocationChartProps {
  allocation: AllocationSlice[]
}

/**
 * Tailwind gradient class names (e.g. "from-orange-400 to-amber-600") can't
 * be read by Recharts' SVG fill, so each slice gets a matching solid hex
 * that visually pairs with the token's gradient used elsewhere in the UI.
 */
const SLICE_COLORS: Record<string, string> = {
  "from-orange-400 to-amber-600": "#f59e0b",
  "from-indigo-400 to-violet-600": "#6366f1",
  "from-amber-400 to-yellow-500": "#eab308",
  "from-fuchsia-400 to-purple-600": "#c026d3",
  "from-sky-400 to-blue-600": "#0ea5e9",
  "from-pink-400 to-rose-600": "#e11d48",
  "from-violet-400 to-indigo-600": "#7c3aed",
  "from-blue-400 to-blue-600": "#3b82f6",
  "from-emerald-400 to-teal-600": "#10b981",
  "from-yellow-400 to-orange-500": "#f97316",
  "from-slate-400 to-slate-500": "#94a3b8",
}

export function AllocationChart({ allocation }: AllocationChartProps) {
  const { settings } = useSettings()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Asset Allocation</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={allocation}
                dataKey="value"
                nameKey="symbol"
                innerRadius="62%"
                outerRadius="100%"
                paddingAngle={2}
                strokeWidth={0}
              >
                {allocation.map((slice) => (
                  <Cell key={slice.id} fill={SLICE_COLORS[slice.color] ?? "#94a3b8"} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid var(--color-border)",
                  background: "var(--color-popover)",
                  color: "var(--color-popover-foreground)",
                  fontSize: 12,
                }}
                formatter={(value, _name, item) => [
                  `${formatCurrency(Number(value), settings.currency)} (${item.payload.percentage.toFixed(1)}%)`,
                  item.payload.name,
                ]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <ul className="space-y-2.5">
          {allocation.map((slice) => (
            <li key={slice.id} className="flex items-center justify-between gap-2 text-sm">
              <span className="flex min-w-0 items-center gap-2">
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: SLICE_COLORS[slice.color] ?? "#94a3b8" }}
                  aria-hidden="true"
                />
                <span className="truncate text-foreground">{slice.name}</span>
              </span>
              <span className="shrink-0 tabular-nums text-muted-foreground">
                {slice.percentage.toFixed(1)}%
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
