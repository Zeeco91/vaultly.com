"use client"

import { useRouter } from "next/navigation"
import { Loader2, Wallet } from "lucide-react"
import type { VariantProps } from "class-variance-authority"

import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useSettings } from "@/hooks/use-settings"
import { useWallet } from "@/hooks/use-wallet"

interface ConnectWalletButtonProps extends VariantProps<typeof buttonVariants> {
  className?: string
}

const METAMASK_INSTALL_URL = "https://metamask.io/download/"

/**
 * "Connect Wallet" call to action shared across the navbar, hero, and CTA
 * sections. Detects MetaMask, requests account access, switches the
 * dashboard into live data mode on success, and routes in. If MetaMask
 * isn't installed it opens the install page instead of failing silently.
 */
export function ConnectWalletButton({
  size = "lg",
  variant = "default",
  className,
}: ConnectWalletButtonProps) {
  const router = useRouter()
  const { connect, isInstalled, status } = useWallet()
  const { updateSettings } = useSettings()
  const isConnecting = status === "connecting"

  async function handleConnect() {
    if (!isInstalled) {
      window.open(METAMASK_INSTALL_URL, "_blank", "noopener,noreferrer")
      return
    }

    const connected = await connect()
    if (connected) {
      updateSettings({ portfolioMode: "live" })
      router.push("/dashboard")
    }
  }

  return (
    <Button
      size={size}
      variant={variant}
      className={cn("gap-2", className)}
      onClick={handleConnect}
      disabled={isConnecting}
    >
      {isConnecting ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Wallet className="size-4" />
      )}
      {isConnecting ? "Connecting..." : isInstalled ? "Connect Wallet" : "Install MetaMask"}
    </Button>
  )
}
