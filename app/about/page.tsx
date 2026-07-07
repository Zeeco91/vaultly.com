import type { Metadata } from "next"

import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { CtaSection } from "@/components/sections/cta-section"
import { PageHero } from "@/components/shared/page-hero"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { ABOUT_VALUES } from "@/constants/landing"
import { SITE_NAME } from "@/constants/site"

export const metadata: Metadata = {
  title: "About",
  description: "Why we built Vaultly and the principles behind the product.",
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <PageHero
          eyebrow="About"
          title={`Building a clearer way to see your DeFi portfolio.`}
          description={`${SITE_NAME} brings every token, price, and transaction across your connected wallet into one real-time dashboard — no spreadsheets, no scattered block explorers, no registration.`}
        />

        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Our Values"
                title="What guides how we build"
                description="Every feature is designed around the same set of principles."
              />
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ABOUT_VALUES.map((value, index) => (
                <Reveal key={value.title} delay={index * 0.05}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-border p-6 transition-colors hover:border-primary/30">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <value.icon className="size-5" />
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-heading text-base font-semibold">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
