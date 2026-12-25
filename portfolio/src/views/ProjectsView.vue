<script setup lang="ts">
import PagePanel from '@/components/PagePanel.vue'
import ProjectCard from '@/components/ProjectCard.vue'
</script>

<template>
  <PagePanel>
    <h1>Log</h1>
    <p class="lead">
      Elk project is een stap omhoog. Sommige stappen zijn klein, andere
      voelen als een hele berg.
    </p>
    <p>
      Hier houd ik bij waar ik ben geweest. De top is nog niet in zicht,
      maar het uitzicht wordt elke keer mooier. Veel bergen zijn er nog niet eens, maar ik hoop er veel toe te voegen in de toekomst. 
    </p>


    <ProjectCard
      title="ChunkBlock"
      text="Een Minecraft-plugin voor land claimen per chunk. Elk team begint met één chunk en groeit door te levelen. Zelfbedacht maar geinspireerd door SuperiorSkyblock."
      :tags="['Java', 'Maven', 'SQLite', 'Minecraft']"
      url="https://github.com/JasperH053/ChunkBlock"
    />
  </PagePanel>
</template>
