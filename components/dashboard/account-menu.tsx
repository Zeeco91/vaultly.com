"use client"

import { useRouter } from "next/navigation"
import { Settings, Wallet } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ConnectWalletButton } from "@/components/shared/connect-wallet-button"
import { WalletAvatar } from "@/components/shared/wallet-avatar"
import { NotificationsMenu } from "@/components/dashboard/notifications-menu"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { MOCK_NOTIFICATIONS } from "@/lib/mock/portfolio-data"
import { useSettings } from "@/hooks/use-settings"
import { useWallet } from "@/hooks/use-wallet"
import { shortenAddress } from "@/utils/format"

/**
 * The right-hand cluster shared by every dashboard-shell header: portfolio
 * mode badge, notifications, theme toggle, and either the connect button or
 * the connected-wallet account dropdown.
 */
export function AccountMenu() {
  const router = useRouter()
  const { status, address, network, disconnect } = useWallet()
  const { settings, updateSettings } = useSettings()
  const isConnected = status === "connected" && address

  function handleDisconnect() {
    disconnect()
    updateSettings({ portfolioMode: "mock" })
    router.push("/")
  }

  return (
    <div className="ml-auto flex items-center gap-1.5">
      <Badge variant="outline" className="hidden gap-1.5 text-muted-foreground sm:inline-flex">
        <span
          className={`size-1.5 rounded-full ${
            settings.portfolioMode === "live" && isConnected ? "bg-brand-emerald" : "bg-amber-500"
          }`}
          aria-hidden="true"
        />
        {settings.portfolioMode === "live" && isConnected ? "Live Wallet" : "Demo Portfolio"}
      </Badge>

      <NotificationsMenu notifications={MOCK_NOTIFICATIONS} />
      <ThemeToggle />

      {isConnected ? (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" className="gap-2 pl-1.5" aria-label="Account menu">
                <WalletAvatar address={address} />
                <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
                  {shortenAddress(address)}
                </span>
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-56">
            <div className="space-y-0.5 px-1.5 py-1">
              <p className="text-sm font-medium text-foreground">Connected Wallet</p>
              <p className="font-mono text-xs text-muted-foreground">{shortenAddress(address)}</p>
              <p className="text-xs text-muted-foreground">{network?.name ?? "Unsupported network"}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/settings")}>
              <Settings className="size-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onClick={handleDisconnect}>
              <Wallet className="size-4" />
              Disconnect
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <ConnectWalletButton size="sm" variant="outline" />
      )}
    </div>
  )
}
