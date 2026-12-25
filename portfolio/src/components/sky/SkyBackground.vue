<script setup lang="ts">
import CloudLayer from './CloudLayer.vue'
import MountainLayer from './MountainLayer.vue'
import SkyLayer from './SkyLayer.vue'
</script>

<template>
  <div class="sky" aria-hidden="true">
    <div class="sky__scene">
      <SkyLayer />
      <CloudLayer />
      <MountainLayer />
    </div>
  </div>
</template>

<style scoped>
.sky {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.sky__scene {
  position: absolute;
  inset: 0;
  opacity: var(--backdrop-opacity);
}
</style>
