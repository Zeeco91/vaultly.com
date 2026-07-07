import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { NetworkLogo } from "@/components/shared/network-logo"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { NETWORKS } from "@/constants/landing"

export function NetworksSection() {
  return (
    <section id="networks" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Supported Networks"
            title="One dashboard, every major chain"
            description="Your portfolio is automatically aggregated across all supported EVM-compatible networks."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {NETWORKS.map((network, index) => (
            <Reveal key={network.id} delay={index * 0.05}>
              <Card className="flex-row items-center gap-3 p-4">
                <NetworkLogo networkId={network.id} className="size-11" />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="truncate text-sm font-medium">{network.name}</p>
                  <Badge
                    variant="outline"
                    className={
                      network.status === "Live"
                        ? "w-fit border-brand-emerald/30 bg-brand-emerald/10 text-brand-emerald"
                        : "w-fit border-muted-foreground/20 text-muted-foreground"
                    }
                  >
                    {network.status}
                  </Badge>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
