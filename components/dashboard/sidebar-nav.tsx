"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { toast } from "sonner"

import { SIDEBAR_LOGOUT_ITEM, SIDEBAR_NAV_ITEMS } from "@/constants/dashboard"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { useSettings } from "@/hooks/use-settings"
import { useWallet } from "@/hooks/use-wallet"

interface SidebarNavProps {
  onNavigate?: () => void
}

/**
 * Shared nav list rendered inside both the fixed desktop sidebar and the
 * mobile drawer, so active-link and disabled-link behavior only lives in
 * one place.
 */
export function SidebarNav({ onNavigate }: SidebarNavProps) {
  const pathname = usePathname()

  return (
    <nav aria-label="Dashboard navigation" className="flex flex-1 flex-col gap-1 px-3">
      {SIDEBAR_NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href
        const Icon = item.icon

        if (item.disabled) {
          return (
            <span
              key={item.label}
              aria-disabled="true"
              className="flex cursor-not-allowed items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground/50"
            >
              <span className="flex items-center gap-2.5">
                <Icon className="size-4" />
                {item.label}
              </span>
              <Badge variant="outline" className="text-[10px] text-muted-foreground/70">
                Soon
              </Badge>
            </span>
          )
        }

        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon className="size-4" />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}

export function SidebarLogoutButton({ onNavigate }: SidebarNavProps) {
  const router = useRouter()
  const { status, disconnect } = useWallet()
  const { updateSettings } = useSettings()
  const LogoutIcon = SIDEBAR_LOGOUT_ITEM.icon

  return (
    <div className="border-t border-border px-3 pt-3">
      <button
        type="button"
        onClick={() => {
          onNavigate?.()
          if (status === "connected") {
            disconnect()
          } else {
            toast.success("Returning to the homepage")
          }
          updateSettings({ portfolioMode: "mock" })
          router.push("/")
        }}
        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
      >
        <LogoutIcon className="size-4" />
        {SIDEBAR_LOGOUT_ITEM.label}
      </button>
    </div>
  )
}
