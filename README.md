# MyPortfolio — Zaki Nur Faizi

Website portofolio digital yang menampilkan project, keahlian, dan cara menghubungi saya. Dibangun sebagai **website statis** (tanpa panel admin/backend milik sendiri) agar cepat, ringan, dan mudah di-deploy.

## Teknologi

- **Vue 3** (Composition API, `<script setup>`)
- **Vite** (bundler & dev server)
- **Bun** (runtime & package manager)
- **Vue Router** (history mode)
- **CSS** design system terpusat (tanpa framework CSS)
- **Netlify** (hosting & deploy)

## Fitur

- Hero dengan foto profil yang bisa diklik untuk diperbesar (modal).
- Daftar project dengan pratinjau website secara langsung (iframe) untuk setiap kartu.
- Filter kategori, pencarian, dan sorting di halaman project.
- Dark mode (default gelap) dengan preferensi tersimpan.
- Parallax, animasi reveal card saat scroll, progress bar, dan back-to-top.
- Halaman Tentang, Project (detail + navigasi prev/next), dan Kontak.
- Form kontak yang dikirim ke Google Apps Script (eksternal), dengan validasi, animasi Error shake, dan state Loading → Success.
- Ikon merek asli (Gmail, GitHub, Instagram) di halaman kontak.
- Tampilan responsif untuk mobile, tablet, dan desktop.

## Persyaratan

- [Bun](https://bun.sh) (versi terbaru)

## Menjalankan Secara Lokal

```bash
bun install
bun run dev
```

Buka `http://localhost:5173` di browser.

## Build & Preview

```bash
bun run build
bun run preview
```

Hasil build ada di folder `dist/`.

## Deploy ke Netlify

1. Push kode ke repository Git.
2. Di Netlify, buat site baru dari repository tersebut.
3. Atur:
   - **Build command**: `bun run build`
   - **Publish directory**: `dist`
4. Netlify akan otomatis membaca `netlify.toml` dan `_redirects` untuk SPA fallback.

## Struktur Project

```
src/
├── components/   # Komponen UI (header, footer, kartu, form, dll.)
├── composables/  # useProfile, useProjects, useTheme, useParallax, useReveal
├── data/         # profile.json, projects.json, site.json
├── router/       # Konfigurasi route
├── styles/       # tokens.css, base.css, utilities.css
└── views/        # Home, Projects, ProjectDetail, About, Contact, NotFound
```

## Catatan

- Konten (profil, project, teks section) diatur melalui file JSON di `src/data/`. Edit lalu build ulang.
- Backend form kontak (Google Apps Script) **tidak disimpan di repository ini**; URL Web App diisi di `src/data/site.json` (`contact.scriptUrl`) atau env `VITE_CONTACT_SCRIPT_URL` saat build.
- Panduan desain dan aturan kerja ada di `Agent.md` dan `project.md`.

## Lisensi

Hak cipta © 2026 Zaki Nur Faizi. Semua Hak Dilindungi.
