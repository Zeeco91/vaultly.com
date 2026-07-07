export type PortfolioMode = "mock" | "live"

export type SupportedCurrency = "USD" | "EUR" | "GBP"

export interface AppSettings {
  currency: SupportedCurrency
  autoRefresh: boolean
  autoRefreshIntervalMs: number
  notificationsEnabled: boolean
  defaultNetworkId: string
  portfolioMode: PortfolioMode
}
