"use client"

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"
import { toast } from "sonner"

import { buildError, toWalletError } from "@/lib/blockchain/errors"
import { getCurrentChainId, resolveNetwork, switchToNetwork } from "@/lib/blockchain/network"
import { isWalletInstalled } from "@/lib/blockchain/provider"
import {
  getAuthorizedAccounts,
  getNativeBalance,
  requestAccounts,
  subscribeToAccountsChanged,
  subscribeToChainChanged,
} from "@/lib/blockchain/wallet"
import { WALLET_AUTO_CONNECT_STORAGE_KEY } from "@/constants/settings"
import type { NetworkConfig } from "@/types/network"
import type { WalletState } from "@/types/wallet"

const noopSubscribe = () => () => {}

const INITIAL_STATE: WalletState = {
  status: "disconnected",
  address: null,
  chainId: null,
  network: null,
  isUnsupportedNetwork: false,
  nativeBalance: null,
  connectedAt: null,
  error: null,
}

export interface WalletContextValue extends WalletState {
  isInstalled: boolean
  connect: () => Promise<boolean>
  disconnect: () => void
  switchNetwork: (network: NetworkConfig) => Promise<void>
  refreshBalance: () => Promise<void>
}

export const WalletContext = createContext<WalletContextValue | null>(null)

export function WalletProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WalletState>(INITIAL_STATE)
  // Server snapshot is always false so hydration matches; the client
  // snapshot reads window.ethereum directly once mounted in the browser.
  const isInstalled = useSyncExternalStore(noopSubscribe, isWalletInstalled, () => false)
  // Avoids showing a "network changed" toast for the chainChanged event that
  // fires as a side effect of our own connect()/switchNetwork() calls.
  const isInternalChainUpdate = useRef(false)

  const applyAccountAndChain = useCallback(async (address: string) => {
    const chainId = await getCurrentChainId()
    const network = resolveNetwork(chainId)
    let nativeBalance: string | null = null
    try {
      nativeBalance = await getNativeBalance(address)
    } catch {
      nativeBalance = null
    }

    setState({
      status: "connected",
      address,
      chainId,
      network,
      isUnsupportedNetwork: network === null,
      nativeBalance,
      connectedAt: new Date().toISOString(),
      error: null,
    })
  }, [])

  const connect = useCallback(async (): Promise<boolean> => {
    if (!isWalletInstalled()) {
      const error = buildError("not-installed")
      setState((prev) => ({ ...prev, status: "error", error }))
      toast.error("MetaMask not found", { description: error.message })
      return false
    }

    setState((prev) => ({ ...prev, status: "connecting", error: null }))
    try {
      const accounts = await requestAccounts()
      if (accounts.length === 0) throw buildError("unauthorized")

      isInternalChainUpdate.current = true
      await applyAccountAndChain(accounts[0])
      window.localStorage.setItem(WALLET_AUTO_CONNECT_STORAGE_KEY, "true")
      toast.success("Wallet connected", {
        description: `Connected as ${accounts[0].slice(0, 6)}...${accounts[0].slice(-4)}`,
      })
      return true
    } catch (error) {
      const walletError = toWalletError(error)
      setState((prev) => ({ ...prev, status: "error", error: walletError }))
      toast.error("Couldn't connect wallet", { description: walletError.message })
      return false
    }
  }, [applyAccountAndChain])

  const disconnect = useCallback(() => {
    setState(INITIAL_STATE)
    window.localStorage.removeItem(WALLET_AUTO_CONNECT_STORAGE_KEY)
    toast.success("Wallet disconnected")
  }, [])

  const switchNetwork = useCallback(
    async (network: NetworkConfig) => {
      try {
        isInternalChainUpdate.current = true
        await switchToNetwork(network)
        if (state.address) await applyAccountAndChain(state.address)
      } catch (error) {
        const walletError = toWalletError(error)
        toast.error("Couldn't switch network", { description: walletError.message })
      }
    },
    [applyAccountAndChain, state.address]
  )

  const refreshBalance = useCallback(async () => {
    if (!state.address) return
    try {
      const nativeBalance = await getNativeBalance(state.address)
      setState((prev) => ({ ...prev, nativeBalance }))
    } catch {
      // Balance refresh failing silently just means the header keeps showing the last known value.
    }
  }, [state.address])

  // Silently restore a session on mount if the wallet is still authorized
  // and the user previously connected — never prompts eth_requestAccounts.
  useEffect(() => {
    if (!isWalletInstalled()) return
    const hadSession = window.localStorage.getItem(WALLET_AUTO_CONNECT_STORAGE_KEY) === "true"
    if (!hadSession) return

    getAuthorizedAccounts().then((accounts) => {
      if (accounts.length > 0) {
        applyAccountAndChain(accounts[0]).catch(() => {
          window.localStorage.removeItem(WALLET_AUTO_CONNECT_STORAGE_KEY)
        })
      }
    })
  }, [applyAccountAndChain])

  useEffect(() => {
    const unsubscribeAccounts = subscribeToAccountsChanged((accounts) => {
      if (accounts.length === 0) {
        disconnect()
        return
      }
      applyAccountAndChain(accounts[0])
    })

    const unsubscribeChain = subscribeToChainChanged((chainIdHex) => {
      const chainId = Number.parseInt(chainIdHex, 16)
      const network = resolveNetwork(chainId)

      if (!isInternalChainUpdate.current) {
        toast.info(network ? `Switched to ${network.name}` : "Switched to an unsupported network")
      }
      isInternalChainUpdate.current = false

      setState((prev) =>
        prev.status === "connected"
          ? { ...prev, chainId, network, isUnsupportedNetwork: network === null }
          : prev
      )
    })

    return () => {
      unsubscribeAccounts()
      unsubscribeChain()
    }
  }, [applyAccountAndChain, disconnect])

  const value = useMemo<WalletContextValue>(
    () => ({
      ...state,
      isInstalled,
      connect,
      disconnect,
      switchNetwork,
      refreshBalance,
    }),
    [state, isInstalled, connect, disconnect, switchNetwork, refreshBalance]
  )

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
}
