import Link from "next/link"
import { Wallet2 } from "lucide-react"

import { SITE_NAME } from "@/constants/site"
import { SidebarLogoutButton, SidebarNav } from "@/components/dashboard/sidebar-nav"

/**
 * Persistent desktop sidebar. Hidden below md — mobile users get the same
 * nav inside DashboardMobileSidebar's Sheet drawer instead.
 */
export function DashboardSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-card py-6 md:flex">
      <Link href="/dashboard" className="flex items-center gap-2 px-4">
        <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-blue via-brand-purple to-brand-emerald text-primary-foreground">
          <Wallet2 className="size-4" />
        </span>
        <span className="font-heading text-lg font-semibold tracking-tight">{SITE_NAME}</span>
      </Link>

      <div className="mt-8 flex flex-1 flex-col justify-between">
        <SidebarNav />
        <SidebarLogoutButton />
      </div>
    </aside>
  )
}
