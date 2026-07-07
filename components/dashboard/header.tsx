"use client"

import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import { AccountMenu } from "@/components/dashboard/account-menu"
import { MobileNavSheet } from "@/components/dashboard/mobile-nav-sheet"

interface DashboardHeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
}

export function DashboardHeader({ searchQuery, onSearchChange }: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-lg sm:px-6">
      <MobileNavSheet />

      <div className="relative hidden max-w-sm flex-1 md:block">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search assets by name or ticker..."
          aria-label="Search assets"
          className="h-9 pl-8"
        />
      </div>

      <AccountMenu />
    </header>
  )
}
