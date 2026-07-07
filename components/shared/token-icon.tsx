import { cn } from "@/lib/utils"

interface TokenIconProps {
  symbol: string
  color: string
  size?: "sm" | "default" | "lg"
  className?: string
}

const SIZE_CLASSES: Record<NonNullable<TokenIconProps["size"]>, string> = {
  sm: "size-7 text-[0.6rem]",
  default: "size-9 text-xs",
  lg: "size-11 text-sm",
}

/**
 * Gradient monogram badge standing in for a token logo. Keeps the asset
 * table and cards visually distinct per token without depending on
 * external brand icon assets or hotlinked images.
 */
export function TokenIcon({ symbol, color, size = "default", className }: TokenIconProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-bold tracking-tight text-white shadow-sm",
        color,
        SIZE_CLASSES[size],
        className
      )}
    >
      {symbol.slice(0, 4)}
    </div>
  )
}
