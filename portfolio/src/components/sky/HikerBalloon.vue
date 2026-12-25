<script setup lang="ts">
import { computed } from 'vue'
import { hikerSpot } from '@/composables/useHikerSpot'

const GITHUB_URL = 'https://github.com/JasperH053'

const style = computed(() =>
  hikerSpot.value
    ? {
        left: `${hikerSpot.value.x}px`,
        bottom: `calc(100vh - ${hikerSpot.value.y}px + var(--pixel) * 2)`,
      }
    : undefined,
)
</script>

<template>
  <a v-if="style" class="balloon" :style="style" :href="GITHUB_URL" target="_blank" rel="noopener">
    Bekijk mijn GitHub
  </a>
</template>

<style scoped>
.balloon {
  --p: var(--pixel);
  position: fixed;
  z-index: 2;
  transform: translateX(-50%);
  padding: calc(var(--p) * 3) calc(var(--p) * 5) calc(var(--p) * 6);
  background: var(--text);
  color: var(--text);
  font-size: 16px;
  line-height: 1.4;
  white-space: nowrap;
  text-decoration: none;
  clip-path: polygon(
    0 var(--p),
    var(--p) var(--p),
    var(--p) 0,
    calc(100% - var(--p)) 0,
    calc(100% - var(--p)) var(--p),
    100% var(--p),
    100% calc(100% - var(--p) * 4),
    calc(100% - var(--p)) calc(100% - var(--p) * 4),
    calc(100% - var(--p)) calc(100% - var(--p) * 3),
    calc(50% + var(--p) * 2) calc(100% - var(--p) * 3),
    calc(50% + var(--p) * 2) calc(100% - var(--p) * 2),
    calc(50% + var(--p)) calc(100% - var(--p) * 2),
    calc(50% + var(--p)) 100%,
    calc(50% - var(--p)) 100%,
    calc(50% - var(--p)) calc(100% - var(--p) * 3),
    var(--p) calc(100% - var(--p) * 3),
    var(--p) calc(100% - var(--p) * 4),
    0 calc(100% - var(--p) * 4)
  );
}

.balloon::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: var(--p) var(--p) calc(var(--p) * 4);
  background: var(--panel);
}

.balloon:hover {
  color: var(--accent);
}

.balloon:focus-visible {
  outline: none;
  color: var(--accent);
  text-decoration: underline;
}
</style>
