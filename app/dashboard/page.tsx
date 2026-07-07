"use client"

import { AllocationChart } from "@/components/dashboard/allocation-chart"
import { AssetTable } from "@/components/dashboard/asset-table"
import { DashboardHeader } from "@/components/dashboard/header"
import { OverviewCards, OverviewCardsSkeleton } from "@/components/dashboard/overview-cards"
import { PortfolioChart } from "@/components/dashboard/portfolio-chart"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { usePortfolio } from "@/hooks/use-portfolio"

export default function DashboardPage() {
  const {
    assets,
    filteredAssets,
    summary,
    allocation,
    chartData,
    isLoading,
    isRefreshing,
    searchQuery,
    setSearchQuery,
    filterKey,
    setFilterKey,
    sortKey,
    sortDirection,
    setSort,
    timeframe,
    setTimeframe,
    currentPage,
    setCurrentPage,
    hasActiveFilters,
    resetFilters,
    toggleFavorite,
    refresh,
  } = usePortfolio()

  return (
    <>
      <DashboardHeader searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1 space-y-6 p-4 sm:p-6">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            Portfolio Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            A snapshot of your holdings across every connected network.
          </p>
        </div>

        {isLoading ? <OverviewCardsSkeleton /> : <OverviewCards summary={summary} />}

        <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                {isLoading ? (
                  <ChartCardSkeleton title="Portfolio Growth" height="h-72" />
                ) : (
                  <PortfolioChart
                    data={chartData}
                    timeframe={timeframe}
                    onTimeframeChange={setTimeframe}
                  />
                )}
              </div>
              <div>
                {isLoading ? (
                  <ChartCardSkeleton title="Asset Allocation" height="h-48" />
                ) : (
                  <AllocationChart allocation={allocation} />
                )}
              </div>
            </div>

            <AssetTable
              assets={filteredAssets}
              totalAssetCount={assets.length}
              isLoading={isLoading}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filterKey={filterKey}
              onFilterChange={setFilterKey}
              sortKey={sortKey}
              sortDirection={sortDirection}
              onSortChange={setSort}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              onToggleFavorite={toggleFavorite}
              hasActiveFilters={hasActiveFilters}
              onResetFilters={resetFilters}
            />
          </div>

          <div className="space-y-6">
            <QuickActions assets={assets} isRefreshing={isRefreshing} onRefresh={refresh} />
          </div>
        </div>
      </main>
    </>
  )
}

function ChartCardSkeleton({ title, height }: { title: string; height: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Skeleton className={`${height} w-full`} />
      </CardContent>
    </Card>
  )
}
