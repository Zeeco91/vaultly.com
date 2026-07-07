"use client"

import { ChevronLeft, ChevronRight, Copy, ExternalLink, History } from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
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
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { EmptyState } from "@/components/shared/empty-state"
import { TRANSACTION_FILTER_OPTIONS, TRANSACTION_TYPE_ICONS, TRANSACTION_TYPE_LABELS } from "@/constants/transactions"
import { getNetworkById } from "@/constants/networks"
import { cn } from "@/lib/utils"
import type { Transaction, TransactionFilterKey, TransactionStatus } from "@/types/transaction"
import { formatDateTime, formatTokenAmount, shortenAddress } from "@/utils/format"

interface TransactionsTableProps {
  transactions: Transaction[]
  isLoading: boolean
  searchQuery: string
  onSearchChange: (value: string) => void
  filterKey: TransactionFilterKey
  onFilterChange: (key: TransactionFilterKey) => void
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  hasActiveFilters: boolean
  onResetFilters: () => void
}

const STATUS_STYLES: Record<TransactionStatus, string> = {
  success: "bg-brand-emerald/10 text-brand-emerald",
  failed: "bg-destructive/10 text-destructive",
  pending: "bg-amber-500/10 text-amber-600",
}

function explorerUrl(tx: Transaction): string | null {
  const network = getNetworkById(tx.networkId)
  if (!network) return null
  return `${network.blockExplorerUrls[0]}/tx/${tx.hash}`
}

function copyHash(hash: string) {
  navigator.clipboard
    .writeText(hash)
    .then(() => toast.success("Transaction hash copied"))
    .catch(() => toast.error("Couldn't copy hash"))
}

export function TransactionsTable({
  transactions,
  isLoading,
  searchQuery,
  onSearchChange,
  filterKey,
  onFilterChange,
  currentPage,
  totalPages,
  onPageChange,
  hasActiveFilters,
  onResetFilters,
}: TransactionsTableProps) {
  return (
    <Card>
      <CardHeader className="flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle>Transaction History</CardTitle>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <Input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by hash or address..."
            aria-label="Search transactions"
            className="h-8 sm:w-56"
          />
          <Select value={filterKey} onValueChange={(value) => onFilterChange(value as TransactionFilterKey)}>
            <SelectTrigger className="w-full sm:w-44" aria-label="Filter transactions">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TRANSACTION_FILTER_OPTIONS.map((option) => (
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
          <TransactionsTableSkeleton />
        ) : transactions.length === 0 ? (
          <EmptyState
            icon={History}
            title="No transactions found"
            description={
              hasActiveFilters
                ? "Nothing matches your search or filter. Try adjusting them."
                : "This wallet doesn't have any recorded activity yet."
            }
            actionLabel={hasActiveFilters ? "Clear filters" : undefined}
            onAction={hasActiveFilters ? onResetFilters : undefined}
          />
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Hash</TableHead>
                  <TableHead className="hidden sm:table-cell">Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead className="hidden md:table-cell">Fee</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-16">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((tx) => {
                  const Icon = TRANSACTION_TYPE_ICONS[tx.type]
                  const isOutgoing = tx.type === "outgoing" || tx.type === "approval"
                  const url = explorerUrl(tx)

                  return (
                    <TableRow key={`${tx.hash}-${tx.tokenSymbol}`}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                            <Icon className="size-3.5" />
                          </span>
                          <span className="text-sm font-medium text-foreground">
                            {TRANSACTION_TYPE_LABELS[tx.type]}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {shortenAddress(tx.hash, 6)}
                      </TableCell>
                      <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                        {formatDateTime(tx.timestamp)}
                      </TableCell>
                      <TableCell
                        className={cn(
                          "tabular-nums font-medium",
                          isOutgoing ? "text-foreground" : "text-brand-emerald"
                        )}
                      >
                        {tx.amount > 0
                          ? `${isOutgoing ? "-" : "+"}${formatTokenAmount(tx.amount)} ${tx.tokenSymbol}`
                          : "—"}
                      </TableCell>
                      <TableCell className="hidden tabular-nums text-xs text-muted-foreground md:table-cell">
                        {tx.feeNative > 0 ? `${formatTokenAmount(tx.feeNative)} ${tx.feeSymbol}` : "—"}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn("border-transparent capitalize", STATUS_STYLES[tx.status])}>
                          {tx.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            aria-label="Copy transaction hash"
                            onClick={() => copyHash(tx.hash)}
                          >
                            <Copy className="size-3.5" />
                          </Button>
                          {url ? (
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              aria-label="View on explorer"
                              nativeButton={false}
                              render={<a href={url} target="_blank" rel="noopener noreferrer" />}
                            >
                              <ExternalLink className="size-3.5" />
                            </Button>
                          ) : null}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>

            {totalPages > 1 ? (
              <div className="mt-4 flex items-center justify-end gap-2">
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Previous page"
                  disabled={currentPage <= 1}
                  onClick={() => onPageChange(currentPage - 1)}
                >
                  <ChevronLeft className="size-4" />
                </Button>
                <span className="text-xs text-muted-foreground tabular-nums">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Next page"
                  disabled={currentPage >= totalPages}
                  onClick={() => onPageChange(currentPage + 1)}
                >
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            ) : null}
          </>
        )}
      </CardContent>
    </Card>
  )
}

function TransactionsTableSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="flex items-center gap-3">
          <Skeleton className="size-7 shrink-0 rounded-full" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-3 w-32" />
          </div>
          <Skeleton className="h-3.5 w-16" />
          <Skeleton className="h-3.5 w-14" />
        </div>
      ))}
    </div>
  )
}
