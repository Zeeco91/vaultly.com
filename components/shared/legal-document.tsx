export interface LegalSection {
  heading: string
  body: string[]
}

interface LegalDocumentProps {
  lastUpdated: string
  sections: LegalSection[]
}

/** Renders a heading + paragraph list for the Privacy Policy and Terms pages. */
export function LegalDocument({ lastUpdated, sections }: LegalDocumentProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 sm:px-6 lg:px-8">
      <p className="text-sm text-muted-foreground">Last updated: {lastUpdated}</p>
      <div className="mt-8 space-y-10">
        {sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
              {section.heading}
            </h2>
            {section.body.map((paragraph, index) => (
              <p key={index} className="leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}
