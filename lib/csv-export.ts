import type { Asset } from "@/types/portfolio"
import { getAssetValue } from "@/utils/portfolio"

const CSV_HEADERS = ["Name", "Symbol", "Price (USD)", "Balance", "Value (USD)", "24h Change (%)"]

function toCsvRow(values: (string | number)[]): string {
  return values
    .map((value) => {
      const stringValue = String(value)
      return /[",\n]/.test(stringValue) ? `"${stringValue.replace(/"/g, '""')}"` : stringValue
    })
    .join(",")
}

/** Builds a CSV of the current holdings and triggers a browser download. Client-only. */
export function exportAssetsToCsv(assets: Asset[], filename = "portfolio.csv") {
  const rows = assets.map((asset) =>
    toCsvRow([
      asset.name,
      asset.symbol,
      asset.price.toFixed(2),
      asset.balance,
      getAssetValue(asset).toFixed(2),
      asset.change24h.toFixed(2),
    ])
  )
  const csvContent = [toCsvRow(CSV_HEADERS), ...rows].join("\n")
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)

  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
