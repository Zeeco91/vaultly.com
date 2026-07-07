import type { NetworkConfig, NetworkId } from "@/types/network"

/**
 * Chains the app actively supports for balance/price/transaction lookups.
 * `rpcUrls` are only used as a fallback for `wallet_addEthereumChain` when
 * MetaMask doesn't already recognize the chain — the primary read path
 * always goes through the injected `window.ethereum` provider.
 */
export const SUPPORTED_NETWORKS: NetworkConfig[] = [
  {
    id: "ethereum",
    name: "Ethereum Mainnet",
    chainIdHex: "0x1",
    chainId: 1,
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
    rpcUrls: ["https://ethereum-rpc.publicnode.com"],
    blockExplorerUrls: ["https://etherscan.io"],
    coingeckoNativeId: "ethereum",
    coingeckoPlatformId: "ethereum",
  },
  {
    id: "bnb",
    name: "BNB Smart Chain",
    chainIdHex: "0x38",
    chainId: 56,
    nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 },
    rpcUrls: ["https://bsc-rpc.publicnode.com"],
    blockExplorerUrls: ["https://bscscan.com"],
    coingeckoNativeId: "binancecoin",
    coingeckoPlatformId: "binance-smart-chain",
  },
  {
    id: "polygon",
    name: "Polygon",
    chainIdHex: "0x89",
    chainId: 137,
    nativeCurrency: { name: "POL", symbol: "POL", decimals: 18 },
    rpcUrls: ["https://polygon-bor-rpc.publicnode.com"],
    blockExplorerUrls: ["https://polygonscan.com"],
    coingeckoNativeId: "matic-network",
    coingeckoPlatformId: "polygon-pos",
  },
  {
    id: "arbitrum",
    name: "Arbitrum One",
    chainIdHex: "0xa4b1",
    chainId: 42161,
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
    rpcUrls: ["https://arbitrum-one-rpc.publicnode.com"],
    blockExplorerUrls: ["https://arbiscan.io"],
    coingeckoNativeId: "ethereum",
    coingeckoPlatformId: "arbitrum-one",
  },
  {
    id: "optimism",
    name: "Optimism",
    chainIdHex: "0xa",
    chainId: 10,
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
    rpcUrls: ["https://optimism-rpc.publicnode.com"],
    blockExplorerUrls: ["https://optimistic.etherscan.io"],
    coingeckoNativeId: "ethereum",
    coingeckoPlatformId: "optimistic-ethereum",
  },
  {
    id: "avalanche",
    name: "Avalanche C-Chain",
    chainIdHex: "0xa86a",
    chainId: 43114,
    nativeCurrency: { name: "Avalanche", symbol: "AVAX", decimals: 18 },
    rpcUrls: ["https://avalanche-c-chain-rpc.publicnode.com"],
    blockExplorerUrls: ["https://snowtrace.io"],
    coingeckoNativeId: "avalanche-2",
    coingeckoPlatformId: "avalanche",
  },
  {
    id: "base",
    name: "Base",
    chainIdHex: "0x2105",
    chainId: 8453,
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
    rpcUrls: ["https://base-rpc.publicnode.com"],
    blockExplorerUrls: ["https://basescan.org"],
    coingeckoNativeId: "ethereum",
    coingeckoPlatformId: "base",
  },
]

export const DEFAULT_NETWORK_ID: NetworkId = "ethereum"

export function getNetworkByChainId(chainId: number): NetworkConfig | null {
  return SUPPORTED_NETWORKS.find((network) => network.chainId === chainId) ?? null
}

export function getNetworkById(id: string): NetworkConfig | null {
  return SUPPORTED_NETWORKS.find((network) => network.id === id) ?? null
}
