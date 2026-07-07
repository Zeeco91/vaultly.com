import { ShieldCheck } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { ConnectWalletButton } from "@/components/shared/connect-wallet-button"

export function CtaSection() {
  return (
    <section id="cta" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-blue via-brand-purple to-brand-emerald px-6 py-16 text-center shadow-2xl sm:px-16 sm:py-20">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_55%)]"
            />
            <div className="relative flex flex-col items-center gap-6">
              <h2 className="max-w-xl font-heading text-3xl font-semibold tracking-tight text-primary-foreground text-balance sm:text-4xl">
                Ready To Track Your Crypto?
              </h2>
              <p className="max-w-md text-balance text-primary-foreground/80">
                Connect your wallet and see your entire DeFi portfolio in one
                place — it takes less than a minute.
              </p>
              <ConnectWalletButton
                size="lg"
                variant="secondary"
                className="bg-white text-foreground hover:bg-white/90"
              />
              <p className="flex items-center gap-1.5 text-xs text-primary-foreground/70">
                <ShieldCheck className="size-3.5" />
                Read-only access. We never ask for your private keys.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
