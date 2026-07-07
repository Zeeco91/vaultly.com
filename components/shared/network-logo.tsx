import { cn } from "@/lib/utils"

interface NetworkLogoProps {
  networkId: string
  className?: string
}

const NETWORK_STYLES: Record<string, { label: string; gradient: string }> = {
  ethereum: { label: "ETH", gradient: "from-indigo-500 to-violet-600" },
  bnb: { label: "BNB", gradient: "from-amber-400 to-yellow-500" },
  polygon: { label: "POL", gradient: "from-violet-500 to-purple-600" },
  arbitrum: { label: "ARB", gradient: "from-sky-500 to-blue-600" },
  optimism: { label: "OP", gradient: "from-red-500 to-rose-600" },
  avalanche: { label: "AVAX", gradient: "from-rose-500 to-red-600" },
  base: { label: "BASE", gradient: "from-blue-500 to-blue-700" },
}

/**
 * Minimal geometric monogram badge standing in for each chain's logo.
 * Keeps the supported-networks grid visually distinct per chain without
 * depending on external brand icon assets.
 */
export function NetworkLogo({ networkId, className }: NetworkLogoProps) {
  const style = NETWORK_STYLES[networkId] ?? {
    label: networkId.slice(0, 3).toUpperCase(),
    gradient: "from-muted-foreground to-muted-foreground",
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-2xl bg-gradient-to-br text-[0.65rem] font-bold tracking-tight text-white shadow-sm",
        style.gradient,
        className
      )}
      aria-hidden="true"
    >
      {style.label}
    </div>
  )
}
