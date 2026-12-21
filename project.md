# Project Documentation - MyPortfolio (Vue + Bun)

Dokumen ini menjelaskan kondisi project **setelah Plan 1, Update 1-6, dan Revisi 1 dieksekusi**: migrasi dari HTML/CSS/JavaScript vanilla + Supabase menjadi website **statis** berbasis **Vue 3 + Vite + Bun**, tanpa panel admin dan tanpa backend milik sendiri. Update 1 menambahkan parallax, reveal card saat scroll, warna putih yang lebih lembut, hosting Netlify saja, serta penyesuaian kontak. Update 2 menambahkan preview iframe/link project, footer terpusat, dan menyederhanakan halaman kontak. Update 3 mengisi data dengan 5 project nyata, merapikan kalimat, dan menandai project MTs Darussalam sebagai pekerjaan tim TEFA. Update 4 menambahkan animasi foto profil ala bun.dev, palet `#E5E4E2` / hitam, kartu project tanpa gambar (link saja), dan form kontak berbasis Google Apps Script. Update 5 menghapus animasi foto, menggantinya dengan klik foto untuk memperbesar, mengubah semua kartu project menjadi pratinjau iframe langsung, serta memakai ikon merek asli di halaman kontak. Update 6 menjadikan **dark sebagai tema default**, mengubah tombol email di Tentang menjadi **composer Gmail dengan draf kolaborasi**, memindahkan foto ke atas deskripsi di mobile, menghilangkan Error shake setelah form sukses, memastikan data masuk ke **Sheet1 tanpa sheet baru** disertai panduan **notifikasi HP** (Telegram/email), serta menambah project **KadoinKlik** (kartu ucapan + photobooth). Revisi 1 memusatkan foto hero di mobile dan **menghapus kartu pencarian/filter** dari halaman project beserta kode yang tidak terpakai.

> Tidak ada `git add`, `git commit`, atau `git push` yang dijalankan. Semua perubahan masih ada di working directory untuk Anda tinjau.

---

## 1. Ringkasan Perubahan

| Aspek | Sebelum | Sesudah |
|---|---|---|
| Runtime | File HTML statis + CDN | **Bun + Vite**, build menghasilkan `dist/` |
| Framework | JavaScript vanilla | **Vue 3** (Composition API, `<script setup>`) |
| Routing | URL clean per file HTML + query `?id=` | **Vue Router** history mode: `/`, `/project`, `/project/:slug`, `/about`, `/contact`, `404` |
| Data | Supabase (5 tabel, anon key, CRUD, auth) | **JSON statis** di `src/data/` |
| Halaman | Publik + 5 halaman admin + login + error HTML | Publik saja; `NotFoundView` untuk 404 |
| Styling | CSS inline per halaman + Bootstrap CDN | Design system terpusat di `src/styles/`, tanpa Bootstrap |
| Interaksi | Dark mode, pagination, skeleton | Dark mode, **parallax**, **reveal card saat scroll** (stagger), progress bar, back-to-top, copy email, toast, drawer mobile (filter/search/sort/pagination dihapus di Revisi 1) |
| Kontak | Form kirim ke Supabase | Kartu email/GitHub/Instagram + copy email (WhatsApp & kartu kolaborasi dihapus) **dan form baru via Google Apps Script** → Google Sheet |
| Detail project | Teks panjang + gambar cover | **Iframe** jika `embedUrl` ada, jika tidak tautan demo; deskripsi ringkas tetap di header; catatan tim jika ada field `team` |
- Update 8: data project menjadi **5 project** (KadoinKlik dihapus). Unggulan 3: **Museum SMKN 4 Tasikmalaya**, **Buku Tamu Digital (eGuestBook)**, **Catatan Keuangan**. Lainnya: Absensi Irma, Website Sekolah MTs Darussalam. Diurutkan berdasarkan `date` DESC; website MTs Darussalam tercatat sebagai pekerjaan tim bersama **tim TEFA**.
| Foto profil | Statis | Animasi starburst (Update 4) **dihapus di Update 5** → foto bisa **diklik untuk diperbesar** (modal; beranda & tentang) |
| Ikon kontak | Teks `@` / `GH` / `IG` | **Ikon merek SVG asli**: Gmail, GitHub, Instagram |
| Tema | Off-white `#f7f8fa` / navy `#111827` | Light **`#E5E4E2`**, dark **`#000000`** - **dark default sejak Update 6** |
| Email di Tentang | `mailto:` | **Composer Gmail** tab baru dengan subjek/body kolaborasi (Update 6) |
| Form setelah sukses | Error shake masih bisa muncul pada kolom kosong | Kolom kosong dan **tanpa shake/error** (Update 6) |
| Penyimpanan kontak | Supabase / sheet baru | Satu baris di **Sheet1**, tidak pernah membuat sheet baru + notifikasi HP opsional (Update 6) |
| Footer | Hak cipta + keterangan build | Hak cipta saja, **text-align: center** |
| Hosting | Netlify / Vercel | **Netlify saja** |

