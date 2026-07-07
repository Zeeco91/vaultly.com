"use client"

import { Download, LineChart, RefreshCw, Wallet } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { exportAssetsToCsv } from "@/lib/csv-export"
import { cn } from "@/lib/utils"
import { useSettings } from "@/hooks/use-settings"
import { useWallet } from "@/hooks/use-wallet"
import type { Asset } from "@/types/portfolio"

interface QuickActionsProps {
  assets: Asset[]
  isRefreshing: boolean
  onRefresh: () => Promise<void>
}

export function QuickActions({ assets, isRefreshing, onRefresh }: QuickActionsProps) {
  const { status, connect } = useWallet()
  const { settings, updateSettings } = useSettings()

  async function handleConnect() {
    if (status === "connected") {
      if (settings.notificationsEnabled) {
        toast.info("Wallet already connected", {
          description: "This dashboard is showing your live on-chain balances.",
        })
      }
      return
    }
    const connected = await connect()
    if (connected) updateSettings({ portfolioMode: "live" })
  }

  async function handleRefresh() {
    await onRefresh()
    if (settings.notificationsEnabled) {
      toast.success("Portfolio refreshed", {
        description: "Balances and prices are up to date.",
      })
    }
  }

  function handleExport() {
    exportAssetsToCsv(assets)
    if (settings.notificationsEnabled) {
      toast.success("Portfolio exported", {
        description: "Your CSV download has started.",
      })
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-2.5 xl:grid-cols-1">
        <Button
          variant="outline"
          className="justify-start gap-2.5"
          onClick={handleRefresh}
          disabled={isRefreshing}
        >
          <RefreshCw className={cn("size-4", isRefreshing && "animate-spin")} />
          Refresh Portfolio
        </Button>
        <Button
          variant="outline"
          className="justify-start gap-2.5"
          onClick={handleConnect}
          disabled={status === "connecting"}
        >
          <Wallet className="size-4" />
          {status === "connected" ? "Wallet Connected" : "Connect Wallet"}
        </Button>
        <Button
          variant="outline"
          className="justify-start gap-2.5"
          onClick={() =>
            toast.info("Analytics page is coming soon", {
              description: "Deeper performance charts are on the roadmap.",
            })
          }
        >
          <LineChart className="size-4" />
          View Analytics
        </Button>
        <Button variant="outline" className="justify-start gap-2.5" onClick={handleExport}>
          <Download className="size-4" />
          Export Portfolio
        </Button>
      </CardContent>
    </Card>
  )
}
