import type { LucideIcon } from "lucide-react"

export type AssetCategory = "layer1" | "defi" | "stablecoin"

export interface Asset {
  id: string
  name: string
  symbol: string
  category: AssetCategory
  color: string
  price: number
  avgBuyPrice: number
  change24h: number
  change7d: number
  balance: number
  marketCap: number
  volume24h: number
  isFavorite: boolean
}

export interface PortfolioSummary {
  totalValue: number
  change24hValue: number
  change24hPercent: number
  profitLossValue: number
  profitLossPercent: number
  assetCount: number
}

export type ChartTimeframe = "7D" | "30D" | "90D" | "1Y"

export interface ChartPoint {
  date: string
  value: number
}

export interface AllocationSlice {
  id: string
  name: string
  symbol: string
  value: number
  percentage: number
  color: string
}

export type AssetSortKey =
  | "name"
  | "price"
  | "balance"
  | "value"
  | "change24h"
  | "marketCap"

export type SortDirection = "asc" | "desc"

export type AssetFilterKey =
  | "all"
  | "favorites"
  | "gainers"
  | "losers"
  | "stablecoins"
  | "layer1"
  | "defi"

export interface AssetFilterOption {
  key: AssetFilterKey
  label: string
}

export type NotificationType = "success" | "info" | "warning" | "error"

export interface NotificationItem {
  id: string
  type: NotificationType
  title: string
  description: string
  timestamp: string
  read: boolean
}

export interface SidebarNavItem {
  label: string
  href: string
  icon: LucideIcon
  disabled?: boolean
}

export interface StatCardData {
  label: string
  value: number
  format: "currency" | "percentage" | "number"
  changePercent?: number
  icon: LucideIcon
}
