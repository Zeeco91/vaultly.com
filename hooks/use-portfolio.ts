"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"

import {
  DASHBOARD_INITIAL_LOAD_DELAY_MS,
  DASHBOARD_REFRESH_DELAY_MS,
} from "@/constants/dashboard"
import { FAVORITES_STORAGE_KEY } from "@/constants/settings"
import { MOCK_ASSETS } from "@/lib/mock/portfolio-data"
import { CoinGeckoError } from "@/services/coingecko"
import { buildLivePortfolio } from "@/services/portfolio"
import { useOnlineStatus } from "@/hooks/use-online-status"
import { useSettings } from "@/hooks/use-settings"
import { useWallet } from "@/hooks/use-wallet"
import type {
  Asset,
  AssetFilterKey,
  AssetSortKey,
  ChartTimeframe,
  SortDirection,
} from "@/types/portfolio"
import {
  calculatePortfolioSummary,
  filterAssets,
  generatePortfolioChartData,
  getAllocation,
  searchAssets,
  sortAssets,
} from "@/utils/portfolio"

function readStoredFavoriteIds(): Set<string> {
  if (typeof window === "undefined") return new Set()
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY)
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set()
  } catch {
    return new Set()
  }
}

function applyFavorites(assets: Asset[], favoriteIds: Set<string>): Asset[] {
  return assets.map((asset) => ({ ...asset, isFavorite: favoriteIds.has(asset.id) }))
}

/**
 * Owns portfolio state for the dashboard. In "mock" mode (the default, and
 * the fallback whenever live data isn't available) it serves the curated
 * demo asset list. In "live" mode, with a wallet connected on a supported
 * network, it reads on-chain balances and enriches them with CoinGecko
 * prices — auto-refreshing on the configured interval and falling back to
 * the last good snapshot (with a toast) if a refresh fails.
 */
export function usePortfolio() {
  const { status: walletStatus, address, network, isUnsupportedNetwork } = useWallet()
  const { settings } = useSettings()
  const isOnline = useOnlineStatus()

  const [assets, setAssets] = useState<Asset[]>(() =>
    applyFavorites(MOCK_ASSETS, readStoredFavoriteIds())
  )
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isLive, setIsLive] = useState(false)
  const [liveError, setLiveError] = useState<string | null>(null)
  const [searchQuery, setSearchQueryState] = useState("")
  const [filterKey, setFilterKeyState] = useState<AssetFilterKey>("all")
  const [sortKey, setSortKeyState] = useState<AssetSortKey>("value")
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc")
  const [timeframe, setTimeframe] = useState<ChartTimeframe>("30D")
  const [currentPage, setCurrentPage] = useState(1)

  const hasLoadedOnce = useRef(false)

  const wantsLive =
    settings.portfolioMode === "live" &&
    walletStatus === "connected" &&
    !isUnsupportedNetwork &&
    !!address &&
    !!network

  const load = useCallback(
    async (isManualRefresh: boolean) => {
      const favoriteIds = readStoredFavoriteIds()

      if (!wantsLive) {
        setIsLive(false)
        setLiveError(null)
        setAssets(applyFavorites(MOCK_ASSETS, favoriteIds))
        setIsLoading(false)
        setIsRefreshing(false)
        return
      }

      if (!isOnline) {
        // Offline: keep whatever was last loaded instead of clearing the dashboard.
        setIsLoading(false)
        setIsRefreshing(false)
        return
      }

      if (isManualRefresh) setIsRefreshing(true)
      else setIsLoading(true)

      try {
        const liveAssets = await buildLivePortfolio(address!, network!, settings.currency.toLowerCase())
        setAssets(applyFavorites(liveAssets, favoriteIds))
        setIsLive(true)
        setLiveError(null)
      } catch (error) {
        const message =
          error instanceof CoinGeckoError
            ? error.message
            : "Couldn't load live portfolio data. Showing your last known balances."
        setLiveError(message)
        if (settings.notificationsEnabled) {
          toast.error("Portfolio refresh failed", { description: message })
        }
        // Keep the previously loaded assets (live or mock) rather than blanking the screen.
      } finally {
        setIsLoading(false)
        setIsRefreshing(false)
      }
    },
    [wantsLive, address, network, isOnline, settings.currency, settings.notificationsEnabled]
  )

  useEffect(() => {
    const minDelay = hasLoadedOnce.current ? 0 : DASHBOARD_INITIAL_LOAD_DELAY_MS
    hasLoadedOnce.current = true
    const timer = setTimeout(() => load(false), minDelay)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wantsLive, address, network, settings.currency])

  useEffect(() => {
    if (!wantsLive || !settings.autoRefresh) return
    const interval = setInterval(() => load(true), settings.autoRefreshIntervalMs)
    return () => clearInterval(interval)
  }, [wantsLive, settings.autoRefresh, settings.autoRefreshIntervalMs, load])

  const toggleFavorite = useCallback((assetId: string) => {
    setAssets((prev) => {
      const next = prev.map((asset) =>
        asset.id === assetId ? { ...asset, isFavorite: !asset.isFavorite } : asset
      )
      const favoriteIds = next.filter((asset) => asset.isFavorite).map((asset) => asset.id)
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds))
      return next
    })
  }, [])

  const refresh = useCallback(async () => {
    if (wantsLive) {
      await load(true)
      return
    }
    // Mock mode has no real data to refetch — simulate the round trip so
    // "Refresh Portfolio" still gives the user feedback that it ran.
    setIsRefreshing(true)
    await new Promise<void>((resolve) => setTimeout(resolve, DASHBOARD_REFRESH_DELAY_MS))
    setIsRefreshing(false)
  }, [wantsLive, load])

  const setSearchQuery = useCallback((value: string) => {
    setSearchQueryState(value)
    setCurrentPage(1)
  }, [])

  const setFilterKey = useCallback((key: AssetFilterKey) => {
    setFilterKeyState(key)
    setCurrentPage(1)
  }, [])

  const setSort = useCallback((key: AssetSortKey, direction: SortDirection) => {
    setSortKeyState(key)
    setSortDirection(direction)
    setCurrentPage(1)
  }, [])

  const summary = useMemo(() => calculatePortfolioSummary(assets), [assets])
  const allocation = useMemo(() => getAllocation(assets), [assets])
  const chartData = useMemo(
    () => generatePortfolioChartData(timeframe, summary.totalValue),
    [timeframe, summary.totalValue]
  )

  const filteredAssets = useMemo(() => {
    const filtered = filterAssets(assets, filterKey)
    const searched = searchAssets(filtered, searchQuery)
    return sortAssets(searched, sortKey, sortDirection)
  }, [assets, filterKey, searchQuery, sortKey, sortDirection])

  const hasActiveFilters = searchQuery.trim().length > 0 || filterKey !== "all"

  const resetFilters = useCallback(() => {
    setSearchQuery("")
    setFilterKey("all")
  }, [setSearchQuery, setFilterKey])

  return {
    assets,
    filteredAssets,
    summary,
    allocation,
    chartData,
    isLoading,
    isRefreshing,
    isLive,
    liveError,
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
  }
}

export type UsePortfolioReturn = ReturnType<typeof usePortfolio>
