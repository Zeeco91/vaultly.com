import type { AppSettings } from "@/types/settings"
import { DEFAULT_NETWORK_ID } from "@/constants/networks"

export const SETTINGS_STORAGE_KEY = "defi-portfolio:settings"
export const FAVORITES_STORAGE_KEY = "defi-portfolio:favorites"
export const WALLET_AUTO_CONNECT_STORAGE_KEY = "defi-portfolio:wallet-auto-connect"

export const CURRENCY_SYMBOLS: Record<AppSettings["currency"], string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
}

export const DEFAULT_SETTINGS: AppSettings = {
  currency: "USD",
  autoRefresh: true,
  autoRefreshIntervalMs: 60_000,
  notificationsEnabled: true,
  defaultNetworkId: DEFAULT_NETWORK_ID,
  portfolioMode: "mock",
}
