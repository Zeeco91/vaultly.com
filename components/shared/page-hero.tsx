import type { ReactNode } from "react"

import { SectionHeading } from "@/components/shared/section-heading"

interface PageHeroProps {
  eyebrow?: string
  title: string
  description?: string
  children?: ReactNode
}

/** Top-of-page heading block for standalone marketing pages (About, Contact, Privacy, Terms). */
export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        {children}
      </div>
    </section>
  )
}
