import type { Metadata } from "next"

import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { LegalDocument } from "@/components/shared/legal-document"
import { PageHero } from "@/components/shared/page-hero"
import { LEGAL_LAST_UPDATED, TERMS_SECTIONS } from "@/constants/legal"

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "The terms that govern your use of the Vaultly DeFi portfolio tracker.",
}

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <PageHero eyebrow="Legal" title="Terms and Conditions" />
        <LegalDocument lastUpdated={LEGAL_LAST_UPDATED} sections={TERMS_SECTIONS} />
      </main>
      <Footer />
    </>
  )
}
