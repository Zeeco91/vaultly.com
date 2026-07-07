export type TransactionType =
  | "incoming"
  | "outgoing"
  | "swap"
  | "approval"
  | "stake"
  | "unstake"
  | "liquidity-add"
  | "liquidity-remove"
  | "bridge"
  | "mint"
  | "burn"
  | "contract-interaction"

export type TransactionStatus = "success" | "failed" | "pending"

export interface Transaction {
  hash: string
  networkId: string
  blockNumber: number
  timestamp: number
  type: TransactionType
  status: TransactionStatus
  from: string
  to: string
  amount: number
  tokenSymbol: string
  feeNative: number
  feeSymbol: string
}

export type TransactionFilterKey = "all" | TransactionType

export interface TransactionSource {
  kind: "live" | "mock"
  /** Populated when kind is "live" but the request failed or was skipped. */
  unavailableReason?: string
}
