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
  color: rgba(235, 244, 255, 0.86);
  padding-block: var(--space-5);
  border-top: 1px solid var(--border);
}

[data-theme='dark'] .site-footer { color: rgba(226, 232, 240, 0.84); }

.footer-inner {
  font-size: 0.8125rem;
  color: rgba(235, 244, 255, 0.68);
}

[data-theme='dark'] .footer-inner { color: rgba(226, 232, 240, 0.6); }
</style>
