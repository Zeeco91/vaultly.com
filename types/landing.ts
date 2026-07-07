import type { LucideIcon } from "lucide-react"

export interface NavLink {
  label: string
  href: string
}

export interface FeatureItem {
  icon: LucideIcon
  title: string
  description: string
}

export interface StepItem {
  step: number
  icon: LucideIcon
  title: string
  description: string
}

export interface BenefitItem {
  icon: LucideIcon
  title: string
  description: string
}

export interface StatItem {
  icon: LucideIcon
  label: string
  value: number
  prefix?: string
  suffix?: string
}

export type NetworkStatus = "Live" | "Coming Soon"

export interface NetworkItem {
  id: string
  name: string
  status: NetworkStatus
}

export interface FaqItem {
  question: string
  answer: string
}

export interface FooterLinkGroup {
  title: string
  links: NavLink[]
}

export interface SocialLink {
  label: string
  href: string
  icon: LucideIcon
}
