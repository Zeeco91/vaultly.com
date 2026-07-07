"use client"

import { PageHeader } from "@/components/dashboard/page-header"
import {
  AppearanceSettings,
  DataAndWalletSettings,
  FavoritesSettings,
  NetworkSettings,
  PortfolioDataSettings,
} from "@/components/dashboard/settings-panels"
import { usePortfolio } from "@/hooks/use-portfolio"

export default function SettingsPage() {
  const { assets, toggleFavorite } = usePortfolio()
  const favorites = assets.filter((asset) => asset.isFavorite)

  return (
    <>
      <PageHeader title="Settings" />

      <main className="flex-1 space-y-6 p-4 sm:p-6">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            Settings
          </h1>
          <p className="text-sm text-muted-foreground">
            Configure your dashboard, wallet, and data preferences. Everything here stays on this device.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <AppearanceSettings />
          <PortfolioDataSettings />
          <NetworkSettings />
          <FavoritesSettings favorites={favorites} onToggleFavorite={toggleFavorite} />
        </div>

        <DataAndWalletSettings />
      </main>
    </>
  )
}
