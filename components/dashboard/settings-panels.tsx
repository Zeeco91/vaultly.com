"use client"

import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { toast } from "sonner"
import { Laptop, Moon, Star, Sun, Trash2, Wallet } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { EmptyState } from "@/components/shared/empty-state"
import { TokenIcon } from "@/components/shared/token-icon"
import { SUPPORTED_NETWORKS } from "@/constants/networks"
import {
  FAVORITES_STORAGE_KEY,
  SETTINGS_STORAGE_KEY,
  WALLET_AUTO_CONNECT_STORAGE_KEY,
} from "@/constants/settings"
import { useMounted } from "@/hooks/use-mounted"
import { useSettings } from "@/hooks/use-settings"
import { useWallet } from "@/hooks/use-wallet"
import type { Asset } from "@/types/portfolio"
import type { SupportedCurrency } from "@/types/settings"
import { formatCurrency, shortenAddress } from "@/utils/format"
import { getAssetValue } from "@/utils/portfolio"

const CURRENCY_OPTIONS: SupportedCurrency[] = ["USD", "EUR", "GBP"]
const REFRESH_INTERVAL_OPTIONS = [
  { label: "30 seconds", value: 30_000 },
  { label: "1 minute", value: 60_000 },
  { label: "5 minutes", value: 300_000 },
]