Keputusan desain dan aturan kerja juga ditulis di **`Agent.md`**.

---

## 2. Teknologi & Dependensi

- **Bun** 1.4.4 sebagai runtime/package manager.
- **Vue 3** `^3.5.13` + **Vue Router 4** `^4.5.0`.
- **Vite 6** + `@vitejs/plugin-vue`.
- Tanpa TypeScript, tanpa Bootstrap, tanpa Supabase, tanpa CDN eksternal.
- `package.json` berisi script:
  - `bun run dev` → `vite`
  - `bun run build` → `vite build`
  - `bun run preview` → `vite preview`
- `bun.lock` dihasilkan oleh `bun install`.

Routing history membutuhkan rewrite ke `index.html`. Khusus **Netlify**:
- `netlify.toml` → build `bun run build`, publish `dist`, `BUN_VERSION = 1.4.4`, redirect `/* → /index.html (200)`.
- `public/_redirects` → fallback redirect Netlify: `/* /index.html 200`.
- File `vercel.json` sudah dihapus.

---

## 3. Struktur File

```text
portofolio/
├── Agent.md                  design brief + aturan agen
├── TASKS.md                  daftar tugas & aturan git
├── project.md                dokumentasi ini
├── package.json
├── bun.lock
├── vite.config.js
├── netlify.toml              konfigurasi build & redirect Netlify
├── index.html                shell Vue + theme bootstrap anti-flash
├── .gitignore                node_modules/, dist/, log
├── apps-script/
│   ├── Code.gs               backend Web App: doGet (JSONP) + doPost → Sheet1 (tanpa sheet baru) + notifikasi Telegram/email
│   └── README.md             cara deploy, Web App URL, dan notifikasi HP (Telegram/email)
│
├── public/
│   ├── _redirects            Netlify SPA fallback
│   ├── favicon.svg
│   └── images/               hanya `zaki.jpg` (foto profil) + `avatar.svg` cadangan; cover project dihapus
│
└── src/
    ├── main.js               mount Vue, router, directive reveal, import CSS
    ├── App.vue               layout: skip-link, backdrop parallax, progress, header, router-view, footer, back-to-top
    ├── router/index.js       6 route + dynamic document.title
    ├── styles/
    │   ├── tokens.css        CSS variables light/dark
    │   ├── base.css          reset, tipografi, tombol, kartu, badge, animasi
    │   └── utilities.css     helper layout, clamp, skip-link, section heading
    ├── data/
    │   ├── profile.json      identitas, bio, skills, kontak
    │   ├── projects.json     5 project statis (data nyata; Update 8: KadoinKlik dihapus, 3 unggulan disetel)
    │   └── site.json         brand, nav, CTA, highlight, teks section, konfigurasi form kontak
    ├── composables/
    │   ├── useProfile.js     profile + site (tanpa WhatsApp)
    │   ├── useProjects.js    sort, filter, kategori, adjacent, format tanggal
    │   ├── useTheme.js       localStorage portfolio-theme + toggle (default dark sejak Update 6)
    │   ├── useReveal.js      IntersectionObserver directive v-reveal
    │   └── useParallax.js    CSS var --scroll-y untuk efek parallax
    ├── components/
    │   ├── SiteHeader.vue    sticky header + nav desktop + drawer mobile
    │   ├── ThemeToggle.vue   tombol ☾/☀
    │   ├── ProfilePhoto.vue  foto profil yang bisa diklik → modal pembesaran (beranda & tentang)
    │   ├── BrandIcon.vue     SVG ikon merek asli Gmail/GitHub/Instagram (kontak)
    │   ├── ScrollProgress.vue
    │   ├── BackToTop.vue
    │   ├── SiteFooter.vue
    │   ├── SectionHeading.vue
    │   ├── TechBadge.vue
    │   ├── ProjectCard.vue
    │   ├── ContactLinks.vue  kartu kontak + copy email + toast
    │   └── ContactForm.vue   form Nama/Email/Alamat/Deskripsi/Keperluan + validasi + state kirim
    └── views/
        ├── HomeView.vue
        ├── ProjectsView.vue
        ├── ProjectDetailView.vue
        ├── AboutView.vue
        ├── ContactView.vue
        └── NotFoundView.vue
```

File lama yang dihapus dari working directory: `admin/`, `assets/`, `login.html`, `404.html`, `500.html`, `about.html`, `contact.html`, `project.html`, `project-detail.html`, `project-detail-p.html`. Penghapusan ini **belum di-stage**.

