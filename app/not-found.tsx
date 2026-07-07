import type { Metadata } from "next"
import Link from "next/link"
import { Compass, Wallet2 } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Page Not Found",
}

export default function NotFound() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-brand-blue/15 blur-3xl" />
        <div className="absolute bottom-0 right-[-10%] h-72 w-72 rounded-full bg-brand-purple/15 blur-3xl" />
      </div>

      <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue via-brand-purple to-brand-emerald text-primary-foreground">
        <Wallet2 className="size-6" />
      </span>

      <p className="mt-8 font-heading text-7xl font-semibold tracking-tight gradient-text">404</p>
      <h1 className="mt-4 font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        This page wandered off-chain.
      </h1>
      <p className="mt-3 max-w-sm text-balance text-muted-foreground">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have been moved. Let&rsquo;s get you back to your portfolio.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={cn(buttonVariants({ size: "lg" }), "gap-2")}>
          <Compass className="size-4" />
          Back to Home
        </Link>
        <Link href="/dashboard" className={cn(buttonVariants({ size: "lg", variant: "outline" }))}>
          Go to Dashboard
        </Link>
      </div>
    </main>
  )
}
