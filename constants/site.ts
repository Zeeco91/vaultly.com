import { AtSign, Code2, MessageCircle } from "lucide-react"

import type { FooterLinkGroup, NavLink, SocialLink } from "@/types/landing"

export const SITE_NAME = "Vaultly"

export const SITE_DESCRIPTION =
  "Track your DeFi portfolio in real time. Connect your wallet, monitor token prices, and analyze performance across every major network."

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/#home" },
  { label: "Features", href: "/#features" },
  { label: "Analytics", href: "/#statistics" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/#home" },
      { label: "Features", href: "/#features" },
      { label: "How It Works", href: "/#how-it-works" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Supported Networks", href: "/#networks" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms and Conditions", href: "/terms" },
    ],
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: "#", icon: Code2 },
  { label: "Twitter", href: "#", icon: AtSign },
  { label: "Discord", href: "#", icon: MessageCircle },
]
