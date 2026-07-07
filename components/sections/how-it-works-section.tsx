import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { HOW_IT_WORKS_STEPS } from "@/constants/landing"

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="Get started in three simple steps"
            description="From connection to insight in under a minute — no forms, no friction."
          />
        </Reveal>

        <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div
            aria-hidden="true"
            className="absolute top-8 right-[16.5%] left-[16.5%] hidden h-px bg-gradient-to-r from-brand-blue via-brand-purple to-brand-emerald sm:block"
          />
          {HOW_IT_WORKS_STEPS.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.1}>
              <div className="relative flex flex-col items-center gap-4 text-center">
                <span className="relative z-10 flex size-16 items-center justify-center rounded-2xl bg-background text-primary ring-1 ring-foreground/10 shadow-sm">
                  <item.icon className="size-6" />
                </span>
                <span className="font-heading text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                  Step {item.step}
                </span>
                <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
                <p className="max-w-xs text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
