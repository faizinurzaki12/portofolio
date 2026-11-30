<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import BackToTop from '@/components/BackToTop.vue'
import ScrollProgress from '@/components/ScrollProgress.vue'
import { initParallax, destroyParallax } from '@/composables/useParallax'

const route = useRoute()

onMounted(initParallax)
onBeforeUnmount(destroyParallax)
</script>

<template>
  <a class="skip-link" href="#main-content">Lewati ke konten utama</a>

  <div class="page-parallax" aria-hidden="true"></div>

  <ScrollProgress />
  <SiteHeader />

  <main id="main-content">
    <router-view v-slot="{ Component }">
      <transition name="route-fade" mode="out-in">
        <component :is="Component" :key="route.fullPath" />
      </transition>
    </router-view>
  </main>

  <SiteFooter />
  <BackToTop />
</template>

<style scoped>
.page-parallax {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.page-parallax::before,
.page-parallax::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.32;
  transform: translate3d(0, calc(var(--scroll-y, 0px) * 0.13), 0);
  will-change: transform;
}

.page-parallax::before {
  width: 420px;
  height: 420px;
  top: -150px;
  left: -120px;
  background: #dbeafe;
}

.page-parallax::after {
  width: 360px;
  height: 360px;
  top: 42%;
  right: -130px;
  background: #e2e8f0;
}

[data-theme='dark'] .page-parallax::before,
[data-theme='dark'] .page-parallax::after {
  opacity: 0.16;
}

[data-theme='dark'] .page-parallax::before { background: #1e3a8a; }
[data-theme='dark'] .page-parallax::after { background: #0369a1; }

main,
footer {
  position: relative;
  z-index: 1;
}

@media (prefers-reduced-motion: reduce) {
  .page-parallax::before,
  .page-parallax::after {
    transform: none;
  }
}
</style>