---

## 4. Desain & Layout

### 4.1 Karakter

**Minimalis Modern**: bersih, lega, profesional, tetap mempertahankan navy `#2c3e50` sebagai identitas lama. Tidak ada Bootstrap; semua komponen dibangun dengan CSS scoped + token global.

### 4.2 Token Warna

Terang (Update 4: sesuai kode warna yang diminta):
`--bg #E5E4E2`, `--surface #f2f1ef`, `--surface-strong #faf9f7`, `--header-bg rgba(229,228,226,.88)`, `--primary #2c3e50`, `--accent #2563eb`, `--accent-contrast #f8fafc`, `--text #212529`, `--muted #6b7280`, `--border #d6d5d2`.

Gelap (`[data-theme="dark"]`) - hitam umum, **default sejak Update 6**:
`--bg #000000`, `--surface #0d0d0d`, `--surface-strong #151515`, `--primary #0a0a0a`, `--accent #60a5fa`, `--accent-contrast #050505`, `--text #ffffff`, `--muted #a3a3a3`, `--border #2b2b2b`.

Token lain: spacing `4-96px`, radius `8/12/20/999px`, shadow halus, transisi `150-220ms`, container `1140px`, container sempit `880px`, header `72px`.

### 4.3 Pola Layout

- `body` flex column, `main` flex 1, footer `margin-top:auto` → sticky footer.
- Header sticky + blur, border muncul setelah scroll > 12px.
- Hero: 2 kolom desktop (teks + avatar), 1 kolom mobile. Update 6: di mobile **foto (`.hero-parallax`) tampil di atas deskripsi** (`.hero-copy` memakai `grid-row: 2`, foto `grid-row: 1` pada layar ≤960px); urutan DOM tetap teks lalu foto. Revisi 1: foto juga **benar-benar terpusat secara horizontal** di mobile (`.hero-visual` memakai `margin-inline: auto`). Foto profil memakai `ProfilePhoto` (Update 5): tanpa animasi berputar, diklik untuk membuka modal pembesaran; komponen yang sama dipakai di halaman Tentang.
- Section padding `96px` desktop / `64px` mobile; grid project 3/2/1 kolom.
- Detail project memakai `container-narrow` (880px).
- `prefers-reduced-motion` mematikan animasi & reveal.

### 4.4 Dark Mode

- Kunci localStorage: **`portfolio-theme`**.
- Update 6: default **`dark`** (bukan lagi mengikuti `prefers-color-scheme` OS). `index.html` memiliki script inline yang membaca localStorage lalu jatuh ke `'dark'` sebelum Vue mount untuk mencegah flash; `useTheme.js` juga mengembalikan `'dark'` bila belum ada preferensi tersimpan. `<meta name="theme-color" content="#000000">`. Preferensi pengguna tetap menang bila sudah ada di localStorage.
- `useTheme.js` menyimpan `theme` ref reaktif, `isDark`, `toggleTheme`, `initTheme`, dan `watch` ke localStorage.
- Tombol toggle ada di header dengan `aria-label` dinamis.

### 4.5 Parallax & Reveal (Update 1)

- `useParallax.js` dipasang di `App.vue` (mount/unmount). Listener scroll memakai `requestAnimationFrame` dan menulis `--scroll-y` + `--scroll-progress` ke `<html>`.
- `App.vue` menampilkan `.page-parallax` berupa dua blob blur halus yang bergerak mengikuti scroll; konten (`main`, `footer`) berada di atasnya dengan `z-index: 1`.
- Hero juga punya `.hero-parallax` yang bergerak lebih lambat dari halaman.
- `v-reveal` (IntersectionObserver) membuat elemen/card muncul otomatis saat Mendekati viewport: awalnya `opacity: 0` + `translateY(28px) scale(.985)`, lalu transisi 700ms menjadi posisi normal.
- Kartu project menerima prop `index` untuk stagger `70ms` per kartu agar animasi muncul berurutan.
- `prefers-reduced-motion` mematikan parallax dan reveal (elemen langsung tampil); modal pembesaran foto tetap bisa dipakai.

### 4.6 Form Kontak (Update 4, disempurnakan Update 6)

