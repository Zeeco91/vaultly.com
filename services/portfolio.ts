import { getNativeBalance } from "@/lib/blockchain/wallet"
import { getWalletTokenBalances } from "@/lib/blockchain/tokens"
import { fetchMarketData, type CoinGeckoMarketCoin } from "@/services/coingecko"
import type { NetworkConfig } from "@/types/network"
import type { Asset } from "@/types/portfolio"

const TOKEN_COLOR_FALLBACK = "from-slate-400 to-slate-500"

function toAsset(
  id: string,
  symbol: string,
  name: string,
  balance: number,
  category: Asset["category"],
  color: string,
  market: CoinGeckoMarketCoin | undefined
): Asset {
  const price = market?.current_price ?? 0
  return {
    id,
    name,
    symbol: symbol.toUpperCase(),
    category,
    color,
    price,
    // Cost basis isn't derivable from an on-chain balance alone (it would
    // require indexing every historical transfer). Defaulting to the
    // current price keeps profit/loss at 0 instead of fabricating a gain.
    avgBuyPrice: price,
    change24h: market?.price_change_percentage_24h_in_currency ?? 0,
    change7d: market?.price_change_percentage_7d_in_currency ?? 0,
    balance,
    marketCap: market?.market_cap ?? 0,
    volume24h: market?.total_volume ?? 0,
    isFavorite: false,
  }
}

/**
 * Builds a live Asset[] for a connected wallet: reads the native balance and
 * every tracked ERC-20 balance on-chain, then enriches them with live
 * CoinGecko prices in a single batched request. Zero-balance holdings are
 * never included — this only ever reflects what the wallet actually holds.
 */
export async function buildLivePortfolio(
  address: string,
  network: NetworkConfig,
  vsCurrency = "usd"
): Promise<Asset[]> {
  const [nativeBalanceStr, tokenBalances] = await Promise.all([
    getNativeBalance(address),
    getWalletTokenBalances(address, network.id),
  ])

  const nativeBalance = Number.parseFloat(nativeBalanceStr)
  const coingeckoIds = [network.coingeckoNativeId, ...tokenBalances.map((t) => t.token.coingeckoId)]
  const marketData = await fetchMarketData(coingeckoIds, vsCurrency)
  const marketById = new Map(marketData.map((coin) => [coin.id, coin]))

  const assets: Asset[] = []

  if (nativeBalance > 0) {
    assets.push(
      toAsset(
        network.coingeckoNativeId,
        network.nativeCurrency.symbol,
        network.nativeCurrency.name,
        nativeBalance,
        "layer1",
        "from-indigo-400 to-violet-600",
        marketById.get(network.coingeckoNativeId)
      )
    )
  }

  for (const { token, balance } of tokenBalances) {
    assets.push(
      toAsset(
        token.coingeckoId,
        token.symbol,
        token.name,
        balance,
        token.category,
        token.color || TOKEN_COLOR_FALLBACK,
        marketById.get(token.coingeckoId)
      )
    )
  }

  return assets
}
