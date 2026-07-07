import { Reveal } from "@/components/shared/reveal"
import { AnimatedCounter } from "@/components/shared/animated-counter"
import { STATS } from "@/constants/landing"

export function StatisticsSection() {
  return (
    <section id="statistics" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-blue via-brand-purple to-brand-emerald opacity-90"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center text-primary-foreground">
            <span className="text-xs font-medium tracking-wide uppercase opacity-80">
              Platform Stats
            </span>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Trusted by a growing DeFi community
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.08}>
              <div className="flex flex-col items-center gap-2 text-center text-primary-foreground">
                <stat.icon className="size-6 opacity-80" />
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
                />
                <p className="text-sm opacity-80">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
