<template>
  <section class="section not-found">
    <div class="container text-center">
      <span class="code" aria-hidden="true">404</span>
      <h1>Halaman tidak ditemukan</h1>
      <p class="muted">Halaman yang Anda cari tidak tersedia atau sudah dipindahkan.</p>
      <div class="cluster actions">
        <router-link class="btn btn-primary" to="/">Kembali ke beranda</router-link>
        <router-link class="btn btn-outline" to="/project">Lihat project</router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.not-found { padding-block: var(--space-9); }

.code {
  display: block;
  font-size: clamp(5rem, 16vw, 9rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.06em;
  color: var(--accent);
  opacity: 0.85;
}

h1 { margin-top: var(--space-4); }
p { max-width: 46ch; margin: var(--space-4) auto var(--space-6); }
.actions { justify-content: center; }
</style>
