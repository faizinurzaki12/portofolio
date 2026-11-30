<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps({
  image: { type: String, default: '' },
  name: { type: String, required: true },
})

const imageFailed = ref(false)
const isOpen = ref(false)
const trigger = ref(null)
const closeButton = ref(null)
let previousOverflow = ''

function open() {
  isOpen.value = true
}

function close() {
  isOpen.value = false
}

function onKeydown(event) {
  if (isOpen.value && event.key === 'Escape') close()
}

watch(isOpen, async (open) => {
  if (open) {
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeydown)
    await nextTick()
    closeButton.value?.focus()
  } else {
    document.body.style.overflow = previousOverflow
    window.removeEventListener('keydown', onKeydown)
    trigger.value?.focus()
  }
})

onBeforeUnmount(() => {
  document.body.style.overflow = previousOverflow
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="photo-wrap">
    <button
      ref="trigger"
      class="photo-trigger"
      type="button"
      :aria-label="`Perbesar foto ${props.name}`"
      @click="open"
    >
      <img
        v-if="props.image && !imageFailed"
        :src="props.image"
        :alt="`Foto ${props.name}`"
        @error="imageFailed = true"
      />
      <span v-else class="photo-fallback" aria-hidden="true">{{ props.name.charAt(0) }}</span>
      <span class="zoom-hint" aria-hidden="true">&#10530; Perbesar</span>
    </button>

    <Teleport to="body">
      <div v-if="isOpen" class="photo-overlay" @click.self="close">
        <div
          class="photo-dialog"
          role="dialog"
          aria-modal="true"
          :aria-label="`Foto ${props.name} diperbesar`"
        >
          <button ref="closeButton" class="photo-close" type="button" aria-label="Tutup foto" @click="close">
            &times;
          </button>
          <img
            v-if="props.image && !imageFailed"
            class="photo-large"
            :src="props.image"
            :alt="`Foto ${props.name} ukuran penuh`"
          />
          <span v-else class="photo-fallback photo-fallback-large" aria-hidden="true">{{ props.name.charAt(0) }}</span>
          <p class="photo-caption">{{ props.name }}</p>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.photo-wrap {
  width: 100%;
}

.photo-trigger {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 1;
  padding: 0;
  overflow: hidden;
  border: 6px solid var(--surface-strong);
  border-radius: 50%;
  background: var(--accent-soft);
  box-shadow: var(--shadow-lg);
  cursor: zoom-in;
}

.photo-trigger img,
.photo-fallback {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.photo-fallback {
  display: grid;
  place-items: center;
  background: var(--primary);
  color: #f8fafc;
  font-size: 4rem;
  font-weight: 700;
}

.zoom-hint {
  position: absolute;
  bottom: 12%;
  left: 50%;
  transform: translateX(-50%);
  padding: 5px 12px;
  border-radius: var(--pill);
  background: rgba(15, 23, 42, 0.7);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 200ms var(--ease);
}

.photo-trigger:hover .zoom-hint,
.photo-trigger:focus-visible .zoom-hint {
  opacity: 1;
}

.photo-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: var(--space-5);
  background: rgba(0, 0, 0, 0.86);
}

.photo-dialog {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  max-width: min(90vw, 720px);
  max-height: 90vh;
}

.photo-large,
.photo-fallback-large {
  display: block;
  max-width: 100%;
  max-height: 78vh;
  border-radius: var(--radius);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5);
  object-fit: contain;
}

.photo-fallback-large {
  width: min(70vw, 420px);
  aspect-ratio: 1;
}

.photo-close {
  position: absolute;
  top: -14px;
  right: -14px;
  z-index: 1;
  width: 42px;
  height: 42px;
  border: 0;
  border-radius: 50%;
  background: var(--surface-strong);
  color: var(--text);
  font-size: 1.6rem;
  line-height: 1;
  cursor: pointer;
  box-shadow: var(--shadow);
}

.photo-caption {
  margin: 0;
  color: #f8fafc;
  font-size: 0.875rem;
  font-weight: 600;
}

@media (max-width: 640px) {
  .photo-close {
    top: -8px;
    right: -8px;
    width: 36px;
    height: 36px;
  }
}
</style>
