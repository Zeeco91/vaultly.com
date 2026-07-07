import type {
  AllocationSlice,
  Asset,
  AssetFilterKey,
  AssetSortKey,
  ChartPoint,
  ChartTimeframe,
  PortfolioSummary,
  SortDirection,
} from "@/types/portfolio"

/** Fixed reference date so mock chart data is identical on server and client. */
const TODAY = new Date(Date.UTC(2026, 6, 3))

export function getAssetValue(asset: Asset): number {
  return asset.price * asset.balance
}

function getAssetCostBasis(asset: Asset): number {
  return asset.avgBuyPrice * asset.balance
}

/**
 * Derives all portfolio-level totals from the raw asset list instead of
 * hardcoding them, so the overview cards stay in sync whenever balances,
 * prices, or the asset list itself changes.
 */
export function calculatePortfolioSummary(assets: Asset[]): PortfolioSummary {
  const totalValue = assets.reduce((sum, asset) => sum + getAssetValue(asset), 0)
  const costBasis = assets.reduce((sum, asset) => sum + getAssetCostBasis(asset), 0)
  const change24hValue = assets.reduce(
    (sum, asset) => sum + getAssetValue(asset) * (asset.change24h / 100),
    0
  )
  const profitLossValue = totalValue - costBasis

  return {
    totalValue,
    change24hValue,
    change24hPercent: totalValue > 0 ? (change24hValue / totalValue) * 100 : 0,
    profitLossValue,
    profitLossPercent: costBasis > 0 ? (profitLossValue / costBasis) * 100 : 0,
    assetCount: assets.length,
  }
}

export function sortAssets(
  assets: Asset[],
  key: AssetSortKey,
  direction: SortDirection
): Asset[] {
  const sorted = [...assets].sort((a, b) => {
    switch (key) {
      case "name":
        return a.name.localeCompare(b.name)
      case "price":
        return a.price - b.price
      case "balance":
        return a.balance - b.balance
      case "change24h":
        return a.change24h - b.change24h
      case "marketCap":
        return a.marketCap - b.marketCap
      case "value":
      default:
        return getAssetValue(a) - getAssetValue(b)
    }
  })

  return direction === "asc" ? sorted : sorted.reverse()
}

export function filterAssets(assets: Asset[], filter: AssetFilterKey): Asset[] {
  switch (filter) {
    case "favorites":
      return assets.filter((asset) => asset.isFavorite)
    case "gainers":
      return assets.filter((asset) => asset.change24h > 0)
    case "losers":
      return assets.filter((asset) => asset.change24h < 0)
    case "layer1":
      return assets.filter((asset) => asset.category === "layer1")
    case "defi":
      return assets.filter((asset) => asset.category === "defi")
    case "stablecoins":
      return assets.filter((asset) => asset.category === "stablecoin")
    case "all":
    default:
      return assets
  }
}

/** Highest 24h gainer, or null for an empty portfolio. */
export function getBestPerformer(assets: Asset[]): Asset | null {
  if (assets.length === 0) return null
  return assets.reduce((best, asset) => (asset.change24h > best.change24h ? asset : best))
}

/** Steepest 24h decliner, or null for an empty portfolio. */
export function getWorstPerformer(assets: Asset[]): Asset | null {
  if (assets.length === 0) return null
  return assets.reduce((worst, asset) => (asset.change24h < worst.change24h ? asset : worst))
}

export function searchAssets(assets: Asset[], query: string): Asset[] {
  const trimmed = query.trim().toLowerCase()
  if (!trimmed) return assets

  return assets.filter(
    (asset) =>
      asset.name.toLowerCase().includes(trimmed) ||
      asset.symbol.toLowerCase().includes(trimmed)
  )
}

const ALLOCATION_OTHERS_COLOR = "from-slate-400 to-slate-500"

/**
 * Groups the smallest holdings into a single "Others" slice so the
 * allocation pie chart stays readable once a wallet holds many tokens.
 */
export function getAllocation(assets: Asset[], maxSlices = 6): AllocationSlice[] {
  const totalValue = assets.reduce((sum, asset) => sum + getAssetValue(asset), 0)
  const ranked = [...assets].sort((a, b) => getAssetValue(b) - getAssetValue(a))

  const toSlice = (asset: Asset): AllocationSlice => {
    const value = getAssetValue(asset)
    return {
      id: asset.id,
      name: asset.name,
      symbol: asset.symbol,
      value,
      percentage: totalValue > 0 ? (value / totalValue) * 100 : 0,
      color: asset.color,
    }
  }

  if (ranked.length <= maxSlices) {
    return ranked.map(toSlice)
  }

  const visible = ranked.slice(0, maxSlices - 1).map(toSlice)
  const rest = ranked.slice(maxSlices - 1)
  const othersValue = rest.reduce((sum, asset) => sum + getAssetValue(asset), 0)

  return [
    ...visible,
    {
      id: "others",
      name: "Others",
      symbol: `${rest.length} tokens`,
      value: othersValue,
      percentage: totalValue > 0 ? (othersValue / totalValue) * 100 : 0,
      color: ALLOCATION_OTHERS_COLOR,
    },
  ]
}

/** Deterministic 0..1 pseudo-random value so chart data never changes between renders. */
function seededNoise(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

const CHART_CONFIG: Record<
  ChartTimeframe,
  { points: number; stepDays: number; startFactor: number }
> = {
  "7D": { points: 7, stepDays: 1, startFactor: 0.94 },
  "30D": { points: 30, stepDays: 1, startFactor: 0.86 },
  "90D": { points: 18, stepDays: 5, startFactor: 0.74 },
  "1Y": { points: 12, stepDays: 30, startFactor: 0.52 },
}

function formatChartDate(date: Date, timeframe: ChartTimeframe): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: timeframe === "1Y" ? undefined : "numeric",
    year: timeframe === "1Y" ? "numeric" : undefined,
    timeZone: "UTC",
  }).format(date)
}

/**
 * Generates a realistic-looking upward-trending portfolio value series
 * that always resolves to the live `endValue` on its last point, so the
 * chart stays consistent with the overview cards above it.
 */
export function generatePortfolioChartData(
  timeframe: ChartTimeframe,
  endValue: number
): ChartPoint[] {
  const { points, stepDays, startFactor } = CHART_CONFIG[timeframe]
  const startValue = endValue * startFactor
  const totalDays = stepDays * (points - 1)

  return Array.from({ length: points }, (_, i) => {
    const progress = points === 1 ? 1 : i / (points - 1)
    const trendValue = startValue + (endValue - startValue) * progress
    const noise = (seededNoise(i * 7 + points) - 0.5) * endValue * 0.035
    const value = i === points - 1 ? endValue : Math.max(trendValue + noise, endValue * 0.3)

    const date = new Date(TODAY)
    date.setUTCDate(date.getUTCDate() - (totalDays - i * stepDays))

    return {
      date: formatChartDate(date, timeframe),
      value: Math.round(value * 100) / 100,
    }
  })
}
