export const COINGECKO_BASE_URL = "https://api.coingecko.com/api/v3"

/** CoinGecko's public tier is rate-limited; polling much faster just burns the quota. */
export const PRICE_REFRESH_INTERVAL_MS = 60_000
export const PRICE_CACHE_TTL_MS = 45_000

export const ETHERSCAN_V2_BASE_URL = "https://api.etherscan.io/v2/api"
export const TRANSACTIONS_PAGE_SIZE = 25

export const WALLET_BALANCE_REFRESH_INTERVAL_MS = 60_000
