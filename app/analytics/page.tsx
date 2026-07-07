"use client"

import { ArrowDownRight, ArrowUpRight, TrendingDown, TrendingUp } from "lucide-react"

import { AllocationChart } from "@/components/dashboard/allocation-chart"
import { PageHeader } from "@/components/dashboard/page-header"
import { PortfolioChart } from "@/components/dashboard/portfolio-chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { StatCard } from "@/components/shared/stat-card"
import { TokenIcon } from "@/components/shared/token-icon"
import { usePortfolio } from "@/hooks/use-portfolio"
import { useSettings } from "@/hooks/use-settings"
import { cn } from "@/lib/utils"
import { formatCurrency, formatPercentage } from "@/utils/format"
import { getAssetValue, getBestPerformer, getWorstPerformer, sortAssets } from "@/utils/portfolio"

export default function AnalyticsPage() {
  const { assets, allocation, chartData, isLoading, timeframe, setTimeframe } = usePortfolio()
  const { settings } = useSettings()

  const bestPerformer = getBestPerformer(assets)
  const worstPerformer = getWorstPerformer(assets)
  const rankedByChange = sortAssets(assets, "change24h", "desc")

  return (
    <>
      <PageHeader title="Analytics" />

      <main className="flex-1 space-y-6 p-4 sm:p-6">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            Portfolio Analytics
          </h1>
          <p className="text-sm text-muted-foreground">
            Growth, allocation, and performance across every asset you hold.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <StatCard
              label="Best Performer (24h)"
              value={bestPerformer ? `${bestPerformer.name} (${bestPerformer.symbol})` : "—"}
              icon={TrendingUp}
              trend={
                bestPerformer
                  ? { value: formatPercentage(bestPerformer.change24h), direction: "up" }
                  : undefined
              }
            />
            <StatCard
              label="Worst Performer (24h)"
              value={worstPerformer ? `${worstPerformer.name} (${worstPerformer.symbol})` : "—"}
              icon={TrendingDown}
              trend={
                worstPerformer
                  ? { value: formatPercentage(worstPerformer.change24h), direction: "down" }
                  : undefined
              }
            />
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {isLoading ? (
              <Card>
                <CardHeader>
                  <CardTitle>Portfolio Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-72 w-full" />
                </CardContent>
              </Card>
            ) : (
              <PortfolioChart data={chartData} timeframe={timeframe} onTimeframeChange={setTimeframe} />
            )}
          </div>
          <div>
            {isLoading ? (
              <Card>
                <CardHeader>
                  <CardTitle>Asset Allocation</CardTitle>
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-48 w-full" />
                </CardContent>
              </Card>
            ) : (
              <AllocationChart allocation={allocation} />
            )}
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Performance by Token</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }, (_, index) => (
                  <Skeleton key={index} className="h-10 w-full" />
                ))}
              </div>
            ) : (
              <ul className="divide-y divide-border">
                {rankedByChange.map((asset) => {
                  const isPositive = asset.change24h >= 0
                  return (
                    <li key={asset.id} className="flex items-center justify-between gap-3 py-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <TokenIcon symbol={asset.symbol} color={asset.color} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-foreground">{asset.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatCurrency(getAssetValue(asset), settings.currency)}
                          </p>
                        </div>
                      </div>
                      <span
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1 text-sm font-medium tabular-nums",
                          isPositive ? "text-brand-emerald" : "text-destructive"
                        )}
                      >
                        {isPositive ? (
                          <ArrowUpRight className="size-3.5" />
                        ) : (
                          <ArrowDownRight className="size-3.5" />
                        )}
                        {formatPercentage(asset.change24h)}
                      </span>
                    </li>
                  )
                })}
              </ul>
            )}
          </CardContent>
        </Card>
      </main>
    </>
  )
}
