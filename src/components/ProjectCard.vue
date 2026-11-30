<script setup>
import { computed } from 'vue'
import TechBadge from './TechBadge.vue'

const props = defineProps({
  project: { type: Object, required: true },
  index: { type: Number, default: 0 },
})

function externalHref(url) {
  return url && /^https?:\/\//i.test(url) ? url : null
}

function domain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return 'Website project'
  }
}

// Pratinjau langsung memakai embedUrl bila ada, kalau tidak pakai demoUrl.
const previewUrl = computed(() => externalHref(props.project.embedUrl) || externalHref(props.project.demoUrl))
</script>

<template>
  <article
    class="card project-card"
    v-reveal
    :style="{ '--reveal-delay': `${Math.min(index, 8) * 70}ms` }"
  >
    <div class="thumb">
      <iframe
        v-if="previewUrl"
        class="thumb-preview"
        :src="previewUrl"
        :title="`Pratinjau langsung ${project.title}`"
        loading="lazy"
        referrerpolicy="no-referrer"
      ></iframe>
      <div v-else class="thumb-empty">
        <span>Pratinjau tidak tersedia</span>
      </div>

      <a
        v-if="externalHref(project.demoUrl)"
        class="thumb-open"
        :href="project.demoUrl"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`Buka website ${project.title} di tab baru`"
      >
        <span class="thumb-domain">{{ domain(project.demoUrl) }}</span>
        <span aria-hidden="true">&nearr;</span>
      </a>

      <span v-if="project.featured" class="featured">Unggulan</span>
    </div>

    <div class="card-body">
      <span class="category">{{ project.category }}</span>
      <h3>
        <router-link :to="`/project/${project.slug}`">{{ project.title }}</router-link>
      </h3>
      <p class="muted small clamp-2">{{ project.description }}</p>

      <div class="badges">
        <TechBadge v-for="tech in project.technologies.slice(0, 4)" :key="tech" :label="tech" />
      </div>

      <div class="card-footer">
        <router-link class="detail-link" :to="`/project/${project.slug}`">Detail &rarr;</router-link>
        <div class="external-links">
          <a v-if="externalHref(project.demoUrl)" :href="project.demoUrl" target="_blank" rel="noopener noreferrer">Demo</a>
          <a v-if="externalHref(project.githubUrl)" :href="project.githubUrl" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
  box-shadow: var(--shadow-lg);
}

.thumb {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--surface);
}

.thumb-preview,
.thumb-empty {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  background: var(--surface-strong);
}

.thumb-empty {
  display: grid;
  place-items: center;
  color: var(--muted);
  font-size: 0.875rem;
}

.thumb-open {
  position: absolute;
  bottom: var(--space-3);
  left: var(--space-3);
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  max-width: calc(100% - var(--space-6));
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  background: rgba(15, 23, 42, 0.78);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 600;
  text-decoration: none;
  box-shadow: var(--shadow-sm);
}

.thumb-open:hover {
  background: var(--accent);
  color: var(--accent-contrast);
}

.thumb-domain {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.featured {
  position: absolute;
  top: var(--space-3);
  right: var(--space-3);
  padding: 4px 10px;
  border-radius: var(--pill);
  background: var(--accent);
  color: var(--accent-contrast);
  font-size: 0.7rem;
  font-weight: 600;
}

.card-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: var(--space-5);
}

.category {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
}

.card-body h3 {
  margin-top: var(--space-2);
  font-size: 1.15rem;
}

.card-body h3 a { color: var(--text); }
.card-body h3 a:hover { color: var(--accent); }

.card-body p { margin-top: var(--space-3); }

.badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-top: auto;
  padding-top: var(--space-4);
  border-top: 1px solid var(--border);
  font-size: 0.875rem;
  font-weight: 600;
}

.external-links {
  display: flex;
  gap: var(--space-3);
  font-size: 0.8125rem;
  font-weight: 500;
}

.external-links a { color: var(--muted); }
.external-links a:hover { color: var(--accent); }
</style>
