"use client"

import { useCallback, useEffect, useMemo, useState } from "react"

import { TRANSACTIONS_PAGE_SIZE } from "@/constants/api"
import { MOCK_TRANSACTIONS } from "@/lib/mock/transactions-data"
import { fetchTransactionHistory, TransactionsError } from "@/services/transactions"
import { useOnlineStatus } from "@/hooks/use-online-status"
import { useSettings } from "@/hooks/use-settings"
import { useWallet } from "@/hooks/use-wallet"
import type { Transaction, TransactionFilterKey, TransactionSource } from "@/types/transaction"

function filterTransactions(transactions: Transaction[], filter: TransactionFilterKey): Transaction[] {
  if (filter === "all") return transactions
  return transactions.filter((tx) => tx.type === filter)
}

function searchTransactions(transactions: Transaction[], query: string): Transaction[] {
  const trimmed = query.trim().toLowerCase()
  if (!trimmed) return transactions
  return transactions.filter(
    (tx) =>
      tx.hash.toLowerCase().includes(trimmed) ||
      tx.tokenSymbol.toLowerCase().includes(trimmed) ||
      tx.from.toLowerCase().includes(trimmed) ||
      tx.to.toLowerCase().includes(trimmed)
  )
}

/**
 * Owns transaction history for the /transactions page. Uses real Etherscan
 * data when the wallet is connected, live mode is on, and an API key is
 * configured; otherwise (or on any failure) it falls back to a realistic
 * mock feed so the page is always demonstrable.
 */
export function useTransactions() {
  const { status, address, network } = useWallet()
  const { settings } = useSettings()
  const isOnline = useOnlineStatus()

  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS)
  const [source, setSource] = useState<TransactionSource>({ kind: "mock" })
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [searchQuery, setSearchQueryState] = useState("")
  const [filterKey, setFilterKeyState] = useState<TransactionFilterKey>("all")
  const [currentPage, setCurrentPage] = useState(1)

  const load = useCallback(
    async (isManualRefresh = false) => {
      const canGoLive = settings.portfolioMode === "live" && status === "connected" && address && network

      if (!canGoLive) {
        setTransactions(MOCK_TRANSACTIONS)
        setSource({ kind: "mock" })
        setIsLoading(false)
        setIsRefreshing(false)
        return
      }

      if (!isOnline) {
        setIsLoading(false)
        setIsRefreshing(false)
        return
      }

      if (isManualRefresh) setIsRefreshing(true)
      else setIsLoading(true)

      try {
        const live = await fetchTransactionHistory(address, network)
        setTransactions(live)
        setSource({ kind: "live" })
      } catch (error) {
        const message =
          error instanceof TransactionsError ? error.message : "Couldn't load transaction history."
        setTransactions(MOCK_TRANSACTIONS)
        setSource({ kind: "mock", unavailableReason: message })
      } finally {
        setIsLoading(false)
        setIsRefreshing(false)
      }
    },
    [settings.portfolioMode, status, address, network, isOnline]
  )

  useEffect(() => {
    const timer = setTimeout(() => load(), 0)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.portfolioMode, status, address, network])

  const refresh = useCallback(() => load(true), [load])

  const setSearchQuery = useCallback((value: string) => {
    setSearchQueryState(value)
    setCurrentPage(1)
  }, [])

  const setFilterKey = useCallback((key: TransactionFilterKey) => {
    setFilterKeyState(key)
    setCurrentPage(1)
  }, [])

  const filteredTransactions = useMemo(() => {
    const filtered = filterTransactions(transactions, filterKey)
    return searchTransactions(filtered, searchQuery)
  }, [transactions, filterKey, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / TRANSACTIONS_PAGE_SIZE))
  const page = Math.min(currentPage, totalPages)
  const pageTransactions = filteredTransactions.slice(
    (page - 1) * TRANSACTIONS_PAGE_SIZE,
    page * TRANSACTIONS_PAGE_SIZE
  )

  const hasActiveFilters = searchQuery.trim().length > 0 || filterKey !== "all"

  const resetFilters = useCallback(() => {
    setSearchQuery("")
    setFilterKey("all")
  }, [setSearchQuery, setFilterKey])

  return {
    transactions: pageTransactions,
    totalCount: transactions.length,
    filteredCount: filteredTransactions.length,
    source,
    isLoading,
    isRefreshing,
    isOnline,
    searchQuery,
    setSearchQuery,
    filterKey,
    setFilterKey,
    currentPage: page,
    totalPages,
    setCurrentPage,
    hasActiveFilters,
    resetFilters,
    refresh,
  }
}
