"use client"

import { RefreshCw } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/dashboard/page-header"
import { TransactionsTable } from "@/components/dashboard/transactions-table"
import { cn } from "@/lib/utils"
import { useTransactions } from "@/hooks/use-transactions"

export default function TransactionsPage() {
  const {
    transactions,
    source,
    isLoading,
    isRefreshing,
    isOnline,
    searchQuery,
    setSearchQuery,
    filterKey,
    setFilterKey,
    currentPage,
    totalPages,
    setCurrentPage,
    hasActiveFilters,
    resetFilters,
    refresh,
  } = useTransactions()

  return (
    <>
      <PageHeader title="Transactions" />

      <main className="flex-1 space-y-6 p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
              Transaction History
            </h1>
            <p className="text-sm text-muted-foreground">
              {source.kind === "live"
                ? "Live activity pulled from the block explorer for your connected wallet."
                : "Demo activity feed — connect a wallet and add an Etherscan API key for live history."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {source.kind === "mock" && source.unavailableReason ? (
              <Badge variant="destructive" className="hidden sm:inline-flex">
                Live data unavailable
              </Badge>
            ) : null}
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={refresh}
              disabled={isRefreshing || !isOnline}
            >
              <RefreshCw className={cn("size-3.5", isRefreshing && "animate-spin")} />
              Refresh
            </Button>
          </div>
        </div>

        {source.kind === "mock" && source.unavailableReason ? (
          <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-700 dark:text-amber-400">
            {source.unavailableReason}
          </p>
        ) : null}

        <TransactionsTable
          transactions={transactions}
          isLoading={isLoading}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filterKey={filterKey}
          onFilterChange={setFilterKey}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={resetFilters}
        />
      </main>
    </>
  )
}