- Kolom **Nama, Email, Alamat, Deskripsi** wajib; **Keperluan** opsional.
- Tombol kirim disabled sampai semua kolom wajib terisi dan format email benar; kolom dengan format salah memicu animasi *Error shake* pada blur/submit.
- Update 6: **Error shake hanya sebelum pengiriman**. Fungsi `touch()` mengabaikan blur saat status `loading`/`success`; `resetFieldState()` menghapus `touched` dan shake begitu balasan `ok: true` diterima. Jadi setelah form terkirim, kolom kosong tampil normal (tanpa `is-invalid`/`is-shake`/pesan error), dan shake validasi aktif lagi setelah feedback kembali ke `idle`.
- Saat kirim: tombol disabled, label **Mengirim...** + spinner; setelah balasan `ok: true` → label **Terkirim** + centang animasi (*Loading to success*) + feedback sukses dan form dikosongkan. Gagal → feedback error + tombol **Coba lagi** yang aktif (tanpa shake pada kolom).
- Karena frontend statis berbeda origin dengan Apps Script, pengiriman memakai **JSONP** (`<script src=".../exec?callback=...">`) dengan timeout 12 detik, bukan `fetch`.

### 4.7 Email Kolaborasi & Apps Script (Update 6)

- Tombol **Hubungi via Email** di `AboutView.vue` kini membuka `https://mail.google.com/mail/?view=cm&fs=1&to=<email>&su=Ingin bekerja sama / kolaborasi&body=<draf>` di tab baru (`target="_blank" rel="noopener noreferrer"`), bukan `mailto:`. Draf menyapa nama dari `profile.json` dan mengajak diskusi kolaborasi project.
- `apps-script/Code.gs` ditulis ulang: `getTargetSheet()` **selalu mengambil sheet pertama** (`getSheets()[0]`), tidak ada `insertSheet`; header hanya ditambahkan bila `getLastRow() === 0`. `doGet` (JSONP) dan `doPost` (JSON/form-urlencoded) memvalidasi data, `appendRow`, lalu `safeNotify`.
- Notifikasi HP opsional: properti `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` mengirim pesan via `UrlFetchApp` ke Telegram; `NOTIFY_EMAIL` mengirim email (bisa dipakai email-to-SMS gateway). `safeNotify()` membungkus dengan `try/catch` agar kegagalan notifikasi tidak menggagalkan penyimpanan. Cara setting ada di `apps-script/README.md`.
- Deployment lama harus dibuat versi baru (**Manage deployments → Edit → New version**) agar kode Sheet1/notifikasi aktif.

---

## 5. Data Statis

### `profile.json`
`name`, `title`, `tagline`, `bio[]`, `email`, `location`, `availability`, `skills[]`, `github`, `instagram`, `avatar`. Field `whatsapp` sudah dihapus.

### `projects.json`
Array **6 project nyata**, diurutkan otomatis oleh `date` DESC:

| Project | Slug | `demoUrl` | `embedUrl` | Catatan |
|---|---|---|---|---|
| Website Absensi Irma | `absensi-irma` | `https://absensi-irma-smkn4.netlify.app` | ya | Repo GitHub tersedia |
| Catatan Keuangan | `catatan-keuangan` | `https://mycatatangua.knbtest.web.id` | ya | URL dinormalisasi dari tulisan `https:...` di TASKS |
| Buku Tamu Digital | `buku-tamu` | `https://eguestbook.itforfun.my.id` | ya | Pendaftaran + KTP + selfie |
| Museum SMKN 4 Tasikmalaya | `museum-smkn-4-tasikmalaya` | `https://museumkaryasmkn4.web.id` | `https://museumkaryasmkn4.web.id` | Domain kini aktif → kartu menampilkan iframe pratinjau langsung |
| Website Sekolah MTs Darussalam | `mts-darussalam` | `https://mts-darussalam.netlify.app/` | ya | Field `team: "tim TEFA"` |

Field: `slug`, `title`, `category`, `description`, `longDescription[]`, `technologies[]`, `tags[]`, `demoUrl`, `githubUrl`, **`embedUrl`**, `image` (**kosong untuk semua project sejak Update 4**), `featured`, `date`, `role`, dan opsional **`team`**.

`embedUrl` dipakai `ProjectDetailView` untuk merender `<iframe>` preview. Jika kosong/detail tidak valid, halaman menampilkan panel tautan ke `demoUrl`. Hanya URL `http(s)` yang diterima. Field `team` merender catatan "Dikerjakan bersama …" pada halaman detail. Sesuai Update 5, gambar project tidak dipakai dan kartu **tidak lagi berupa link teks**: `ProjectCard` merender `<iframe>` pratinjau langsung untuk semua project (memakai `embedUrl`, atau jatuh ke `demoUrl` untuk Museum). Pill kecil berisi domain + ↗ tetap menyediakan tautan ke website asli bila website memblokir embedding (`X-Frame-Options`/CSP). File SVG cover project sudah dihapus.

### `site.json`
`brand`, `nav[]`, `footerNote`, `hero` (eyebrow + 2 CTA), `highlights[]`, `about` (eyebrow, title, skillsTitle), dan `contact` (eyebrow, title, subtitle, `scriptUrl`, pesan sukses/gagal). `scriptUrl` bisa ditimpa lewat env `VITE_CONTACT_SCRIPT_URL` saat build.

