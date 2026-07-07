import {
  Wallet,
  LineChart,
  PieChart,
  Coins,
  History,
  BarChart3,
  Smartphone,
  ShieldCheck,
  Link2,
  Eye,
  TrendingUp,
  UserX,
  Lock,
  Gauge,
  Sparkles,
  Users,
  ArrowLeftRight,
  RefreshCw,
} from "lucide-react"

import type {
  BenefitItem,
  FaqItem,
  FeatureItem,
  NetworkItem,
  StatItem,
  StepItem,
} from "@/types/landing"

export const FEATURES: FeatureItem[] = [
  {
    icon: LineChart,
    title: "Real-Time Portfolio Tracking",
    description:
      "Watch your total portfolio value update live as prices move across every asset you hold.",
  },
  {
    icon: Wallet,
    title: "Wallet Connection",
    description:
      "Connect MetaMask in a single click and get instant, read-only visibility into your holdings.",
  },
  {
    icon: PieChart,
    title: "Asset Allocation",
    description:
      "Visualize how your portfolio is distributed across tokens, chains, and categories.",
  },
  {
    icon: Coins,
    title: "Live Token Prices",
    description:
      "Prices refresh automatically from trusted market data so your numbers are always current.",
  },
  {
    icon: History,
    title: "Transaction History",
    description:
      "Review every incoming, outgoing, swap, and stake transaction tied to your wallet.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description:
      "Track daily, weekly, and monthly returns with clean, professional-grade charts.",
  },
  {
    icon: Smartphone,
    title: "Responsive Dashboard",
    description:
      "A fast, fluid experience on desktop, tablet, and mobile with no layout compromises.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Wallet Access",
    description:
      "Read-only connections only. We never request private keys or recovery phrases.",
  },
]

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    step: 1,
    icon: Link2,
    title: "Connect Wallet",
    description:
      "Securely connect your MetaMask wallet in seconds. No sign-up, no passwords.",
  },
  {
    step: 2,
    icon: Eye,
    title: "View Portfolio",
    description:
      "See every token balance and its live value organized in one clean dashboard.",
  },
  {
    step: 3,
    icon: TrendingUp,
    title: "Track Performance",
    description:
      "Monitor gains, losses, and allocation trends as your portfolio evolves over time.",
  },
]

export const BENEFITS: BenefitItem[] = [
  {
    icon: UserX,
    title: "No Registration",
    description: "Skip sign-ups entirely. Your wallet is your login.",
  },
  {
    icon: Lock,
    title: "Secure Wallet Connection",
    description: "Read-only access built on industry-standard Web3 security.",
  },
  {
    icon: Gauge,
    title: "Real-Time Prices",
    description: "Live market data keeps every valuation accurate.",
  },
  {
    icon: Smartphone,
    title: "Cross Device Support",
    description: "A consistent experience on desktop, tablet, and mobile.",
  },
  {
    icon: Sparkles,
    title: "Fast Dashboard",
    description: "Optimized rendering keeps every view snappy and smooth.",
  },
  {
    icon: BarChart3,
    title: "Beautiful Analytics",
    description: "Professional-grade charts that make performance easy to read.",
  },
]

export const STATS: StatItem[] = [
  { icon: Coins, label: "Supported Tokens", value: 500, suffix: "+" },
  { icon: Users, label: "Wallet Connections", value: 25000, suffix: "+" },
  { icon: ArrowLeftRight, label: "Transactions Tracked", value: 1200000, suffix: "+" },
  { icon: RefreshCw, label: "API Updates", value: 99, suffix: "%" },
]

export const NETWORKS: NetworkItem[] = [
  { id: "ethereum", name: "Ethereum", status: "Live" },
  { id: "bnb", name: "BNB Chain", status: "Live" },
  { id: "polygon", name: "Polygon", status: "Live" },
  { id: "arbitrum", name: "Arbitrum", status: "Live" },
  { id: "optimism", name: "Optimism", status: "Live" },
  { id: "avalanche", name: "Avalanche", status: "Live" },
  { id: "base", name: "Base", status: "Coming Soon" },
]

export const ABOUT_VALUES: BenefitItem[] = [
  {
    icon: Lock,
    title: "Security First",
    description: "Read-only wallet access by design. We never request private keys or seed phrases.",
  },
  {
    icon: Eye,
    title: "Full Transparency",
    description: "Every figure on the dashboard is traceable to a live price feed or on-chain balance.",
  },
  {
    icon: Gauge,
    title: "Real-Time Data",
    description: "Prices and balances refresh automatically so your portfolio never feels stale.",
  },
  {
    icon: Link2,
    title: "Multi-Chain Ready",
    description: "Built on a modular network layer designed to support new chains as they're added.",
  },
  {
    icon: UserX,
    title: "No Registration",
    description: "Your wallet is your identity. There's no account to create and no password to lose.",
  },
  {
    icon: Sparkles,
    title: "Crafted Experience",
    description: "A fast, clean interface inspired by the best modern fintech products.",
  },
]

export const FAQS: FaqItem[] = [
  {
    question: "What is DeFi?",
    answer:
      "DeFi, short for Decentralized Finance, refers to financial applications built on blockchain networks that operate without traditional intermediaries like banks. It lets you hold, trade, and track assets directly from your own wallet.",
  },
  {
    question: "How does MetaMask work?",
    answer:
      "MetaMask is a browser and mobile wallet that stores your keys locally on your device and lets you interact with blockchain applications. Connecting it here gives us read-only access to your public address, never your keys.",
  },
  {
    question: "Is my wallet secure?",
    answer:
      "Yes. We only request permission to view your public wallet address and balances. We never ask for private keys, seed phrases, or transaction signing authority.",
  },
  {
    question: "Can I track multiple assets?",
    answer:
      "Absolutely. Every token held in your connected wallet is automatically detected and displayed, including balances, prices, and allocation percentages.",
  },
  {
    question: "Where does pricing come from?",
    answer:
      "Live token prices are sourced from the CoinGecko API and refreshed automatically, with cached values used as a fallback if the API is temporarily unavailable.",
  },
]
