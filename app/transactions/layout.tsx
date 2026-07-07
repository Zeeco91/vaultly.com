import type { Metadata } from "next"
import type { ReactNode } from "react"

import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export const metadata: Metadata = {
  title: "Transactions",
  description: "Review incoming, outgoing, and contract activity across your connected wallet.",
}

export default function TransactionsLayout({ children }: { children: ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>
}
