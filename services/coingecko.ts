import { COINGECKO_BASE_URL, PRICE_CACHE_TTL_MS } from "@/constants/api"

export interface CoinGeckoMarketCoin {
  id: string
  symbol: string
  name: string
  current_price: number
  market_cap: number
  total_volume: number
  price_change_percentage_24h_in_currency: number | null
  price_change_percentage_7d_in_currency: number | null
}

export class CoinGeckoError extends Error {
  constructor(
    message: string,
    public readonly isRateLimited = false
  ) {
    super(message)
    this.name = "CoinGeckoError"
  }
}

interface CacheEntry {
  fetchedAt: number
  data: CoinGeckoMarketCoin[]
}

const marketsCache = new Map<string, CacheEntry>()

function cacheKey(ids: string[], vsCurrency: string): string {
  return `${vsCurrency}:${[...ids].sort().join(",")}`
}

/**
 * Fetches live market data (price, 24h/7d change, market cap, volume) for a
 * batch of CoinGecko coin ids in one request. Responses are cached for
 * PRICE_CACHE_TTL_MS so a manual refresh right after an auto-refresh, or a
 * re-render, doesn't burn through CoinGecko's public rate limit.
 */
export async function fetchMarketData(
  ids: string[],
  vsCurrency = "usd"
): Promise<CoinGeckoMarketCoin[]> {
  if (ids.length === 0) return []

  const key = cacheKey(ids, vsCurrency)
  const cached = marketsCache.get(key)
  if (cached && Date.now() - cached.fetchedAt < PRICE_CACHE_TTL_MS) {
    return cached.data
  }

  const url = new URL(`${COINGECKO_BASE_URL}/coins/markets`)
  url.searchParams.set("vs_currency", vsCurrency)
  url.searchParams.set("ids", ids.join(","))
  url.searchParams.set("price_change_percentage", "7d")

  let response: Response
  try {
    response = await fetch(url.toString())
  } catch {
    throw new CoinGeckoError("Unable to reach CoinGecko. Check your internet connection.")
  }

  if (response.status === 429) {
    throw new CoinGeckoError("CoinGecko rate limit reached. Showing cached prices for now.", true)
  }
  if (!response.ok) {
    throw new CoinGeckoError(`CoinGecko request failed with status ${response.status}.`)
  }

  const data = (await response.json()) as CoinGeckoMarketCoin[]
  marketsCache.set(key, { fetchedAt: Date.now(), data })
  return data
}

/** Returns the last successfully cached market data for `ids`, regardless of TTL — used as a fallback on error. */
export function getCachedMarketData(ids: string[], vsCurrency = "usd"): CoinGeckoMarketCoin[] | null {
  return marketsCache.get(cacheKey(ids, vsCurrency))?.data ?? null
}
