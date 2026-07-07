import { Card, CardContent } from "@/components/ui/card"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { FEATURES } from "@/constants/landing"

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Features"
            title="Everything you need to manage your portfolio"
            description="A complete toolkit for monitoring your DeFi holdings, built with the same rigor as professional trading platforms."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.05}>
              <Card className="h-full gap-4 p-6 transition-shadow hover:shadow-lg">
                <CardContent className="flex h-full flex-col gap-4 p-0">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue/15 to-brand-purple/15 text-primary">
                    <feature.icon className="size-5" />
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-heading text-base font-semibold">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
