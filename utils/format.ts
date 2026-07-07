/**
 * Shortens a wallet address to the "0x12A4...89EF" display format.
 * Full addresses are never shown in the UI unless explicitly requested.
 */
export function shortenAddress(address: string, chars = 4): string {
  if (!address) return ""
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`
}

export function formatCurrency(value: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatPercentage(value: number): string {
  const sign = value > 0 ? "+" : ""
  return `${sign}${value.toFixed(1)}%`
}

/** Formats large values compactly for market cap / volume columns, e.g. $1.9T, $406B. */
export function formatCompactCurrency(value: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value)
}

/** Formats a token balance, trimming trailing zeros but keeping useful precision. */
export function formatTokenAmount(value: number): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: value < 1 ? 6 : value < 100 ? 4 : 2,
  }).format(value)
}

/** Formats a millisecond timestamp as an absolute date + time, e.g. "Jul 3, 2026, 2:14 PM". */
export function formatDateTime(timestampMs: number): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(timestampMs))
}

/** Formats a millisecond timestamp as a relative time, e.g. "2 hours ago". */
export function formatRelativeTime(timestampMs: number, now = Date.now()): string {
  const diffSeconds = Math.round((timestampMs - now) / 1000)
  const divisions: { amount: number; unit: Intl.RelativeTimeFormatUnit }[] = [
    { amount: 60, unit: "seconds" },
    { amount: 60, unit: "minutes" },
    { amount: 24, unit: "hours" },
    { amount: 30, unit: "days" },
    { amount: 12, unit: "months" },
    { amount: Number.POSITIVE_INFINITY, unit: "years" },
  ]

  let duration = diffSeconds
  const formatter = new Intl.RelativeTimeFormat("en-US", { numeric: "auto" })

  for (const division of divisions) {
    if (Math.abs(duration) < division.amount) {
      return formatter.format(Math.round(duration), division.unit)
    }
    duration /= division.amount
  }
  return formatter.format(Math.round(duration), "years")
}
