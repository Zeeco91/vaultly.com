import type { Metadata } from "next"
import type { ReactNode } from "react"

import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage theme, currency, refresh behavior, and wallet preferences.",
}

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>
}
