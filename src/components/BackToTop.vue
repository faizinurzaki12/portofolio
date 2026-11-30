<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > 400
}

function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <transition name="fade">
    <button v-if="visible" class="back-to-top" type="button" aria-label="Kembali ke atas" @click="toTop">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d="M12 19V5m0 0-6 6m6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
  </transition>
</template>

<style scoped>
.back-to-top {
  position: fixed;
  right: var(--space-5);
  bottom: var(--space-5);
  z-index: 800;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: var(--surface-strong);
  color: var(--text);
  box-shadow: var(--shadow);
  transition: transform var(--duration-fast) var(--ease), color var(--duration-fast) var(--ease);
}

.back-to-top:hover {
  transform: translateY(-3px);
  color: var(--accent);
}

.fade-enter-active,
.fade-leave-active { transition: opacity var(--duration) var(--ease), transform var(--duration) var(--ease); }
.fade-enter-from,
.fade-leave-to { opacity: 0; transform: translateY(8px); }
</style>
