import { formatEther } from "ethers"

import { createBrowserProvider, getInjectedProvider, isWalletInstalled } from "@/lib/blockchain/provider"
import { buildError, toWalletError } from "@/lib/blockchain/errors"

/** Prompts MetaMask's connect dialog and returns the authorized accounts. */
export async function requestAccounts(): Promise<string[]> {
  if (!isWalletInstalled()) throw buildError("not-installed")
  try {
    const provider = createBrowserProvider()
    const accounts = await provider.send("eth_requestAccounts", [])
    return accounts as string[]
  } catch (error) {
    throw toWalletError(error)
  }
}

/**
 * Reads already-authorized accounts without prompting the user. Used on
 * mount to silently restore a session for a wallet that's still connected,
 * instead of firing the connect popup unprompted.
 */
export async function getAuthorizedAccounts(): Promise<string[]> {
  const provider = getInjectedProvider()
  if (!provider) return []
  try {
    const accounts = await provider.request<string[]>({ method: "eth_accounts" })
    return accounts
  } catch {
    return []
  }
}

export async function getNativeBalance(address: string): Promise<string> {
  const provider = createBrowserProvider()
  const balanceWei = await provider.getBalance(address)
  return formatEther(balanceWei)
}

export function subscribeToAccountsChanged(listener: (accounts: string[]) => void): () => void {
  const provider = getInjectedProvider()
  if (!provider) return () => {}
  provider.on("accountsChanged", listener)
  return () => provider.removeListener("accountsChanged", listener)
}

export function subscribeToChainChanged(listener: (chainIdHex: string) => void): () => void {
  const provider = getInjectedProvider()
  if (!provider) return () => {}
  provider.on("chainChanged", listener)
  return () => provider.removeListener("chainChanged", listener)
}
