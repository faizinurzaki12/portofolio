<script setup>
import { useProjects } from '@/composables/useProjects'
import ProjectCard from '@/components/ProjectCard.vue'
import SectionHeading from '@/components/SectionHeading.vue'

const { allProjects } = useProjects()
</script>

<template>
  <section class="section">
    <div class="container">
      <SectionHeading
        eyebrow="Portofolio"
        title="Semua project"
        :subtitle="`Ada ${allProjects.length} project yang bisa Anda jelajahi.`"
      />

      <div class="project-grid">
        <ProjectCard
          v-for="(project, index) in allProjects"
          :key="project.slug"
          :project="project"
          :index="index"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.project-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-5);
}

@media (max-width: 960px) {
  .project-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .project-grid { grid-template-columns: 1fr; }
}
</style>
