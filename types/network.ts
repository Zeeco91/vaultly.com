/** Internal short id used across UI components (matches NetworkLogo's style map). */
export type NetworkId =
  | "ethereum"
  | "bnb"
  | "polygon"
  | "arbitrum"
  | "optimism"
  | "avalanche"
  | "base"

export interface NativeCurrency {
  name: string
  symbol: string
  decimals: number
}

export interface NetworkConfig {
  id: NetworkId
  name: string
  /** Hex-encoded chain id, e.g. "0x1", as required by EIP-3085/3326 wallet RPC calls. */
  chainIdHex: string
  chainId: number
  nativeCurrency: NativeCurrency
  rpcUrls: string[]
  blockExplorerUrls: string[]
  /** CoinGecko coin id for the native currency's price lookup. */
  coingeckoNativeId: string
  /** CoinGecko "asset platform" id, used for token contract price lookups on this chain. */
  coingeckoPlatformId: string
}
