<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{
  next?: string
}>()
</script>

<template>
  <div class="panel-wrap" :class="{ 'panel-wrap--next': next }">
    <section class="panel">
      <slot />
    </section>
    <RouterLink v-if="next" :to="next" class="next">Volgende</RouterLink>
  </div>
</template>

<style scoped>
.panel-wrap {
  --p: var(--pixel);
  position: relative;
  max-width: 720px;
  margin: 0 auto;
  filter: drop-shadow(calc(var(--p) * 2) calc(var(--p) * 2) 0 var(--panel-shadow));
}

.panel-wrap--next {
  margin-bottom: calc(var(--p) * 8);
}

.panel {
  padding: calc(var(--p) * 6);
  background: var(--panel);
  border: var(--p) solid var(--panel-border);
  clip-path: polygon(
    0 var(--p),
    var(--p) var(--p),
    var(--p) 0,
    calc(100% - var(--p)) 0,
    calc(100% - var(--p)) var(--p),
    100% var(--p),
    100% calc(100% - var(--p)),
    calc(100% - var(--p)) calc(100% - var(--p)),
    calc(100% - var(--p)) 100%,
    var(--p) 100%,
    var(--p) calc(100% - var(--p)),
    0 calc(100% - var(--p))
  );
}

.panel-wrap--next .panel {
  padding-bottom: calc(var(--p) * 12);
}

.next {
  position: absolute;
  right: calc(var(--p) * 6);
  bottom: calc(var(--p) * -8);
  display: grid;
  place-items: center;
  width: calc(var(--p) * 40);
  height: calc(var(--p) * 16);
  padding-top: calc(var(--p) * 3);
  background: url('@/assets/clouds/next.png') center / 100% 100% no-repeat;
  image-rendering: pixelated;
  color: var(--text);
  font-size: 22px;
  line-height: 1;
  text-decoration: none;
  transition: width 100ms steps(2), height 100ms steps(2);
}

.next:focus-visible {
  outline: var(--p) solid var(--text);
  outline-offset: var(--p);
}

.next:hover {
  width: calc(var(--p) * 45);
  height: calc(var(--p) * 18);
}

.panel :deep(h1) {
  margin: 0 0 calc(var(--p) * 6);
  font-size: 36px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 1px;
}

.panel :deep(h1)::after {
  content: '';
  display: block;
  width: calc(var(--p) * 18);
  height: calc(var(--p) * 4);
  margin-top: calc(var(--p) * 2);
  background: var(--sun);
  border: var(--p) solid var(--text);
}

.panel :deep(p) {
  margin: 0 0 calc(var(--p) * 5);
  line-height: 1.7;
}

.panel :deep(.lead)::first-letter {
  float: left;
  margin: calc(var(--p) * 1) calc(var(--p) * 3) 0 0;
  padding: 0 calc(var(--p) * 2);
  background: var(--sun);
  border: var(--p) solid var(--text);
  color: var(--text);
  font-size: 64px;
  font-weight: 700;
  line-height: 1.1;
}

.panel :deep(.lead) {
  font-size: 22px;
}

.panel :deep(::selection) {
  background: var(--sun);
  color: var(--text);
}
</style>
