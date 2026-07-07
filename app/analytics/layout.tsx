import type { Metadata } from "next"
import type { ReactNode } from "react"

import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export const metadata: Metadata = {
  title: "Analytics",
  description: "Portfolio growth, asset allocation, and performance analytics for your holdings.",
}

export default function AnalyticsLayout({ children }: { children: ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>
}