> **Catatan**: data `projects.json` memakai 5 project nyata (Update 8: KadoinKlik dihapus; unggulan: Museum Karya, eGuestBook, Catatan Keuangan). Identitas/kontak di `profile.json` dan sebagian nilai di `site.json` masih dapat disesuaikan pemilik. Tidak ada nilai placeholder pada data project. Highlight di `site.json` sudah diperbarui menjadi `5` project.

`useProjects.js` mengurutkan project berdasarkan `date` DESC saat modul dimuat, menyediakan `allProjects`, `getFeaturedProjects`, `getProjectBySlug`, `getAdjacentProjects`, dan `formatDate` (`id-ID`). Helper `getCategories` dan `filterProjects` **dihapus di Revisi 1** karena halaman project tidak lagi memakai pencarian/filter/sort.

`useProfile.js` hanya mengekspor `profile` dan `site`. Helper `buildWhatsappLink` dihapus karena WhatsApp tidak dipakai lagi.

---

## 6. Komponen & View

### Komponen

| Komponen | Fungsi |
|---|---|
| `SiteHeader` | Brand, navigasi aktif (`aria-current`), menu mobile, sticky state |
| `ThemeToggle` | Switch tema dengan ikon sun/moon |
| `ScrollProgress` | Bar progres scroll di atas halaman |
| `BackToTop` | Tombol kembali ke atas muncul setelah scroll > 400px |
| `SiteFooter` | Hanya hak cipta dari `site.json`, **text-align center** (kalimat build dihapus) |
| `SectionHeading` | Eyebrow + judul + subjudul dengan reveal |
| `TechBadge` | Badge teknologi/skills monospace |
| `ProjectCard` | `<iframe>` pratinjau langsung semua project + pill tautan domain ↗ (tanpa gambar), kategori, judul, deskripsi clamp, badge, link detail/demo/GitHub, efek hover |
| `ProfilePhoto` | Foto profil yang diklik untuk diperbesar; modal dengan tutup/backdrop/Esc, kunci fokus & scroll (beranda & tentang) |
| `BrandIcon` | Ikon SVG merek asli Gmail/GitHub/Instagram (menggantikan `@`/`GH`/`IG`) |
| `ContactForm` | Form kontak dengan validasi, *shake* **hanya sebelum kirim** (Update 6), state loading/success/error, dan pengiriman JSONP ke Apps Script |
| (dihapus) `FilterBar` | Search input, select sort, chip kategori, jumlah hasil - **dihapus di Revisi 1** |
| `ContactLinks` | Kartu Email (copy), GitHub, Instagram; toast. Kartu status kolaborasi dihapus |

### View

- **HomeView** - hero (nama, role, tagline, CTA, status availability), `ProfilePhoto`, 3 highlight, 3 project unggulan (kartu iframe: Museum Karya, eGuestBook, Catatan Keuangan), CTA kontak.
- **ProjectsView** - judul + grid (semua 5 project, Revisi 1 tanpa filter/pencarian/sort/pagination/empty state).
- **ProjectDetailView** - judul, meta, badge, catatan tim (`team`), preview iframe (atau panel tautan demo), tautan GitHub, navigasi project sebelumnya/berikutnya; fallback `NotFoundView` jika slug tidak ada. `longDescription` dan `role` tidak dirender lagi.
- **AboutView** - kartu profil (`ProfilePhoto`, fakta), tombol **Hubungi via Email** (WA dihapus) → **composer Gmail dengan draf kolaborasi** di tab baru (Update 6), bio, skills, CTA kontak.
- **ContactView** - kartu Email/GitHub/Instagram **+ `ContactForm`**. Kartu status kolaborasi dan catatan tambahan tetap dihapus.
- **NotFoundView** - kode 404 besar + tombol beranda/project.

`App.vue` membungkus router-view dengan transition `route-fade` `mode="out-in"` dan `key=route.fullPath`.

---

## 7. Interaktivitas

