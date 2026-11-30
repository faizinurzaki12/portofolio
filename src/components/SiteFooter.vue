<script setup>
import { useProfile } from '@/composables/useProfile'

const { site } = useProfile()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner text-center">
      <p class="mb-0">{{ site.footerNote }}</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: auto;
  background: var(--primary);
  color: rgba(235, 244, 255, 0.82);
  padding-block: var(--space-5);
}

[data-theme='dark'] .site-footer { color: rgba(226, 232, 240, 0.8); }

.footer-inner p { margin: 0; }
</style>
