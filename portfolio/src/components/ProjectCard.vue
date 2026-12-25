<script setup lang="ts">
defineProps<{
  title: string
  text: string
  tags: string[]
  url: string
}>()
</script>

<template>
  <article class="card">
    <h2 class="card__title">{{ title }}</h2>
    <p class="card__text">{{ text }}</p>
    <ul class="card__tags">
      <li v-for="tag in tags" :key="tag" class="card__tag">{{ tag }}</li>
    </ul>
    <a class="card__link" :href="url" target="_blank" rel="noopener">Bekijk op GitHub</a>
  </article>
</template>

<style scoped>
.card {
  --p: var(--pixel);
  padding: calc(var(--p) * 4) calc(var(--p) * 5);
  background: var(--cloud-shade);
  border: var(--p) solid var(--text);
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

.card__title {
  margin: 0 0 calc(var(--p) * 2);
  font-size: 26px;
  font-weight: 700;
  line-height: 1.2;
}

.card__text {
  margin: 0 0 calc(var(--p) * 3);
  font-size: 18px;
}

.card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: calc(var(--p) * 2);
  margin: 0 0 calc(var(--p) * 4);
  padding: 0;
  list-style: none;
}

.card__tag {
  padding: 0 calc(var(--p) * 2);
  background: var(--sun);
  border: var(--p) solid var(--text);
  font-size: 15px;
  line-height: 1.6;
}

.card__link {
  display: inline-block;
  padding: var(--p) calc(var(--p) * 3);
  background: var(--text);
  color: var(--panel);
  font-size: 16px;
  text-decoration: none;
}

.card__link:hover,
.card__link:focus-visible {
  background: var(--sun);
  color: var(--text);
  outline: var(--p) solid var(--text);
}
</style>
