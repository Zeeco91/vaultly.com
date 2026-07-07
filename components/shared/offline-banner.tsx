"use client"

import { WifiOff } from "lucide-react"

import { useOnlineStatus } from "@/hooks/use-online-status"

/** Persistent banner shown app-wide while offline — cached data stays visible underneath it. */
export function OfflineBanner() {
  const isOnline = useOnlineStatus()
  if (isOnline) return null

  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-center text-xs font-medium text-amber-700 dark:text-amber-400"
    >
      <WifiOff className="size-3.5 shrink-0" />
      You&apos;re offline. Showing the last data we loaded — it&apos;ll refresh automatically once you&apos;re back online.
    </div>
  )
}