1. **Daftar project (Revisi 1)**: halaman project hanya menampilkan judul + semua kartu project (6 item) yang diurutkan berdasarkan tanggal terbaru. Kartu pencarian/filter/sort/pagination dan empty state dihapus; `FilterBar` tidak dipakai lagi.
2. **Reveal on scroll**: directive `v-reveal` memakai `IntersectionObserver` (threshold 0.12) dan unobserve setelah elemen tampil.
3. **Dark mode**: tersimpan, **default `dark` sejak Update 6** (tidak lagi mengikuti OS), sinkron dengan script anti-flash.
4. **Copy email**: `navigator.clipboard` + toast; fallback tetap menampilkan email di toast jika clipboard gagal.
5. **Scroll progress & back-to-top**: listener pasif, cleanup saat unmount.
6. **Drawer mobile**: menu tertutup otomatis saat route berubah.
7. **Form kontak**: validasi required + format email, animasi *shake* saat invalid, tombol disabled hingga valid, spinner/*Loading to success* atau feedback error + *Coba lagi*; data dikirim via JSONP ke Apps Script (lihat `apps-script/README.md`).
8. **Aksesibilitas**: skip-link, semantic elements, `aria-label`, `aria-current`, `aria-pressed`, fokus terlihat, reduced motion.

---

## 8. Routing & Deploy

Route history mode:

```text
/                    HomeView
/project             ProjectsView
/project/:slug       ProjectDetailView
/about               AboutView
/contact             ContactView
/*                   NotFoundView
```

`vite.config.js` memakai `base: '/'`, alias `@` → `src`, port dev `5173`, preview `4173`.

`index.html` memuat `<div id="app">`, script theme inline, favicon `/favicon.svg`, meta description/OG, dan `theme-color #2c3e50`.

Deploy ke **Netlify**: build command `bun run build`, output directory `dist`, redirect `/* → /index.html`. `netlify.toml` dan `public/_redirects` sudah disiapkan agar refresh URL SPA tidak 404. Tidak ada konfigurasi Vercel lagi.

Web App URL Apps Script **sudah terisi** di `src/data/site.json` → `contact.scriptUrl` (Update 6; Anda sudah memakai Apps Script). Bila ingin menimpa, tambahkan environment variable `VITE_CONTACT_SCRIPT_URL` di Netlify (**Site configuration → Environment variables**). Setiap kali `Code.gs` berubah, buat versi deployment baru agar Sheet1 + notifikasi aktif. Cara deploy, notifikasi HP (Telegram/email), dan step-by-step ada di `apps-script/README.md`.

---

## 9. Verifikasi yang Sudah Dilakukan

- `bun install` sukses (35 paket).
- `bun run build` sukses; output di `dist/` (HTML + chunk JS/CSS per view).
- `bun run preview` dilayani di `http://127.0.0.1:4174` (port `4173` dipakai proses preview lain di lingkungan ini).
- Cek HTTP: `/`, `/project`, `/project/absensi-irma`, `/about`, `/contact`, `/tidak-ada`, `/favicon.svg`, `/images/avatar.svg` semuanya `200`.
- Render headless Chrome: teks kunci dan `<title>` dinamis benar di kesepuluh route (`Halo, saya`, `Semua project`, 5 halaman detail project, `Tentang Saya`, `Mari terhubung`, `Halaman tidak ditemukan`).
- **Uji Update 1 via Chrome DevTools Protocol - SEMUA LULUS (25 assertion, 0 exception)**:
  - footer hanya berisi hak cipta, tanpa "Dibangun dengan ...";
  - `body` background terang = `rgb(247, 248, 250)` (off-white, bukan putih murni);
  - `data-parallax="on"`, `--scroll-y=900px`, `--scroll-progress > 0` setelah scroll;
  - halaman kontak tidak mengandung "WhatsApp"/`wa.me`, kartu status kolaborasi masih hadir (kemudian dihapus di Update 2), kartu email bisa disalin;
  - halaman tentang tidak mengandung WhatsApp dan punya tombol `Hubungi via Email` (`mailto:`);
  - reveal card: sebelum scroll hanya `1/6` project tampil, setelah scroll `6/6` dengan opacity `1`;
  - search `Vue` → 4 project (fitur pencarian kemudian dihapus di Revisi 1), toggle tema → `dark` tersimpan, menu mobile → `aria-expanded="true"`, copy email → toast;
  - reduced motion: `data-parallax="off"` dan seluruh `[data-reveal]` langsung opacity `1`.
- **Uji Update 2 via Chrome DevTools Protocol - SEMUA LULUS (30 assertion, 0 exception)**:
  - footer `text-align: center` dan tetap hanya berisi hak cipta;
  - detail "Absensi Irma" merender tepat satu `<iframe>` dengan `src` `https://absensi-irma-smkn4.netlify.app`, tanpa panel tautan;
  - detail "Cuaca Pintar" tanpa iframe, fallback memakai `demoUrl` dan tombol "Buka project";
  - detail tidak lagi merender `longDescription` dan `role`;
  - halaman kontak hanya 3 kartu (Email/GitHub/Instagram), tanpa kartu "Tersedia untuk kolaborasi" dan tanpa WhatsApp;
  - regresi Update 1: background off-white, parallax, reveal, search (fitur pencarian kemudian dihapus di Revisi 1), dark mode, menu mobile, copy email, reduced motion - semuanya tetap lolos.
- **Uji Update 3 via Chrome DevTools Protocol - SEMUA LULUS (51 assertion, 0 exception)**:
  - tepat 5 kartu dengan judul dan tautan demo sesuai TASKS; tidak ada `example.com` / `github.com/username`;
  - kelima thumbnail SVG baru termuat (`naturalWidth > 0`);
  - detail: iframe untuk Absensi, Catatan, Buku Tamu, dan MTs; Museum memakai panel tautan karena domain tidak resolvable;
  - project MTs menampilkan catatan "Dikerjakan bersama tim TEFA" pada kartu dan detail; pencarian `TEFA` → 1 project (fitur pencarian kemudian dihapus di Revisi 1);
  - typo lama (`fnansial`, deskripsi cuaca/kasir) hilang; highlight beranda = `5`;
  - regresi Update 1 & 2: parallax, reveal 1/5 → 5/5, dark mode, menu mobile, copy email, footer center, reduced motion - semuanya tetap lolos.
- **Uji Update 4 via Chrome DevTools Protocol - SEMUA LULUS (44 assertion, 0 exception)** (fitur starburst/kartu link pada uji ini kemudian diganti di Update 5):
  - light `--bg #E5E4E2` / dark `--bg #000000` (`--surface #0d0d0d`), tema tersimpan di `portfolio-theme`;
  - `AvatarBurst` berputar (`burst-spin`) di beranda **dan** tentang dengan foto `zaki.jpg` tetap tampil;
  - 0 `<img>` pada 5 kartu project, kelima area atas kartu berupa link `https://...` lengkap dengan domain; file cover SVG sudah tidak ada;
  - form berisi 5 kolom (4 wajib + `keperluan` opsional), tombol disabled sampai valid; email salah → `aria-invalid="true"` + animasi `shake` + tombol tetap disabled;
  - submit → tombol disabled, label "Mengirim...", spinner + `aria-busy="true"`; setelah balasan mock Apps Script → "Terkirim", centang, feedback sukses, data (nama/email/alamat/deskripsi) tercatat di Sheet simulasi;
  - balasan `ok: false` → feedback error dan tombol "Coba lagi" aktif;
  - regresi: footer center, parallax (`--scroll-y`/`--scroll-progress`), reveal 1/5 → 5/5, menu mobile, reduced motion (termasuk rotasi starburst dimatikan) - semuanya tetap lolos.
- **Uji Update 5 via Chrome DevTools Protocol - SEMUA LULUS (32 assertion, 0 exception)**:
  - 0 elemen `.burst` / animasi `burst-spin`; foto beranda & tentang berupa tombol `zoom-in` dengan label "Perbesar foto …";
  - klik foto → dialog `aria-modal="true"` memuat `zaki.jpg` ukuran penuh + caption, scroll terkunci, fokus pindah ke tombol tutup; Esc/backdrop/tombol tutup menutup modal dan memulihkan fokus + scroll;
  - kelima kartu di `/project` (dan 3 kartu unggulan di beranda) memuat `<iframe loading="lazy">` dengan `src` = link website masing-masing; Museum yang tanpa `embedUrl` memakai `demoUrl`; 0 `.thumb-link` lama dan 0 `<img>` project;
  - 3 ikon SVG merek asli di kontak (Gmail/GitHub/Instagram) dengan warna `#EA4335`, gradasi 5 stop, dan path lengkap; tanpa placeholder `@`/`GH`/`IG`;
  - regresi: validasi form + Error shake, footer center, parallax, dark mode, reveal 1/5 → 5/5, menu mobile, reduced motion, dan zoom foto tetap bekerja saat reduced motion.
- **Uji Update 6 via Chrome DevTools Protocol - SEMUA LULUS (34 assertion, 0 exception)**:
  - default `data-theme="dark"` + `body` `rgb(0,0,0)` + `localStorage` `dark` walaupun OS meminta light; `theme-color` `#000000`; toggle ke light dan preferensinya tetap tersimpan;
  - tombol "Hubungi via Email" di Tentang → `mail.google.com/mail/?view=cm&fs=1` dengan `to`, subjek "Ingin bekerja sama / kolaborasi", draf salam + ajakan kolaborasi, dibuka `_blank`/`noopener`;
  - mobile 390px: foto `top 121 / bottom 433` berada di atas teks `top 497`;
  - 6 kartu project, KadoinKlik paling atas dengan iframe `kadoinklik.itforfun.my.id`, deskripsi kartu/iframe detail menyebut kartu ucapan + photobooth, pencarian `photobooth` → 1 hasil (fitur pencarian kemudian dihapus di Revisi 1), highlight beranda = `6`;
  - form: shake aktif sebelum kirim & setelah kembali idle; submit → "Mengirim..." + spinner → "Terkirim" + feedback sukses; kolom kosong **tanpa** `is-invalid`/`is-shaking`/`.field-error`, blur saat sukses tidak memicu shake; balasan `ok:false` → "Coba lagi" + error feedback tanpa shake; payload terekam di mock endpoint;
  - regresi: zoom foto, 3 ikon merek, footer center, parallax, reveal 1/6 → 6/6, menu mobile, reduced motion - semuanya tetap lolos.
- **Uji logika Apps Script via mock Google services - SEMUA LULUS (13 assertion)**: `doGet` JSONP sukses, header + satu baris di Sheet1, `insertSheet` tidak pernah dipanggil, sheet berisi tidak ditambah header, notifikasi Telegram + email aktif, notifikasi gagal tetap menyimpan & balas `ok`, email invalid ditolak, `doPost` JSON sukses. `node --check` pada `Code.gs` juga lulus.
- Revisi 1: pagination/filter/search/sort **tidak lagi dipakai** (kartu pencarian dihapus), jadi catatan pagination di atas tidak berlaku lagi.
- **Uji Revisi 1 via Chrome DevTools Protocol - SEMUA LULUS (29 assertion, 0 exception)**:
  - default dark walau OS light + `theme-color` hitam;
  - mobile 390/360/640px: foto benar-benar terpusat (center = setengah viewport) dan tetap di atas teks;
  - halaman project: 0 `.filter-bar`, 0 `input[type="search"]`, 0 `.search-field`, 0 `.sort-field`, 0 `.chip`, 0 result count, 0 pagination; subtitle tidak lagi menyuruh mencari; 6 kartu terurut dengan KadoinKlik pertama; semua kartu tetap iframe realtime;
  - regresi: Gmail compose kolaborasi, zoom foto (beranda & tentang + Esc), 3 ikon merek, form 5 kolom & tombol awal disabled, Error shake sebelum kirim, footer center, parallax, reveal 1/6 → 6/6, menu mobile, reduced motion, toggle tema, 0 exception JS.
- Tidak ada error JavaScript konsol yang relevan (hanya warning DBus dari lingkungan headless Chrome).

---

## 10. Catatan & Langkah Lanjutan

1. **Data project sudah nyata**: 5 project (Update 8: KadoinKlik dihapus). 3 unggulan: Museum Karya, eGuestBook, Catatan Keuangan. Gambar project dihapus; kartu menampilkan iframe pratinjau langsung. Identitas di `profile.json` masih bisa disempurnakan pemilik; highlight di `site.json` sudah angka `5`.
2. **Domain Museum**: `https://museumkaryasmkn4.web.id` kini bisa di-resolve dari lingkungan ini; domain aktif sejak Update 7. Tautan tetap disimpan, kartu menampilkan iframe pratinjau langsung (embedUrl), halaman detail juga menampilkan iframe langsung via `https://museumkaryasmkn4.web.id`.
3. **Link eksternal lain**: Instagram/GitHub dan email memakai nilai yang sudah diisi; WhatsApp tidak tersedia sesuai permintaan. Ikon kontak kini memakai SVG merek asli (Update 5).
4. **Tidak ada admin/CRUD**: perubahan konten dilakukan dengan mengedit JSON lalu build ulang - sesuai permintaan website statis.
5. **Form kontak & Apps Script (Update 4 + 6)**: Web App URL sudah terpasang di `site.json` → `contact.scriptUrl`. Pastikan Spreadsheet yang dipakai Web App memiliki `Sheet1` sebagai tab pertama: semua pesan ditulis ke sana sebagai satu baris baru, tanpa sheet baru. Jika mengubah `Code.gs`, deploy versi baru. Untuk notifikasi HP, isi Script properties `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` (direkomendasikan) atau `NOTIFY_EMAIL`; panduan lengkap ada di `apps-script/README.md`. WhatsApp tetap tidak tersedia.
6. **Iframe pratinjau (Update 5)**: beberapa website memblokir pembukaan di dalam iframe lewat header `X-Frame-Options` atau CSP `frame-ancestors`. Pratinjau tetap dirender untuk semua kartu sesuai permintaan; jika website menolak ditampilkan, pill domain + ↗ pada kartu dapat dipakai untuk membuka website di tab baru.
7. **Revisi 1**: halaman project tidak lagi memakai pencarian/filter/sort/pagination; `FilterBar.vue` dan helper `getCategories`/`filterProjects` dihapus. Foto hero pada mobile terpusat penuh (`margin-inline: auto`).
8. **Git**: belum ada `add`/`commit`/`push`. Minta konfirmasi eksplisit sebelum operasi git apa pun.
