<script setup>
import { computed } from 'vue'
import { useProjects } from '@/composables/useProjects'
import TechBadge from '@/components/TechBadge.vue'
import NotFoundView from './NotFoundView.vue'

const props = defineProps({
  slug: { type: String, required: true },
})

const { getProjectBySlug, getAdjacentProjects, formatDate } = useProjects()
const project = computed(() => getProjectBySlug(props.slug))
const adjacent = computed(() => (project.value ? getAdjacentProjects(props.slug) : { previous: null, next: null }))

function externalHref(url) {
  return url && url !== '#' && /^https?:\/\//i.test(url) ? url : null
}

const embedUrl = computed(() => externalHref(project.value?.embedUrl))
const demoHref = computed(() => externalHref(project.value?.demoUrl))
const githubHref = computed(() => externalHref(project.value?.githubUrl))
</script>

<template>
  <NotFoundView v-if="!project" />

  <article v-else class="section detail-section">
    <div class="container-narrow">
      <router-link class="back-link" to="/project">&larr; Kembali ke daftar project</router-link>

      <header class="detail-header" v-reveal>
        <div class="cluster meta">
          <span class="eyebrow">{{ project.category }}</span>
          <span class="small muted">{{ formatDate(project.date) }}</span>
          <span v-if="project.role" class="small muted">{{ project.role }}</span>
        </div>
        <h1>{{ project.title }}</h1>
        <p class="lead muted">{{ project.description }}</p>
        <p v-if="project.team" class="team-note">Dikerjakan bersama {{ project.team }}</p>
        <div class="badges">
          <TechBadge v-for="tech in project.technologies" :key="tech" :label="tech" />
        </div>
      </header>

      <div class="card preview" v-reveal>
        <iframe
          v-if="embedUrl"
          :src="embedUrl"
          :title="`Preview ${project.title}`"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>

        <div v-else-if="demoHref" class="preview-link">
          <span class="preview-icon" aria-hidden="true">&nearr;</span>
          <div>
            <strong>Project ini ditampilkan lewat tautan</strong>
            <p class="small muted">Buka demo di tab baru untuk melihat project secara langsung.</p>
          </div>
          <a class="btn btn-primary btn-sm" :href="demoHref" target="_blank" rel="noopener noreferrer">
            Buka project &nearr;
          </a>
        </div>

        <div v-else class="preview-link">
          <span class="preview-icon" aria-hidden="true">i</span>
          <div>
            <strong>Belum ada tautan project</strong>
            <p class="small muted">Tambahkan `embedUrl` atau `demoUrl` pada data project untuk menampilkannya di sini.</p>
          </div>
        </div>

        <div v-if="embedUrl" class="preview-caption">
          <span class="small muted">Preview langsung dari demo project</span>
          <a :href="embedUrl" target="_blank" rel="noopener noreferrer">Buka di tab baru &nearr;</a>
        </div>
      </div>

      <section class="detail-body" v-reveal>
        <div class="cluster links">
          <a v-if="demoHref" class="btn btn-primary" :href="demoHref" target="_blank" rel="noopener noreferrer">
            Lihat demo &nearr;
          </a>
          <a v-if="githubHref" class="btn btn-outline" :href="githubHref" target="_blank" rel="noopener noreferrer">
            Repository GitHub &nearr;
          </a>
        </div>
      </section>

      <nav class="adjacent" aria-label="Project sebelumnya dan berikutnya" v-reveal>
        <router-link v-if="adjacent.previous" class="adjacent-link" :to="`/project/${adjacent.previous.slug}`">
          <span class="small muted">&larr; Project sebelumnya</span>
          <strong>{{ adjacent.previous.title }}</strong>
        </router-link>
        <router-link v-if="adjacent.next" class="adjacent-link text-right" :to="`/project/${adjacent.next.slug}`">
          <span class="small muted">Project berikutnya &rarr;</span>
          <strong>{{ adjacent.next.title }}</strong>
        </router-link>
      </nav>
    </div>
  </article>
</template>

<style scoped>
.detail-section { padding-top: var(--space-7); }

.back-link {
  display: inline-block;
  margin-bottom: var(--space-6);
  font-size: 0.875rem;
  font-weight: 600;
}

.detail-header h1 { margin-top: var(--space-3); }
.detail-header .lead { margin-top: var(--space-4); }
.team-note {
  display: inline-flex;
  align-items: center;
  margin-top: var(--space-3);
  padding: 6px 12px;
  border-radius: var(--pill);
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.8125rem;
  font-weight: 600;
}
.badges { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-5); }

.preview {
  overflow: hidden;
  margin-block: var(--space-7) var(--space-5);
}

.preview iframe {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 0;
  background: var(--surface);
}

.preview-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  border-top: 1px solid var(--border);
  font-size: 0.8125rem;
}

.preview-link {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-4);
  padding: var(--space-7) var(--space-5);
}

.preview-link > div {
  flex: 1 1 240px;
}

.preview-link p {
  margin: var(--space-1) 0 0;
}

.preview-icon {
  display: grid;
  place-items: center;
  flex: 0 0 52px;
  height: 52px;
  border-radius: var(--radius);
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 1.25rem;
  font-weight: 700;
}

.links { margin-top: var(--space-4); }

.adjacent {
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-8);
  padding-top: var(--space-6);
  border-top: 1px solid var(--border);
}

.adjacent-link {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  color: var(--text);
  max-width: 45%;
}

.adjacent-link:hover strong { color: var(--accent); }
.adjacent-link strong { transition: color var(--duration-fast) var(--ease); }
</style>