export function AppearanceSettings() {
  const { theme, setTheme } = useTheme()
  const mounted = useMounted()
  const { settings, updateSettings } = useSettings()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Appearance</CardTitle>
        <CardDescription>Theme and currency preferences, persisted on this device.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Theme</p>
            <p className="text-xs text-muted-foreground">Choose light, dark, or match your system.</p>
          </div>
          <div className="flex gap-1.5">
            {(
              [
                { value: "light", icon: Sun, label: "Light" },
                { value: "dark", icon: Moon, label: "Dark" },
                { value: "system", icon: Laptop, label: "System" },
              ] as const
            ).map((option) => (
              <Button
                key={option.value}
                type="button"
                size="sm"
                variant="outline"
                aria-pressed={mounted && theme === option.value}
                className={
                  mounted && theme === option.value ? "border-primary bg-primary/10 text-primary" : ""
                }
                onClick={() => setTheme(option.value)}
              >
                <option.icon className="size-3.5" />
                {option.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Currency</p>
            <p className="text-xs text-muted-foreground">
              Applied to live wallet prices. Demo data always shows USD.
            </p>
          </div>
          <Select
            value={settings.currency}
            onValueChange={(value) => updateSettings({ currency: value as SupportedCurrency })}
          >
            <SelectTrigger className="w-32" aria-label="Currency">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CURRENCY_OPTIONS.map((currency) => (
                <SelectItem key={currency} value={currency}>
                  {currency}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}

export function PortfolioDataSettings() {
  const { settings, updateSettings } = useSettings()
  const { status, isUnsupportedNetwork } = useWallet()
  const canGoLive = status === "connected" && !isUnsupportedNetwork

  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio Data</CardTitle>
        <CardDescription>Control where dashboard data comes from and how often it refreshes.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Live Wallet Mode</p>
            <p className="text-xs text-muted-foreground">
              {canGoLive
                ? "Show real on-chain balances and live prices instead of the demo portfolio."
                : "Connect a wallet on a supported network to enable live data."}
            </p>
          </div>
          <Switch
            checked={settings.portfolioMode === "live"}
            disabled={!canGoLive}
            onCheckedChange={(checked) =>
              updateSettings({ portfolioMode: checked ? "live" : "mock" })
            }
            aria-label="Toggle live wallet mode"
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Auto Refresh</p>
            <p className="text-xs text-muted-foreground">Automatically re-fetch balances and prices.</p>
          </div>
          <Switch
            checked={settings.autoRefresh}
            onCheckedChange={(checked) => updateSettings({ autoRefresh: checked })}
            aria-label="Toggle auto refresh"
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Refresh Interval</p>
            <p className="text-xs text-muted-foreground">How often live data re-fetches when auto refresh is on.</p>
          </div>
          <Select
            value={String(settings.autoRefreshIntervalMs)}
            disabled={!settings.autoRefresh}
            onValueChange={(value) => updateSettings({ autoRefreshIntervalMs: Number(value) })}
          >
            <SelectTrigger className="w-36" aria-label="Refresh interval">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {REFRESH_INTERVAL_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={String(option.value)}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Notifications</p>
            <p className="text-xs text-muted-foreground">
              Show toast notifications for portfolio refreshes and exports.
            </p>
          </div>
          <Switch
            checked={settings.notificationsEnabled}
            onCheckedChange={(checked) => updateSettings({ notificationsEnabled: checked })}
            aria-label="Toggle notifications"
          />
        </div>
      </CardContent>
    </Card>
  )
}

export function NetworkSettings() {
  const { status, network, chainId, isUnsupportedNetwork, switchNetwork } = useWallet()
  const { settings, updateSettings } = useSettings()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Network</CardTitle>
        <CardDescription>Your default network and current wallet connection.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Default Network</p>
            <p className="text-xs text-muted-foreground">Used as the suggested network to switch to.</p>
          </div>
          <Select
            value={settings.defaultNetworkId}
            onValueChange={(value) => {
              if (value) updateSettings({ defaultNetworkId: value })
            }}
          >
            <SelectTrigger className="w-44" aria-label="Default network">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SUPPORTED_NETWORKS.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {option.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Current Connection</p>
            <p className="text-xs text-muted-foreground">
              {status === "connected"
                ? isUnsupportedNetwork
                  ? `Chain ID ${chainId} (unsupported)`
                  : network?.name
                : "No wallet connected"}
            </p>
          </div>
          {status === "connected" ? (
            <Badge variant={isUnsupportedNetwork ? "destructive" : "outline"}>
              {isUnsupportedNetwork ? "Unsupported" : "Connected"}
            </Badge>
          ) : null}
        </div>

        {status === "connected" ? (
          <div className="flex flex-wrap gap-2">
            {SUPPORTED_NETWORKS.map((option) => (
              <Button
                key={option.id}
                size="sm"
                variant="outline"
                disabled={network?.id === option.id}
                onClick={() => switchNetwork(option)}
              >
                {option.name}
              </Button>
            ))}
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}

interface FavoritesSettingsProps {
  favorites: Asset[]
  onToggleFavorite: (assetId: string) => void
}

export function FavoritesSettings({ favorites, onToggleFavorite }: FavoritesSettingsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Favorite Assets</CardTitle>
        <CardDescription>Pinned assets appear first in your asset table.</CardDescription>
      </CardHeader>
      <CardContent>
        {favorites.length === 0 ? (
          <EmptyState
            icon={Star}
            title="No favorites yet"
            description="Star assets from the dashboard to pin them here."
          />
        ) : (
          <ul className="space-y-2">
            {favorites.map((asset) => (
              <li
                key={asset.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2"
              >
                <div className="flex items-center gap-2.5">
                  <TokenIcon symbol={asset.symbol} color={asset.color} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{asset.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatCurrency(getAssetValue(asset))}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Remove ${asset.name} from favorites`}
                  onClick={() => onToggleFavorite(asset.id)}
                >
                  <Star className="size-4 fill-amber-400 text-amber-400" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}

export function DataAndWalletSettings() {
  const router = useRouter()
  const { status, address, disconnect } = useWallet()
  const { settings, updateSettings, resetSettings } = useSettings()

  function handleClearCache() {
    window.localStorage.removeItem(FAVORITES_STORAGE_KEY)
    window.localStorage.removeItem(SETTINGS_STORAGE_KEY)
    resetSettings()
    if (settings.notificationsEnabled) {
      toast.success("Local cache cleared", { description: "Favorites and preferences were reset to defaults." })
    }
  }

  function handleDisconnect() {
    disconnect()
    window.localStorage.removeItem(WALLET_AUTO_CONNECT_STORAGE_KEY)
    updateSettings({ portfolioMode: "mock" })
    router.push("/")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data &amp; Wallet</CardTitle>
        <CardDescription>Manage what&apos;s stored in this browser. Nothing here ever leaves your device.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-col gap-2 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Connected Wallet</p>
            <p className="font-mono text-xs text-muted-foreground">
              {status === "connected" && address ? shortenAddress(address) : "Not connected"}
            </p>
          </div>
          {status === "connected" ? (
            <Button variant="destructive" size="sm" className="gap-1.5" onClick={handleDisconnect}>
              <Wallet className="size-3.5" />
              Disconnect Wallet
            </Button>
          ) : null}
        </div>

        <div className="flex flex-col gap-2 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Clear Local Cache</p>
            <p className="text-xs text-muted-foreground">
              Resets favorites, theme, currency, and refresh preferences to defaults.
            </p>
          </div>
          <Button variant="outline" size="sm" className="gap-1.5" onClick={handleClearCache}>
            <Trash2 className="size-3.5" />
            Clear Cache
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
