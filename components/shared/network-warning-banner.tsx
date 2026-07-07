"use client"

import { TriangleAlert } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SUPPORTED_NETWORKS } from "@/constants/networks"
import { useWallet } from "@/hooks/use-wallet"

const FALLBACK_NETWORK = SUPPORTED_NETWORKS[0]

/** Shown when a connected wallet is on a chain the app doesn't track balances/prices for. */
export function NetworkWarningBanner() {
  const { status, isUnsupportedNetwork, chainId, switchNetwork } = useWallet()

  if (status !== "connected" || !isUnsupportedNetwork) return null

  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center gap-2 border-b border-destructive/30 bg-destructive/10 px-4 py-2.5 text-center sm:flex-row"
    >
      <p className="flex items-center gap-2 text-xs font-medium text-destructive">
        <TriangleAlert className="size-3.5 shrink-0" />
        {chainId ? `Chain ID ${chainId} isn't supported.` : "Unsupported network."} Switch to see
        your live portfolio.
      </p>
      <Button
        size="sm"
        variant="destructive"
        className="h-7 text-xs"
        onClick={() => switchNetwork(FALLBACK_NETWORK)}
      >
        Switch to {FALLBACK_NETWORK.name}
      </Button>
    </div>
  )
}
