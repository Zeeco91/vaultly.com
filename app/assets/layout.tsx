import type { Metadata } from "next"
import type { ReactNode } from "react"

import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export const metadata: Metadata = {
  title: "Assets",
  description: "Browse, search, filter, and sort every token held by your connected wallet.",
}

export default function AssetsLayout({ children }: { children: ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>
}
