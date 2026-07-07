"use client"

import { useState } from "react"
import { Menu, Wallet2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { SidebarLogoutButton, SidebarNav } from "@/components/dashboard/sidebar-nav"
import { SITE_NAME } from "@/constants/site"

/** Hamburger trigger + drawer with the sidebar nav, shown below md on every dashboard-shell header. */
export function MobileNavSheet() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" aria-label="Open navigation" className="md:hidden">
            <Menu className="size-5" />
          </Button>
        }
      />
      <SheetContent side="left" className="w-4/5 sm:max-w-xs">
        <SheetHeader className="flex-row items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-blue via-brand-purple to-brand-emerald text-primary-foreground">
            <Wallet2 className="size-4" />
          </span>
          <SheetTitle>{SITE_NAME}</SheetTitle>
        </SheetHeader>
        <div className="flex flex-1 flex-col justify-between">
          <SidebarNav onNavigate={() => setIsOpen(false)} />
          <SidebarLogoutButton onNavigate={() => setIsOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  )
}
