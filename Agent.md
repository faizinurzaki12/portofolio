# Agent.md - Design Brief & Project Rules

File ini menjadi panduan desain dan perilaku agen untuk project **MyPortfolio** setelah migrasi ke Vue + Bun.

## 1. Keputusan Produk (disetujui)

| Aspek | Keputusan |
|---|---|
| Stack | Vue 3 + Vite, dijalankan dengan **Bun** (`bun run dev`, `bun run build`, `bun run preview`) |
| Bahasa kode | JavaScript (ES modules), tanpa TypeScript |
| Sifat website | **Frontend sepenuhnya statis**: tidak ada backend di repo, tidak ada Supabase, tidak ada panel admin. Form kontak memakai Google Apps Script eksternal |
| Sumber konten | JSON di repository: `src/data/profile.json`, `projects.json`, `site.json` |
| Hosting | **Netlify saja** - router mode `history`, dengan rewrite ke `index.html` |
| Halaman | Beranda, Project, Detail Project, Tentang, Kontak (kartu kontak **+ form Apps Script**), 404 |
| Gaya desain | **Minimalis Modern** |

## 2. Arah Visual - Minimalis Modern

Karakter: bersih, lega, profesional, tetap dekat dengan identitas lama (navy `#2c3e50`), tanpa dekorasi berlebihan. Fokus pada hierarki teks, whitespace, dan detail interaksi yang halus.

### Palet Warna

**Terang**
- Background: `#E5E4E2` (platinum, hangat, tidak menyilaukan)
- Surface: `#f2f1ef`
- Surface kartu: `#faf9f7`
- Primary: `#2c3e50`
- Accent: `#2563eb`
- Teks utama: `#212529`
- Teks muted: `#6b7280`
- Border: `#d6d5d2`

**Gelap - default sejak Update 6 (`[data-theme="dark"]`)**
- Background: `#000000` (hitam umum)
- Surface: `#0d0d0d`
- Surface kartu: `#151515`
- Primary: `#0a0a0a`
- Accent: `#60a5fa`
- Teks utama: `#ffffff`
- Teks muted: `#a3a3a3`
- Border: `#2b2b2b`

### Tipografi & Skala

- Font: `Inter`, jatuh ke `"Segoe UI"`, sistem, sans-serif.
- Heading: weight 700, `letter-spacing: -0.02em`.
- Body: weight 400, line-height 1.65.
- Label teknologi: monospace, uppercase, kecil.
- Spacing scale: `4, 8, 12, 16, 24, 32, 48, 64, 96` px.
- Radius: `8px` (kecil), `12px` (kartu), `999px` (pill).
- Shadow: sangat halus, `0 6px 24px rgba(15, 23, 42, 0.06)`.
- Transisi: `150-250ms ease`, hindari gerakan tajam.

## 3. Layout

