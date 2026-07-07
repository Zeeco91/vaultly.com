import { getInjectedProvider } from "@/lib/blockchain/provider"
import { CHAIN_NOT_ADDED, buildError, toWalletError } from "@/lib/blockchain/errors"
import { getNetworkByChainId } from "@/constants/networks"
import type { NetworkConfig } from "@/types/network"
import type { WalletError } from "@/types/wallet"

/** Reads the currently connected chain id (as a decimal number) from the injected provider. */
export async function getCurrentChainId(): Promise<number> {
  const provider = getInjectedProvider()
  if (!provider) throw buildError("not-installed")
  const chainIdHex = await provider.request<string>({ method: "eth_chainId" })
  return Number.parseInt(chainIdHex, 16)
}

/**
 * Requests MetaMask switch to `network`. Falls back to `wallet_addEthereumChain`
 * when the chain isn't recognized yet (error 4902), then retries the switch.
 */
export async function switchToNetwork(network: NetworkConfig): Promise<void> {
  const provider = getInjectedProvider()
  if (!provider) throw buildError("not-installed")

  try {
    await provider.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: network.chainIdHex }],
    })
  } catch (error) {
    const providerError = error as { code?: number }
    if (providerError.code === CHAIN_NOT_ADDED) {
      await addNetwork(network)
      return
    }
    throw toWalletError(error)
  }
}

async function addNetwork(network: NetworkConfig): Promise<void> {
  const provider = getInjectedProvider()
  if (!provider) throw buildError("not-installed")

  try {
    await provider.request({
      method: "wallet_addEthereumChain",
      params: [
        {
          chainId: network.chainIdHex,
          chainName: network.name,
          nativeCurrency: network.nativeCurrency,
          rpcUrls: network.rpcUrls,
          blockExplorerUrls: network.blockExplorerUrls,
        },
      ],
    })
  } catch (error) {
    throw toWalletError(error)
  }
}

export function resolveNetwork(chainId: number): NetworkConfig | null {
  return getNetworkByChainId(chainId)
}

export type { WalletError }
