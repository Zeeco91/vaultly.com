import { Coins, PiggyBank, TrendingUp, Wallet2 } from "lucide-react"

import { AnimatedCounter } from "@/components/shared/animated-counter"
import { StatCard } from "@/components/shared/stat-card"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { CURRENCY_SYMBOLS } from "@/constants/settings"
import { useSettings } from "@/hooks/use-settings"
import type { PortfolioSummary } from "@/types/portfolio"
import { formatCurrency, formatPercentage } from "@/utils/format"

interface OverviewCardsProps {
  summary: PortfolioSummary
}

export function OverviewCards({ summary }: OverviewCardsProps) {
  const { settings } = useSettings()
  const is24hUp = summary.change24hPercent >= 0
  const isPnlUp = summary.profitLossPercent >= 0

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Total Portfolio Value"
        value={
          <AnimatedCounter
            value={Math.round(summary.totalValue)}
            prefix={CURRENCY_SYMBOLS[settings.currency]}
          />
        }
        icon={Wallet2}
        trend={{
          value: `${formatPercentage(summary.change24hPercent)} today`,
          direction: is24hUp ? "up" : "down",
        }}
      />
      <StatCard
        label="24 Hour Change"
        value={formatCurrency(summary.change24hValue, settings.currency)}
        icon={TrendingUp}
        trend={{ value: formatPercentage(summary.change24hPercent), direction: is24hUp ? "up" : "down" }}
      />
      <StatCard
        label="Profit / Loss"
        value={formatCurrency(summary.profitLossValue, settings.currency)}
        icon={PiggyBank}
        trend={{
          value: formatPercentage(summary.profitLossPercent),
          direction: isPnlUp ? "up" : "down",
        }}
      />
      <StatCard label="Number of Assets" value={summary.assetCount} icon={Coins} />
    </div>
  )
}

export function OverviewCardsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }, (_, index) => (
        <Card key={index}>
          <CardContent className="flex items-start justify-between gap-4">
            <div className="w-full space-y-2.5">
              <Skeleton className="h-3.5 w-28" />
              <Skeleton className="h-7 w-24" />
              <Skeleton className="h-3 w-16" />
            </div>
            <Skeleton className="size-10 shrink-0 rounded-xl" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
