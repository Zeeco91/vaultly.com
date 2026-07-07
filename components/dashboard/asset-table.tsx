"use client"

import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, SearchX, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/shared/empty-state"
import { TokenIcon } from "@/components/shared/token-icon"
import { ASSET_FILTER_OPTIONS, ASSETS_PER_PAGE } from "@/constants/dashboard"
import { cn } from "@/lib/utils"
import { useSettings } from "@/hooks/use-settings"
import type {
  Asset,
  AssetFilterKey,
  AssetSortKey,
  SortDirection,
} from "@/types/portfolio"
import { formatCurrency, formatPercentage, formatTokenAmount } from "@/utils/format"
import { getAssetValue } from "@/utils/portfolio"

interface AssetTableProps {
  assets: Asset[]
  totalAssetCount: number
  isLoading: boolean
  searchQuery: string
  onSearchChange: (value: string) => void
  filterKey: AssetFilterKey
  onFilterChange: (key: AssetFilterKey) => void
  sortKey: AssetSortKey
  sortDirection: SortDirection
  onSortChange: (key: AssetSortKey, direction: SortDirection) => void
  currentPage: number
  onPageChange: (page: number) => void
  onToggleFavorite: (assetId: string) => void
  hasActiveFilters: boolean
  onResetFilters: () => void
}

const SORTABLE_COLUMNS: { key: AssetSortKey; label: string; className?: string }[] = [
  { key: "name", label: "Asset" },
  { key: "price", label: "Price" },
  { key: "balance", label: "Balance", className: "hidden sm:table-cell" },
  { key: "value", label: "Value" },
  { key: "change24h", label: "24h" },
]

export function AssetTable({
  assets,
  totalAssetCount,
  isLoading,
  searchQuery,
  onSearchChange,
  filterKey,
  onFilterChange,
  sortKey,
  sortDirection,
  onSortChange,
  currentPage,
  onPageChange,
  onToggleFavorite,
  hasActiveFilters,
  onResetFilters,
}: AssetTableProps) {
  const { settings } = useSettings()
  const totalPages = Math.max(1, Math.ceil(assets.length / ASSETS_PER_PAGE))
  const page = Math.min(currentPage, totalPages)
  const pageAssets = assets.slice((page - 1) * ASSETS_PER_PAGE, page * ASSETS_PER_PAGE)

  function handleSort(key: AssetSortKey) {
    if (key === sortKey) {
      onSortChange(key, sortDirection === "asc" ? "desc" : "asc")
    } else {
      onSortChange(key, "desc")
    }
  }

  return (
    <Card>
      <CardHeader className="flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle>Your Assets</CardTitle>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <Input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search assets..."
            aria-label="Search assets"
            className="h-8 md:hidden"
          />
          <Select value={filterKey} onValueChange={(value) => onFilterChange(value as AssetFilterKey)}>
            <SelectTrigger className="w-full sm:w-44" aria-label="Filter assets">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ASSET_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.key} value={option.key}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <AssetTableSkeleton />
        ) : assets.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No assets found"
            description={
              hasActiveFilters
                ? "Nothing matches your search or filter. Try adjusting them."
                : "This portfolio doesn't hold any assets yet."
            }
            actionLabel={hasActiveFilters ? "Clear filters" : undefined}
            onAction={hasActiveFilters ? onResetFilters : undefined}
          />
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-9">
                    <span className="sr-only">Favorite</span>
                  </TableHead>
                  {SORTABLE_COLUMNS.map((column) => (
                    <TableHead key={column.key} className={column.className}>
                      <button
                        type="button"
                        onClick={() => handleSort(column.key)}
                        className="flex items-center gap-1 text-xs font-medium tracking-wide text-muted-foreground uppercase transition-colors hover:text-foreground"
                      >
                        {column.label}
                        {sortKey === column.key ? (
                          sortDirection === "asc" ? (
                            <ArrowUp className="size-3.5" />
                          ) : (
                            <ArrowDown className="size-3.5" />
                          )
                        ) : (
                          <ArrowUpDown className="size-3.5 opacity-40" />
                        )}
                      </button>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {pageAssets.map((asset) => {
                  const isPositive = asset.change24h >= 0
                  return (
                    <TableRow key={asset.id}>
                      <TableCell>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(asset.id)}
                          aria-pressed={asset.isFavorite}
                          aria-label={
                            asset.isFavorite
                              ? `Remove ${asset.name} from favorites`
                              : `Add ${asset.name} to favorites`
                          }
                          className="flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-amber-500"
                        >
                          <Star
                            className={cn(
                              "size-4",
                              asset.isFavorite && "fill-amber-400 text-amber-400"
                            )}
                          />
                        </button>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <TokenIcon symbol={asset.symbol} color={asset.color} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-foreground">
                              {asset.name}
                            </p>
                            <p className="text-xs text-muted-foreground">{asset.symbol}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="tabular-nums">
                        {formatCurrency(asset.price, settings.currency)}
                      </TableCell>
                      <TableCell className="hidden tabular-nums sm:table-cell">
                        {formatTokenAmount(asset.balance)} {asset.symbol}
                      </TableCell>
                      <TableCell className="font-medium tabular-nums text-foreground">
                        {formatCurrency(getAssetValue(asset), settings.currency)}
                      </TableCell>
                      <TableCell
                        className={cn(
                          "tabular-nums font-medium",
                          isPositive ? "text-brand-emerald" : "text-destructive"
                        )}
                      >
                        {formatPercentage(asset.change24h)}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">
                Showing {pageAssets.length} of {assets.length} assets
                {assets.length !== totalAssetCount ? ` (${totalAssetCount} total)` : ""}
              </p>
              {totalPages > 1 ? (
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label="Previous page"
                    disabled={page <= 1}
                    onClick={() => onPageChange(page - 1)}
                  >
                    <ChevronLeft className="size-4" />
                  </Button>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    Page {page} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label="Next page"
                    disabled={page >= totalPages}
                    onClick={() => onPageChange(page + 1)}
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
              ) : null}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}

function AssetTableSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: ASSETS_PER_PAGE }, (_, index) => (
        <div key={index} className="flex items-center gap-3">
          <Skeleton className="size-9 shrink-0 rounded-full" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3.5 w-32" />
            <Skeleton className="h-3 w-16" />
          </div>
          <Skeleton className="h-3.5 w-16" />
          <Skeleton className="hidden h-3.5 w-20 sm:block" />
          <Skeleton className="h-3.5 w-14" />
        </div>
      ))}
    </div>
  )
}
