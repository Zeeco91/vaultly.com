"use client"

import { Coins, Layers, Star, TrendingUp } from "lucide-react"

import { AssetTable } from "@/components/dashboard/asset-table"
import { DashboardHeader } from "@/components/dashboard/header"
import { OverviewCardsSkeleton } from "@/components/dashboard/overview-cards"
import { StatCard } from "@/components/shared/stat-card"
import { usePortfolio } from "@/hooks/use-portfolio"
import { useSettings } from "@/hooks/use-settings"
import { formatCurrency } from "@/utils/format"
import { getAssetValue } from "@/utils/portfolio"

export default function AssetsPage() {
  const {
    assets,
    filteredAssets,
    isLoading,
    searchQuery,
    setSearchQuery,
    filterKey,
    setFilterKey,
    sortKey,
    sortDirection,
    setSort,
    currentPage,
    setCurrentPage,
    hasActiveFilters,
    resetFilters,
    toggleFavorite,
  } = usePortfolio()
  const { settings } = useSettings()

  const categoryCount = new Set(assets.map((asset) => asset.category)).size
  const favoriteCount = assets.filter((asset) => asset.isFavorite).length
  const largestHolding = [...assets].sort((a, b) => getAssetValue(b) - getAssetValue(a))[0]

  return (
    <>
      <DashboardHeader searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1 space-y-6 p-4 sm:p-6">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            Your Assets
          </h1>
          <p className="text-sm text-muted-foreground">
            Every token in your portfolio, searchable, filterable, and sortable.
          </p>
        </div>

        {isLoading ? (
          <OverviewCardsSkeleton />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total Assets" value={assets.length} icon={Coins} />
            <StatCard label="Categories" value={categoryCount} icon={Layers} />
            <StatCard label="Favorites" value={favoriteCount} icon={Star} />
            <StatCard
              label="Largest Holding"
              value={largestHolding ? largestHolding.symbol : "—"}
              icon={TrendingUp}
              trend={
                largestHolding
                  ? {
                      value: formatCurrency(getAssetValue(largestHolding), settings.currency),
                      direction: "neutral",
                    }
                  : undefined
              }
            />
          </div>
        )}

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
      </main>
    </>
  )
}
