import { AccountMenu } from "@/components/dashboard/account-menu"
import { MobileNavSheet } from "@/components/dashboard/mobile-nav-sheet"

interface PageHeaderProps {
  title: string
}

/** Lightweight header (no asset search box) used by /transactions and /settings. */
export function PageHeader({ title }: PageHeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-lg sm:px-6">
      <MobileNavSheet />
      <h2 className="hidden font-heading text-sm font-semibold text-foreground md:block">{title}</h2>
      <AccountMenu />
    </header>
  )
}
