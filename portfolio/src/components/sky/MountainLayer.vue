<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { usePixelCanvas } from '@/composables/usePixelCanvas'
import { hikerSpot } from '@/composables/useHikerSpot'
import { PIXEL } from '@/pixel/constants'
import { HIKER, HIKER_WIDTH, hikerColors } from '@/pixel/hiker'
import { makePeaks, paintRange, rangeHeights, type RangeConfig } from '@/pixel/mountains'
import { readPalette } from '@/pixel/palette'
import { paintSprite } from '@/pixel/sprite'

const FAR: RangeConfig = { seed: 3, cellWidth: 44, minHeight: 20, maxHeight: 34, base: 12, slope: 0.8 }
const NEAR: RangeConfig = { seed: 4, cellWidth: 34, minHeight: 8, maxHeight: 20, base: 5, slope: 1 }

const HIKER_POSITION = 0.72
const HIKER_PEAK_HEIGHT = 40

const STAGES: Record<string, number> = { home: 32, about: 16, projects: 0 }

const STEP_MS = 60

const route = useRoute()
const stageOf = () => STAGES[String(route.name)] ?? 0

let distance = stageOf()
let placed = route.name !== undefined

function drawMountains(ctx: CanvasRenderingContext2D, cols: number, rows: number) {
  ctx.clearRect(0, 0, cols, rows)
  const palette = readPalette()

  const farPeaks = makePeaks(FAR, cols)
  const target = cols * HIKER_POSITION
  const hikerPeak = farPeaks.reduce((best, peak) =>
    Math.abs(peak.x - target) < Math.abs(best.x - target) ? peak : best,
  )
  hikerPeak.height = HIKER_PEAK_HEIGHT
  hikerPeak.plateau = Math.floor(HIKER_WIDTH / 2)

  const far = rangeHeights(farPeaks, FAR, cols)
  const near = rangeHeights(makePeaks(NEAR, cols), NEAR, cols)
  paintRange(ctx, far, rows, palette.mountainFar)
  paintRange(ctx, near, rows, palette.mountain)

  const half = Math.floor(HIKER_WIDTH / 2)
  const x = Math.max(half, hikerPeak.x - distance)
  let ground = 0
  for (let col = x - half; col <= x + half; col++) {
    ground = Math.max(ground, far[col] ?? 0, near[col] ?? 0)
  }
  const top = rows - ground - HIKER.length
  paintSprite(ctx, HIKER, hikerColors(palette), x - half, top)
  hikerSpot.value = distance === 0 ? { x: (x + 0.5) * PIXEL, y: top * PIXEL } : null
}

const { canvas, redraw } = usePixelCanvas({ draw: drawMountains })

let timer: ReturnType<typeof setInterval> | undefined

function stopWalking() {
  clearInterval(timer)
  timer = undefined
}

watch(
  () => route.name,
  () => {
    const goal = stageOf()
    stopWalking()
    if (!placed || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      placed = true
      distance = goal
      redraw()
      return
    }
    timer = setInterval(() => {
      if (distance === goal) return stopWalking()
      distance += Math.sign(goal - distance)
      redraw()
    }, STEP_MS)
  },
)

onBeforeUnmount(() => {
  stopWalking()
  hikerSpot.value = null
})
</script>

<template>
  <canvas ref="canvas" class="mountain-layer" />
</template>

<style scoped>
.mountain-layer {
  position: absolute;
  top: 0;
  left: 0;
  image-rendering: pixelated;
}
</style>
