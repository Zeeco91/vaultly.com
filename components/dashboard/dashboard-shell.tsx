import type { ReactNode } from "react"

import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { NetworkWarningBanner } from "@/components/shared/network-warning-banner"
import { OfflineBanner } from "@/components/shared/offline-banner"

/** Shared sidebar + status-banner shell for every authenticated page (dashboard, transactions, settings). */
export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/20">
      <DashboardSidebar />
      <div className="flex min-h-screen flex-col md:pl-64">
        <OfflineBanner />
        <NetworkWarningBanner />
        {children}
      </div>
    </div>
  )
}
