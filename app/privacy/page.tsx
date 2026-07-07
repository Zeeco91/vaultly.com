import type { Metadata } from "next"

import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { LegalDocument } from "@/components/shared/legal-document"
import { PageHero } from "@/components/shared/page-hero"
import { LEGAL_LAST_UPDATED, PRIVACY_SECTIONS } from "@/constants/legal"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Vaultly handles your wallet data, local storage, and third-party API requests.",
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <PageHero eyebrow="Legal" title="Privacy Policy" />
        <LegalDocument lastUpdated={LEGAL_LAST_UPDATED} sections={PRIVACY_SECTIONS} />
      </main>
      <Footer />
    </>
  )
}
