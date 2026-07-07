import {
  ArrowLeftRight,
  BarChart3,
  LayoutDashboard,
  LogOut,
  Settings,
  Wallet,
} from "lucide-react"

import type {
  AssetFilterOption,
  ChartTimeframe,
  SidebarNavItem,
} from "@/types/portfolio"

export const SIDEBAR_NAV_ITEMS: SidebarNavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Assets", href: "/assets", icon: Wallet },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Transactions", href: "/transactions", icon: ArrowLeftRight },
  { label: "Settings", href: "/settings", icon: Settings },
]

export const SIDEBAR_LOGOUT_ITEM: SidebarNavItem = {
  label: "Logout",
  href: "#",
  icon: LogOut,
}

export const CHART_TIMEFRAMES: ChartTimeframe[] = ["7D", "30D", "90D", "1Y"]

export const ASSET_FILTER_OPTIONS: AssetFilterOption[] = [
  { key: "all", label: "All Assets" },
  { key: "favorites", label: "Favorites" },
  { key: "gainers", label: "Highest Gain" },
  { key: "losers", label: "Highest Loss" },
  { key: "layer1", label: "Layer 1" },
  { key: "defi", label: "DeFi Tokens" },
  { key: "stablecoins", label: "Stablecoins" },
]

export const ASSET_SORT_OPTIONS: { key: string; label: string }[] = [
  { key: "value-desc", label: "Value: High to Low" },
  { key: "value-asc", label: "Value: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "price-asc", label: "Price: Low to High" },
  { key: "change24h-desc", label: "24h Change: High to Low" },
  { key: "change24h-asc", label: "24h Change: Low to High" },
  { key: "name-asc", label: "Name: A to Z" },
  { key: "name-desc", label: "Name: Z to A" },
]

export const ASSETS_PER_PAGE = 6

export const DASHBOARD_REFRESH_DELAY_MS = 900
export const DASHBOARD_INITIAL_LOAD_DELAY_MS = 1100

/** Mock connected wallet shown in the header until real wallet auth lands. */
export const MOCK_WALLET_ADDRESS = "0x7A3fC29B1D8e4F2a9C6b0E5D3F8a1B4C7D9E2F60"
export const MOCK_WALLET_NETWORK = "Ethereum Mainnet"
