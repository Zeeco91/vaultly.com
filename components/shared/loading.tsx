import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

interface LoadingProps {
  label?: string
  className?: string
  size?: "sm" | "md" | "lg"
}

const SIZE_CLASSES: Record<NonNullable<LoadingProps["size"]>, string> = {
  sm: "size-4",
  md: "size-6",
  lg: "size-10",
}

/**
 * Generic loading indicator for async operations (API calls, wallet
 * connection, chart data, etc). Always pair async UI with this instead
 * of leaving a blank screen.
 */
export function Loading({ label, className, size = "md" }: LoadingProps) {
  return (
    <div
      role="status"
      className={cn(
        "flex flex-col items-center justify-center gap-3 py-10 text-muted-foreground",
        className
      )}
    >
      <Loader2 className={cn("animate-spin text-primary", SIZE_CLASSES[size])} />
      {label ? <p className="text-sm">{label}</p> : null}
      <span className="sr-only">Loading</span>
    </div>
  )
}
