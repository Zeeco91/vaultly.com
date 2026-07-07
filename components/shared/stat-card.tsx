import type { LucideIcon } from "lucide-react"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import type { ReactNode } from "react"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatCardTrend {
  value: string
  direction: "up" | "down" | "neutral"
}

interface StatCardProps {
  label: string
  value: ReactNode
  icon: LucideIcon
  trend?: StatCardTrend
  className?: string
}

const TREND_STYLES: Record<StatCardTrend["direction"], string> = {
  up: "text-brand-emerald",
  down: "text-destructive",
  neutral: "text-muted-foreground",
}

/**
 * Reusable overview metric card used across the dashboard (portfolio
 * value, 24h change, profit/loss, asset count) and future analytics
 * pages. Accepts a ReactNode for `value` so callers can drop in an
 * AnimatedCounter for headline figures.
 */
export function StatCard({ label, value, icon: Icon, trend, className }: StatCardProps) {
  return (
    <Card className={className}>
      <CardContent className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            {value}
          </p>
          {trend ? (
            <span
              className={cn(
                "inline-flex items-center gap-1 text-xs font-medium",
                TREND_STYLES[trend.direction]
              )}
            >
              {trend.direction === "up" ? (
                <ArrowUpRight className="size-3.5" />
              ) : trend.direction === "down" ? (
                <ArrowDownRight className="size-3.5" />
              ) : null}
              {trend.value}
            </span>
          ) : null}
        </div>
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  )
}
