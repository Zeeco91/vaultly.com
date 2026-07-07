import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Flame,
  type LucideIcon,
  Link2,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

import type { TransactionFilterKey, TransactionType } from "@/types/transaction"

export const TRANSACTION_TYPE_LABELS: Record<TransactionType, string> = {
  incoming: "Received",
  outgoing: "Sent",
  swap: "Swap",
  approval: "Approval",
  stake: "Stake",
  unstake: "Unstake",
  "liquidity-add": "Add Liquidity",
  "liquidity-remove": "Remove Liquidity",
  bridge: "Bridge",
  mint: "Mint",
  burn: "Burn",
  "contract-interaction": "Contract Call",
}

export const TRANSACTION_TYPE_ICONS: Record<TransactionType, LucideIcon> = {
  incoming: ArrowDownLeft,
  outgoing: ArrowUpRight,
  swap: ArrowLeftRight,
  approval: ShieldCheck,
  stake: Plus,
  unstake: Minus,
  "liquidity-add": Plus,
  "liquidity-remove": Minus,
  bridge: Link2,
  mint: Sparkles,
  burn: Flame,
  "contract-interaction": ArrowLeftRight,
}

export const TRANSACTION_FILTER_OPTIONS: { key: TransactionFilterKey; label: string }[] = [
  { key: "all", label: "All Activity" },
  { key: "incoming", label: "Received" },
  { key: "outgoing", label: "Sent" },
  { key: "swap", label: "Swaps" },
  { key: "approval", label: "Approvals" },
  { key: "liquidity-add", label: "Add Liquidity" },
  { key: "liquidity-remove", label: "Remove Liquidity" },
]
