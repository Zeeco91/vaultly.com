/**
 * Deterministic identicon generator for a wallet address — same idea as
 * Blockies/Jazzicon, implemented from scratch so we don't pull in an extra
 * dependency for a handful of colored squares. Purely a visual hash: no
 * cryptographic guarantees, just a stable, recognizable avatar per address.
 */
const GRID_SIZE = 5
const CELL = 20
const VIEWBOX = GRID_SIZE * CELL

function hashAddress(address: string): number[] {
  const normalized = address.toLowerCase().replace(/^0x/, "")
  const bytes: number[] = []
  for (let i = 0; i < normalized.length; i += 2) {
    bytes.push(Number.parseInt(normalized.slice(i, i + 2), 16) || 0)
  }
  return bytes
}

function hueFromBytes(bytes: number[]): number {
  const sum = bytes.reduce((acc, byte) => acc + byte, 0)
  return sum % 360
}

/** Returns an inline SVG data URI unique to `address`, safe to use directly as an <img src>. */
export function generateAvatarDataUri(address: string): string {
  const bytes = hashAddress(address)
  const hue = hueFromBytes(bytes)
  const background = `hsl(${hue}, 65%, 92%)`
  const foreground = `hsl(${hue}, 70%, 48%)`

  const columns = Math.ceil(GRID_SIZE / 2)
  const cells: string[] = []

  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < columns; col++) {
      const byte = bytes[(row * columns + col) % bytes.length] ?? 0
      const isFilled = byte % 2 === 0
      if (!isFilled) continue

      const mirroredCol = GRID_SIZE - 1 - col
      cells.push(`<rect x="${col * CELL}" y="${row * CELL}" width="${CELL}" height="${CELL}" fill="${foreground}" />`)
      if (mirroredCol !== col) {
        cells.push(
          `<rect x="${mirroredCol * CELL}" y="${row * CELL}" width="${CELL}" height="${CELL}" fill="${foreground}" />`
        )
      }
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${VIEWBOX}" height="${VIEWBOX}" viewBox="0 0 ${VIEWBOX} ${VIEWBOX}"><rect width="${VIEWBOX}" height="${VIEWBOX}" fill="${background}" />${cells.join("")}</svg>`

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}
