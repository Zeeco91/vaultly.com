import type { AssetCategory } from "@/types/portfolio"

export interface TrackedToken {
  address: string
  symbol: string
  name: string
  decimals: number
  coingeckoId: string
  category: AssetCategory
  color: string
}

/**
 * Curated ERC-20 tokens the app checks balances for, keyed by our internal
 * NetworkId. Only Ethereum mainnet is populated with contract addresses —
 * this list trades coverage for correctness, since a wrong contract address
 * would silently show a fabricated balance. Other supported networks still
 * get full native-currency tracking (see lib/blockchain/tokens.ts); add
 * verified contract addresses here to extend ERC-20 discovery to them.
 */
export const TRACKED_TOKENS: Record<string, TrackedToken[]> = {
  ethereum: [
    {
      address: "0xA0b86991c6218b36c1D19D4a2e9Eb0cE3606eB48",
      symbol: "USDC",
      name: "USD Coin",
      decimals: 6,
      coingeckoId: "usd-coin",
      category: "stablecoin",
      color: "from-blue-400 to-blue-600",
    },
    {
      address: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
      symbol: "USDT",
      name: "Tether",
      decimals: 6,
      coingeckoId: "tether",
      category: "stablecoin",
      color: "from-emerald-400 to-teal-600",
    },
    {
      address: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
      symbol: "DAI",
      name: "Dai",
      decimals: 18,
      coingeckoId: "dai",
      category: "stablecoin",
      color: "from-yellow-400 to-orange-500",
    },
    {
      address: "0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599",
      symbol: "WBTC",
      name: "Wrapped Bitcoin",
      decimals: 8,
      coingeckoId: "wrapped-bitcoin",
      category: "layer1",
      color: "from-orange-400 to-amber-600",
    },
    {
      address: "0x514910771AF9Ca656af840dff83E8264EcF986CA",
      symbol: "LINK",
      name: "Chainlink",
      decimals: 18,
      coingeckoId: "chainlink",
      category: "defi",
      color: "from-sky-400 to-blue-600",
    },
    {
      address: "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984",
      symbol: "UNI",
      name: "Uniswap",
      decimals: 18,
      coingeckoId: "uniswap",
      category: "defi",
      color: "from-pink-400 to-rose-600",
    },
    {
      address: "0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9",
      symbol: "AAVE",
      name: "Aave",
      decimals: 18,
      coingeckoId: "aave",
      category: "defi",
      color: "from-violet-400 to-indigo-600",
    },
  ],
}

export function getTrackedTokens(networkId: string): TrackedToken[] {
  return TRACKED_TOKENS[networkId] ?? []
}
