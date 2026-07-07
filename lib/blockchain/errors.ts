import type { WalletError, WalletErrorCode } from "@/types/wallet"

/** Standard EIP-1193 / MetaMask provider error codes we handle explicitly. */
const USER_REJECTED = 4001
const UNAUTHORIZED = 4100
const CHAIN_NOT_ADDED = 4902
const REQUEST_ALREADY_PENDING = -32002

interface ProviderErrorLike {
  code?: number
  message?: string
}

function isProviderErrorLike(error: unknown): error is ProviderErrorLike {
  return typeof error === "object" && error !== null && ("code" in error || "message" in error)
}

const FRIENDLY_MESSAGES: Record<WalletErrorCode, string> = {
  "not-installed": "MetaMask isn't installed. Install the browser extension to connect a wallet.",
  rejected: "Connection request was rejected. Approve the request in MetaMask to continue.",
  "already-processing": "A connection request is already open in MetaMask. Check your extension.",
  unauthorized: "MetaMask hasn't authorized this site yet. Unlock your wallet and try again.",
  "unsupported-network": "This network isn't supported yet. Switch to a supported network.",
  "switch-failed": "Couldn't switch networks. Please switch manually inside MetaMask.",
  unknown: "Something went wrong while talking to your wallet. Please try again.",
}

export function toWalletError(error: unknown): WalletError {
  if (isProviderErrorLike(error)) {
    if (error.code === USER_REJECTED) return buildError("rejected")
    if (error.code === REQUEST_ALREADY_PENDING) return buildError("already-processing")
    if (error.code === UNAUTHORIZED) return buildError("unauthorized")
    if (error.code === CHAIN_NOT_ADDED) return buildError("switch-failed")
  }
  return buildError("unknown")
}

export function buildError(code: WalletErrorCode): WalletError {
  return { code, message: FRIENDLY_MESSAGES[code] }
}

export { CHAIN_NOT_ADDED }
