"use client"

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CHART_TIMEFRAMES } from "@/constants/dashboard"
import { useSettings } from "@/hooks/use-settings"
import { formatCompactCurrency, formatCurrency } from "@/utils/format"
import type { ChartPoint, ChartTimeframe } from "@/types/portfolio"

interface PortfolioChartProps {
  data: ChartPoint[]
  timeframe: ChartTimeframe
  onTimeframeChange: (timeframe: ChartTimeframe) => void
}

export function PortfolioChart({ data, timeframe, onTimeframeChange }: PortfolioChartProps) {
  const { settings } = useSettings()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio Growth</CardTitle>
        <CardAction>
          <Tabs
            value={timeframe}
            onValueChange={(value) => onTimeframeChange(value as ChartTimeframe)}
          >
            <TabsList>
              {CHART_TIMEFRAMES.map((tf) => (
                <TabsTrigger key={tf} value={tf}>
                  {tf}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>
      <CardContent className="h-72 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
            <defs>
              <linearGradient id="portfolioValueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.35} />
                <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="var(--color-border)" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
              minTickGap={24}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={56}
              tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
              tickFormatter={(value: number) => formatCompactCurrency(value, settings.currency)}
            />
            <Tooltip
              cursor={{ stroke: "var(--color-border)", strokeWidth: 1 }}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid var(--color-border)",
                background: "var(--color-popover)",
                color: "var(--color-popover-foreground)",
                fontSize: 12,
              }}
              formatter={(value) => [formatCurrency(Number(value), settings.currency), "Value"]}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="var(--color-chart-1)"
              strokeWidth={2}
              fill="url(#portfolioValueGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
