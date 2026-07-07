"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, TrendingUp, Wallet2 } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ConnectWalletButton } from "@/components/shared/connect-wallet-button"
import { cn } from "@/lib/utils"
import { formatCurrency, formatPercentage, shortenAddress } from "@/utils/format"

const MOCK_ASSETS = [
  { symbol: "ETH", name: "Ethereum", value: 42180, change: 2.4 },
  { symbol: "BTC", name: "Bitcoin", value: 38920, change: 1.1 },
  { symbol: "SOL", name: "Solana", value: 12050, change: -0.6 },
]

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute top-[-10%] left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand-blue/20 blur-3xl" />
        <div className="absolute top-1/3 right-[-10%] h-96 w-96 rounded-full bg-brand-purple/20 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] h-96 w-96 rounded-full bg-brand-emerald/20 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-start gap-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-brand-emerald" />
            Now supporting 7 EVM networks
          </span>

          <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Track Your{" "}
            <span className="gradient-text">DeFi Portfolio</span> In Real
            Time.
          </h1>

          <p className="max-w-lg text-lg text-muted-foreground text-balance">
            Connect your wallet and get a live, unified view of every token,
            price, and transaction across the networks you use — no
            registration required.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <ConnectWalletButton size="lg" />
            <Link
              href="#features"
              className={cn(buttonVariants({ size: "lg", variant: "outline" }), "gap-2")}
            >
              Explore Features
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="flex items-center gap-6 pt-2 text-sm text-muted-foreground">
            <div className="flex flex-col">
              <span className="font-heading text-xl font-semibold text-foreground">
                500+
              </span>
              Tokens
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="flex flex-col">
              <span className="font-heading text-xl font-semibold text-foreground">
                25K+
              </span>
              Wallets
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="flex flex-col">
              <span className="font-heading text-xl font-semibold text-foreground">
                7
              </span>
              Networks
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <Card className="relative gap-0 p-6 shadow-2xl shadow-primary/10 ring-1 ring-foreground/10">
            <div className="flex items-center justify-between pb-6">
              <div>
                <p className="text-sm text-muted-foreground">
                  Total Portfolio Value
                </p>
                <p className="font-heading text-3xl font-semibold tracking-tight">
                  {formatCurrency(128450.32)}
                </p>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-brand-emerald/10 px-2.5 py-1 text-xs font-medium text-brand-emerald">
                <TrendingUp className="size-3.5" />
                {formatPercentage(4.8)}
              </span>
            </div>

            <div className="flex h-32 items-end gap-1.5">
              {[40, 55, 48, 65, 58, 72, 68, 80, 76, 92, 85, 100].map(
                (height, index) => (
                  <div
                    key={index}
                    className="flex-1 rounded-t-sm bg-gradient-to-t from-brand-blue/70 to-brand-purple/70"
                    style={{ height: `${height}%` }}
                  />
                )
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
              {MOCK_ASSETS.map((asset) => (
                <div key={asset.symbol} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex size-8 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                      {asset.symbol}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{asset.name}</p>
                      <p className="text-xs text-muted-foreground">{asset.symbol}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{formatCurrency(asset.value)}</p>
                    <p
                      className={
                        asset.change < 0
                          ? "text-xs text-destructive"
                          : "text-xs text-brand-emerald"
                      }
                    >
                      {formatPercentage(asset.change)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -left-8 hidden sm:block"
          >
            <Card className="flex-row items-center gap-3 px-4 py-3 shadow-xl">
              <span className="flex size-9 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                <Wallet2 className="size-4" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Wallet Connected</p>
                <p className="text-sm font-medium">
                  {shortenAddress("0x12A4c8F3b9D2e7A15600123456789EF")}
                </p>
              </div>
            </Card>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -right-6 -bottom-8 hidden sm:block"
          >
            <Card className="flex-row items-center gap-3 px-4 py-3 shadow-xl">
              <span className="flex size-9 items-center justify-center rounded-full bg-brand-emerald/10 text-brand-emerald">
                <ArrowUpRight className="size-4" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">24h Gain</p>
                <p className="text-sm font-medium text-brand-emerald">
                  +{formatCurrency(3240.18)}
                </p>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
