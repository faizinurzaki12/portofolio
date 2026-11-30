<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { useProfile } from '@/composables/useProfile'
import BrandIcon from './BrandIcon.vue'

const { profile } = useProfile()
const toast = ref('')
const toastVisible = ref(false)
let toastTimer = null

const links = computed(() => [
  { key: 'github', label: 'GitHub', value: 'Lihat profil GitHub', href: profile.github },
  { key: 'instagram', label: 'Instagram', value: 'Ikuti di Instagram', href: profile.instagram },
])

function showToast(message) {
  toast.value = message
  toastVisible.value = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastVisible.value = false
  }, 2200)
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    showToast('Alamat email berhasil disalin')
  } catch (e) {
    showToast(`Email: ${profile.email}`)
  }
}

onBeforeUnmount(() => clearTimeout(toastTimer))
</script>

<template>
  <div class="contact-grid">
    <button class="card contact-card" type="button" v-reveal @click="copyEmail">
      <span class="contact-icon"><BrandIcon name="gmail" /></span>
      <span>
        <strong>Email</strong>
        <small class="muted">{{ profile.email }}</small>
      </span>
      <span class="arrow" aria-hidden="true">&#10697;</span>
    </button>

    <a
      v-for="link in links.filter((item) => item.href)"
      :key="link.key"
      class="card contact-card"
      :href="link.href"
      target="_blank"
      rel="noopener noreferrer"
      v-reveal
    >
      <span class="contact-icon"><BrandIcon :name="link.key" /></span>
      <span>
        <strong>{{ link.label }}</strong>
        <small class="muted">{{ link.value }}</small>
      </span>
      <span class="arrow" aria-hidden="true">&nearr;</span>
    </a>

    <transition name="fade">
      <div v-if="toastVisible" class="toast" :class="{ 'is-visible': toastVisible }" role="status">{{ toast }}</div>
    </transition>
  </div>
</template>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--space-4);
}

.contact-card {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-5);
  text-align: left;
  color: var(--text);
  width: 100%;
}

.contact-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: var(--shadow);
  color: var(--text);
}

.contact-icon {
  display: grid;
  place-items: center;
  flex: 0 0 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  background: var(--accent-soft);
  color: var(--text);
}

.contact-card strong,
.contact-card small {
  display: block;
}

.contact-card small {
  margin-top: 2px;
  word-break: break-all;
}

.arrow {
  margin-left: auto;
  color: var(--muted);
}

.fade-enter-active,
.fade-leave-active { transition: opacity var(--duration) var(--ease); }
.fade-enter-from,
.fade-leave-to { opacity: 0; }
</style>
