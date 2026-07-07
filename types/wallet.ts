import type { NetworkConfig } from "@/types/network"

export type WalletStatus = "disconnected" | "connecting" | "connected" | "error"

export type WalletErrorCode =
  | "not-installed"
  | "rejected"
  | "already-processing"
  | "unauthorized"
  | "unsupported-network"
  | "switch-failed"
  | "unknown"

export interface WalletError {
  code: WalletErrorCode
  message: string
}

export interface WalletState {
  status: WalletStatus
  address: string | null
  chainId: number | null
  /** Resolved config for chainId when it's one of our supported networks, otherwise null. */
  network: NetworkConfig | null
  /** True once we know the chain but it isn't in SUPPORTED_NETWORKS. */
  isUnsupportedNetwork: boolean
  nativeBalance: string | null
  connectedAt: string | null
  error: WalletError | null
}
