import { hashSeed, mulberry32 } from './rng'

export interface RangeConfig {
  seed: number
  cellWidth: number
  minHeight: number
  maxHeight: number
  base: number
  slope: number
}

export interface Peak {
  x: number
  height: number
  plateau: number
}

export function makePeaks(range: RangeConfig, cols: number): Peak[] {
  const peaks: Peak[] = []
  for (let cell = -1; cell * range.cellWidth < cols + range.cellWidth; cell++) {
    const rng = mulberry32(hashSeed(range.seed, cell))
    peaks.push({
      x: cell * range.cellWidth + Math.floor(rng() * range.cellWidth),
      height: range.minHeight + Math.floor(rng() * (range.maxHeight - range.minHeight + 1)),
      plateau: Math.floor(rng() * 2),
    })
  }
  return peaks
}

export function rangeHeights(peaks: Peak[], range: RangeConfig, cols: number): number[] {
  return Array.from({ length: cols }, (_, x) => {
    let height = range.base
    for (const peak of peaks) {
      const distance = Math.max(0, Math.abs(x - peak.x) - peak.plateau)
      height = Math.max(height, peak.height - distance * range.slope)
    }
    return Math.floor(height)
  })
}

export function paintRange(
  ctx: CanvasRenderingContext2D,
  heights: number[],
  rows: number,
  color: string,
): void {
  ctx.fillStyle = color
  heights.forEach((height, x) => ctx.fillRect(x, rows - height, 1, height))
}
