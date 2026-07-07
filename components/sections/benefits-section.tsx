import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { BENEFITS } from "@/constants/landing"

export function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Benefits"
            title="Built for a better crypto experience"
            description="Every detail is designed to keep you focused on your portfolio, not fighting the interface."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 0.05}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-border p-6 transition-colors hover:border-primary/30">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                  <benefit.icon className="size-5" />
                </span>
                <div className="space-y-1">
                  <h3 className="font-heading text-base font-semibold">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