- **Header**: sticky, logo kiri, nav kanan, toggle tema + tombol menu mobile. Berbayang halus setelah scroll.
- **Container**: max-width `1140px`, padding `24px` (mobile) / `32px` (desktop).
- **Hero**: two-column di desktop (teks + foto), satu kolom di mobile; CTA primer + sekunder. Animasi starburst sudah dihapus (Update 5). Foto memakai `ProfilePhoto`: bisa diklik untuk dibuka dalam modal pembesaran (klik backdrop, tombol tutup, atau Esc untuk menutup; fokus dan scroll dikunci/dipulihkan). Sama juga di halaman Tentang.
- **Section**: padding vertikal `96px` desktop / `64px` mobile.
- **Grid project**: 3 kolom desktop, 2 tablet, 1 mobile; gap `24px`. Kartu **tanpa gambar**: area atas berupa `<iframe>` pratinjau langsung website (`embedUrl` atau `demoUrl`) untuk **semua** project. Pill kecil berisi domain + ↗ tetap tersedia sebagai cara membuka website di tab baru.
- **Footer**: pola *sticky footer*. Update 9-12: hanya **teks hak cipta di tengah** (`© 2026 Zaki Nur Faizi. Semua hak dilindungi.`); **tanpa navbar/menu**, **tanpa identitas "Zaki" duplikat**, **tanpa email di kanan** (email sudah ada di halaman Kontak), dan tanpa brand generik "MyPortfolio".
- **Highlight beranda (Update 12)**: `5 Project`, `12 Keahlian` (jumlah `profile.skills.length`, bukan filter/hapus skill), dan `100%` + `"Bisa kolaborasi dengan tim & adaptasi"` menggantikan "Statis & Cepat".
- **Eyebrow / label**: Update 9 menghapus garis prefiks `--` pada `.eyebrow::before` di **semua halaman**, menghapus label "Portofolio Digital" dari hero, "Portofolio" dari halaman Project, dan "Form kontak" dari form kontak. Label lain ("Tentang Saya", "Kontak", "Karya Pilihan", dll.) tetap tampil tanpa garis.
- **Detail project**: konten max-width `880px`, meta kategori/tanggal/**`role` jika ada**, badge teknologi, preview lebar berupa **iframe** jika `embedUrl` tersedia, jika tidak tautan demo, lalu tautan repo. Jika ada field `team`, tampilkan catatan "Dikerjakan bersama …" di bawah deskripsi. Update 13: `role` ditampilkan apa adanya (tanpa label tambahan), `longDescription` tetap tidak dirender.

## 4. Komponen & State

- `SiteHeader`, `ThemeToggle`, `ProfilePhoto`, `BrandIcon`, `TechBadge`, `ProjectCard`, `ContactLinks`, `ContactForm`, `SiteFooter`, `BackToTop`, `ScrollProgress`, `SectionHeading`. (`FilterBar` dihapus di Revisi 1.)
- View: `HomeView`, `ProjectsView`, `ProjectDetailView`, `AboutView`, `ContactView`, `NotFoundView`.
- State yang wajib ada: hover kartu (`translateY(-4px)`), focus ring accent, active nav, empty state, transisi halus saat pindah route, toast saat menyalin email.

## 5. Prinsip Interaksi

- Revisi 1: halaman project **tanpa kartu pencarian/filter/sorting** - cukup judul + semua kartu project (6 item) yang diurutkan berdasarkan tanggal terbaru. Komponen `FilterBar` dan helper filter dihapus.
- Parallax halus pada latar dan hero melalui CSS var `--scroll-y` dari `useParallax.js`.
- Reveal-on-scroll memakai `IntersectionObserver`, dengan stagger 70ms antar kartu project.
- Copy email ke clipboard dengan feedback toast.
- Tidak ada WhatsApp: kontak memakai kartu email, GitHub, Instagram, **dan form kontak**. Update 6: tombol **Hubungi via Email** di halaman Tentang membuka composer Gmail (`mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...`) di tab baru dengan draf pesan bertema kolaborasi - bukan `mailto:`.
- Back-to-top dan progress bar scroll.
- Drawer navigasi mobile yang tertutup otomatis setelah pilih menu.
- Update 6: tema **gelap adalah default** saat pertama kali (kecuali `localStorage` sudah berisi preferensi). Tidak lagi mengikuti `prefers-color-scheme` OS; `<meta name="theme-color">` = `#000000`. Dark mode tetap tersimpan di `localStorage` dengan kunci `portfolio-theme`.
- Seluruh teks antarmuka **Bahasa Indonesia**.
- Update 6: pada mobile, **foto tampil lebih dulu** di atas deskripsi hero (urutan DOM tetap bisa dibaca: teks lalu foto; visual diubah via CSS `grid-row`). Revisi 1: foto juga **benar-benar terpusat secara horizontal** di semua lebar mobile (`.hero-visual` memakai `margin-inline: auto`, bukan menempel kiri).
- Update 8: data project menjadi **5 project** (KadoinKlik dihapus). Unggulan 3: **Museum SMKN 4 Tasikmalaya**, **Buku Tamu Digital (eGuestBook)**, **Catatan Keuangan**. Lainnya: Absensi Irma, Website Sekolah MTs Darussalam. Diurutkan berdasarkan `date` DESC; website MTs Darussalam tercatat sebagai pekerjaan tim bersama **tim TEFA**.
- Form kontak: kolom **Nama, Email, Alamat, Deskripsi** wajib, **Keperluan** opsional. Tombol disabled sampai semua kolom wajib terisi dan format email benar; format salah memicu animasi *shake*. Update 6: animasi Error shake **hanya aktif sebelum/saat validasi awal** - setelah pesan berhasil dikirim, kolom dikosongkan dan blur pada kolom kosong tidak memicu shake/error lagi (status `success` → kembali aktif setelah status idle). Saat kirim: tombol disabled + "Mengirim..." dengan spinner, lalu berubah jadi "Terkirim" (Loading to success) disertai feedback. Gagal → feedback error dan tombol "Coba lagi" bisa diklik (juga tanpa shake).
- Form dikirim ke **Google Apps Script Web App** lewat JSONP karena website statis berbeda origin. Kode backend ada di `apps-script/Code.gs`; URL sudah terisi di `site.json` (`contact.scriptUrl`) atau bisa ditimpa env `VITE_CONTACT_SCRIPT_URL` saat build. Update 6: backend **selalu menulis ke sheet pertama (Sheet1)**, tidak pernah membuat sheet baru, header otomatis hanya bila sheet kosong. Notifikasi HP opsional lewat Telegram bot (`TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` sebagai Script properties) dan/atau email (`NOTIFY_EMAIL`); kegagalan notifikasi tidak menggagalkan penyimpanan. Panduan ada di `apps-script/README.md`.
- Update 5: kartu kontak memakai **ikon merek asli** (Gmail merah `#EA4335`, GitHub mark, Instagram gradasi) berupa SVG inline `BrandIcon`, bukan inisial `@`/`GH`/`IG`.

## 6. Aksesibilitas

- HTML semantik (`header`, `main`, `section`, `nav`, `footer`).
- `aria-label` pada tombol ikon, `alt` pada gambar, `aria-current` pada nav aktif.
- Kontras minimal AA, navigasi keyboard, `skip-link` ke konten utama.
- Hormati `prefers-reduced-motion`: animasi dimatikan.

## 7. Aturan Konten & Keamanan

- Data contoh di JSON boleh diganti langsung; jangan menyimpan kunci API/secret di repo.
- Gambar project **tidak dipakai**: kartu menampilkan iframe website secara langsung. Yang tersisa di `public/images/` hanya foto profil (`zaki.jpg`) dan `avatar.svg` cadangan. Beberapa website memblokir embedding lewat `X-Frame-Options`/CSP; dalam kasus itu iframe tetap ada dan pill tautan domain menjadi jalan pintas ke website aslinya.
- Form kontak mengirim data ke Google Apps Script milik sendiri (Google Sheet); jangan menyimpan URL/kredensial rahasia di kode selain Web App URL publik.

## 8. Aturan Kerja & Git

- **Setiap penambahan elemen, fitur, teks baru, atau perubahan di luar permintaan wajib ditanyakan dulu** kepada pemilik project (Update 12). Kerjakan hanya yang diminta: hapus/ubah sesuai instruksi, jangan menambah sesuatu atas inisiatif sendiri.
- **Jangan** `git add`, `git commit`, atau `git push` tanpa konfirmasi eksplisit dari pemilik project.
- **`project.md` tidak boleh di-push ke GitHub** (Update 13); sudah ada di `.gitignore` dan sudah di-untrack dengan `git rm --cached project.md` atas konfirmasi pemilik (berkas lokal tetap ada, perubahan hapus dari index belum di-commit).
