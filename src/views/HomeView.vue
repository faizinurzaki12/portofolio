<script setup>
import { useProfile } from '@/composables/useProfile'
import { useProjects } from '@/composables/useProjects'
import ProfilePhoto from '@/components/ProfilePhoto.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import SectionHeading from '@/components/SectionHeading.vue'

const { profile, site } = useProfile()
const { getFeaturedProjects } = useProjects()
const featured = getFeaturedProjects(3)
</script>

<template>
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy" v-reveal>
        <span class="eyebrow">{{ site.hero.eyebrow }}</span>
        <h1>Halo, saya <span class="accent">{{ profile.name }}</span></h1>
        <p class="hero-role">{{ profile.title }}</p>
        <p class="lead muted">{{ profile.tagline }}</p>

        <div class="cluster hero-actions">
          <router-link class="btn btn-primary" :to="site.hero.primaryCta.to">{{ site.hero.primaryCta.label }}</router-link>
          <router-link class="btn btn-outline" :to="site.hero.secondaryCta.to">{{ site.hero.secondaryCta.label }}</router-link>
        </div>

        <p class="small muted availability">
          <span class="dot" aria-hidden="true"></span>
          {{ profile.availability }} &middot; {{ profile.location }}
        </p>
      </div>

      <div class="hero-parallax">
        <div class="hero-visual" v-reveal>
          <ProfilePhoto :image="profile.avatar" :name="profile.name" />
        </div>
      </div>
    </div>

    <div class="container highlight-row" v-reveal>
      <div v-for="item in site.highlights" :key="item.label" class="highlight">
        <strong>{{ item.value }}</strong>
        <span class="small muted">{{ item.label }}</span>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <SectionHeading
        eyebrow="Karya Pilihan"
        title="Project terbaru"
        subtitle="Beberapa project yang saya kerjakan belakangan ini."
      />
      <div class="project-grid">
        <ProjectCard
          v-for="(project, index) in featured"
          :key="project.slug"
          :project="project"
          :index="index"
        />
      </div>
      <div class="text-center more-wrapper">
        <router-link class="btn btn-outline" to="/project">Lihat semua project &rarr;</router-link>
      </div>
    </div>
  </section>

  <section class="section cta-section">
    <div class="container">
      <div class="card cta-card" v-reveal>
        <div>
          <span class="eyebrow">Mari berkolaborasi</span>
          <h2>Punya ide menarik?</h2>
          <p class="muted">Saya dengan senang hati mendiskusikan project atau sekadar berkenalan.</p>
        </div>
        <router-link class="btn btn-primary" to="/contact">Hubungi saya</router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-block: var(--space-9) var(--space-8);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: var(--space-8);
}

.accent { color: var(--accent); white-space: nowrap; display: inline-block; }

.hero-role {
  margin-top: var(--space-2);
  font-size: clamp(1.25rem, 2.5vw, 1.6rem);
  font-weight: 600;
  color: var(--text);
}

.lead {
  max-width: 52ch;
  margin-top: var(--space-4);
  font-size: 1.0625rem;
}

.hero-actions { margin-top: var(--space-6); }

.availability {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-6);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.14);
}

.hero-parallax {
  transform: translate3d(0, calc(var(--scroll-y, 0px) * 0.06), 0);
  will-change: transform;
}

.hero-visual {
  display: grid;
  place-items: center;
  width: min(340px, 80vw);
  margin-inline: auto; /* Revisi 1: foto benar-benar di tengah, termasuk di mobile */
}

.highlight-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-4);
  margin-top: var(--space-9);
  padding-top: var(--space-6);
  border-top: 1px solid var(--border);
}

.highlight {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
}

.highlight strong {
  font-size: 1.75rem;
  letter-spacing: -0.03em;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-5);
}

.more-wrapper { margin-top: var(--space-7); }

.cta-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-6);
  padding: var(--space-7);
  background: var(--surface);
}

.cta-card h2 { margin-block: var(--space-3) var(--space-2); }
.cta-card p { margin: 0; }

@media (prefers-reduced-motion: reduce) {
  .hero-parallax { transform: none; }
}

@media (max-width: 960px) {
  .hero-grid { grid-template-columns: 1fr; text-align: center; }
  .hero-copy { grid-row: 2; display: flex; flex-direction: column; align-items: center; }
  .lead { margin-inline: auto; }
  .availability { justify-content: center; }
  .hero-parallax { grid-row: 1; }
  .project-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .hero { padding-top: var(--space-7); }
  .highlight-row { grid-template-columns: 1fr; gap: var(--space-4); }
  .project-grid { grid-template-columns: 1fr; }
  .cta-card { flex-direction: column; align-items: flex-start; padding: var(--space-5); }
}
</style>
