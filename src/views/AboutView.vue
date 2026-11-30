<script setup>
import { computed } from 'vue'
import { useProfile } from '@/composables/useProfile'
import { useProjects } from '@/composables/useProjects'
import ProfilePhoto from '@/components/ProfilePhoto.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import TechBadge from '@/components/TechBadge.vue'

const { profile, site } = useProfile()
const { allProjects } = useProjects()

// Buka composer Gmail dengan alamat tujuan dan draf pesan kolaborasi.
const gmailComposeUrl = computed(() => {
  const subject = 'Ingin bekerja sama / kolaborasi'
  const body = [
    `Halo ${profile.name},`,
    '',
    'Saya menemukan portofolio Anda dan tertarik untuk berdiskusi mengenai kolaborasi project.',
    'Boleh kita bahas lebih lanjut?',
    '',
    'Terima kasih.',
  ].join('\n')

  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: profile.email,
    su: subject,
    body,
  })

  return `https://mail.google.com/mail/?${params.toString()}`
})
</script>

<template>
  <section class="section">
    <div class="container about-grid">
      <div class="profile-column" v-reveal>
        <div class="card profile-card">
          <ProfilePhoto class="about-avatar" :image="profile.avatar" :name="profile.name" />
          <h2>{{ profile.name }}</h2>
          <p class="muted">{{ profile.title }}</p>
          <span class="availability"><span class="dot" aria-hidden="true"></span>{{ profile.availability }}</span>
          <hr class="divider" />
          <dl class="facts">
            <div><dt>Lokasi</dt><dd>{{ profile.location }}</dd></div>
            <div><dt>Email</dt><dd>{{ profile.email }}</dd></div>
            <div><dt>Project</dt><dd>{{ allProjects.length }} selesai</dd></div>
          </dl>
          <a
            class="btn btn-primary w-full"
            :href="gmailComposeUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hubungi via Email
          </a>
        </div>
      </div>

      <div class="content-column">
        <SectionHeading :eyebrow="site.about.eyebrow" :title="site.about.title" />
        <div v-reveal>
          <p v-for="(paragraph, index) in profile.bio" :key="index">{{ paragraph }}</p>
        </div>

        <div class="skills" v-reveal>
          <h3>{{ site.about.skillsTitle }}</h3>
          <div class="badges">
            <TechBadge v-for="skill in profile.skills" :key="skill" :label="skill" />
          </div>
        </div>

        <div class="cta-inline card" v-reveal>
          <div>
            <strong>Ingin bekerja bersama?</strong>
            <p class="small muted">Hubungi saya lewat halaman kontak.</p>
          </div>
          <router-link class="btn btn-outline btn-sm" to="/contact">Ke kontak &rarr;</router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: var(--space-7);
  align-items: start;
}

.profile-card { padding: var(--space-6); text-align: center; }

.about-avatar {
  width: 156px;
  margin: 0 auto var(--space-5);
}

.profile-card h2 { font-size: 1.4rem; margin-top: var(--space-2); white-space: nowrap; }
.profile-card > p { margin-block: var(--space-1) var(--space-3); }

.availability {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 0.8125rem;
  color: var(--muted);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
}

.facts {
  display: grid;
  gap: var(--space-3);
  margin: 0 0 var(--space-5);
  text-align: left;
}

.facts div { display: flex; justify-content: space-between; gap: var(--space-3); font-size: 0.875rem; }
.facts dt { color: var(--muted); }
.facts dd { margin: 0; font-weight: 600; text-align: right; word-break: break-all; }

.w-full { width: 100%; }

.content-column > div:first-of-type p { color: var(--muted); }

.skills { margin-top: var(--space-7); }
.skills h3 { margin-bottom: var(--space-4); }
.badges { display: flex; flex-wrap: wrap; gap: var(--space-2); }

.cta-inline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-7);
  padding: var(--space-4) var(--space-5);
}

.cta-inline p { margin: 4px 0 0; }

@media (max-width: 900px) {
  .about-grid { grid-template-columns: 1fr; }
  .profile-column { max-width: 420px; }
}
</style>
