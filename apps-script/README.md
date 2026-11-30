# Apps Script — Form Kontak MyPortfolio

Backend gratis untuk menyimpan pesan form kontak ke **Sheet pertama (Sheet1)** Google Spreadsheet. Website tetap statis: frontend hanya memanggil Web App URL ini.

> Jika Anda sudah deploy versi lama, **ubah kode lalu buat versi deployment baru** (**Deploy → Manage deployments → Edit → New version**) agar perubahan Sheet1 dan notifikasi aktif.

## 1. Siapkan Spreadsheet

1. Gunakan Spreadsheet yang sudah dipakai Web App Anda, atau buat baru (`Contact MyPortfolio`).
2. Biarkan tab pertama bernama `Sheet1` (atau tab apa pun yang berada paling kiri). Kode **selalu menulis ke sheet pertama** dan **tidak pernah membuat sheet baru**.
3. Header `Timestamp, Nama, Email, Alamat, Deskripsi, Keperluan` dibuat otomatis **hanya jika sheet masih kosong**. Jika sheet sudah berisi data, biarkan header yang ada apa adanya — baris baru tetap ditambahkan di bawah.

## 2. Pasang kode

1. Di Spreadsheet: **Extensions → Apps Script**.
2. Hapus isi `Code.gs` bawaan, lalu tempel seluruh isi file [`Code.gs`](./Code.gs) ini.
3. Klik **Save** (ikon disket).

## 3. Deploy sebagai Web App

1. **Deploy → New deployment**.
2. Pilih **Web app**.
3. Isi:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Klik **Deploy**, izinkan akses bila diminta, lalu salin **Web app URL** (berakhir dengan `/exec`).

## 4. Hubungkan ke website

URL tersebut bisa diisi dengan dua cara (URL Anda saat ini sudah terpasang di `site.json`):

**Opsi A — file data (disarankan):**

```json
// src/data/site.json
"contact": {
  "scriptUrl": "https://script.google.com/macros/s/..../exec"
}
```

**Opsi B — environment variable saat build:**

```bash
VITE_CONTACT_SCRIPT_URL=https://script.google.com/macros/s/..../exec bun run build
```

Lalu jalankan `bun run build` ulang dan deploy ke Netlify.

## 5. Cara kerja

- Karena halaman Netlify dan Apps Script berbeda origin, frontend memakai **JSONP**: `<script src=".../exec?callback=...&nama=...">`.
- `doGet(e)` memvalidasi data, menulis satu baris ke **sheet pertama**, mengirim notifikasi (jika dikonfigurasi), lalu memanggil callback `{ ok: true }` atau `{ ok: false, error: "..." }`.
- `doPost(e)` juga disediakan untuk client lain (JSON / form-urlencoded), dengan perilaku sama.
- Tombol kirim: **Mengirim...** + spinner → **Terkirim** (centang) bila berhasil; **Coba lagi** + pesan error bila gagal. Setelah berhasil, kolom dikosongkan **tanpa animasi Error shake**.

## 6. Kolom yang dikirim

| Field | Wajib | Keterangan |
|---|---|---|
| `nama` | ya | Nama lengkap |
| `email` | ya | Divalidasi formatnya |
| `alamat` | ya | Alamat lengkap |
| `deskripsi` | ya | Isi pesan |
| `keperluan` | tidak | Teks bebas, disimpan sebagai `-` bila kosong |

Sheet menyimpan `Timestamp` otomatis di kolom pertama. Setiap submit = **satu baris baru di Sheet1**, bukan sheet baru.

## 7. Notifikasi ke HP saat ada pesan masuk (opsional)

Ada dua cara:

### Cara A — Telegram bot (direkomendasikan, notifikasi instan di HP)

1. Di Telegram, chat **@BotFather** → `/newbot` → ikuti instruksi → simpan **token bot**.
2. Chat **@userinfobot** (atau bot sejenis) untuk mendapat **Chat ID** akun Anda.
3. Di editor Apps Script: **Project Settings (⚙️) → Script properties → Add script property**, buat:
   - `TELEGRAM_BOT_TOKEN` = token dari BotFather
   - `TELEGRAM_CHAT_ID` = Chat ID Anda
4. Klik **Save**. Kirim pesan uji dari portofolio; notifikasi akan muncul di Telegram HP Anda berisi nama, email, alamat, keperluan, dan deskripsi.

### Cara B — Email / SMS gateway

Tambahkan script property `NOTIFY_EMAIL` dengan alamat email Anda. Jika provider telepon Anda mendukung email-to-SMS (mis. `nomor@sms.provider.com`), isi dengan alamat tersebut agar pesan masuk sebagai SMS.

> Bisa memakai keduanya sekaligus. Jika properti tidak diisi, tidak ada notifikasi dan pesan tetap tersimpan. Kegagalan mengirim notifikasi **tidak** menggagalkan penyimpanan ke Sheet.

### Cara C — Tanpa kode (notifikasi email dari Spreadsheet)

Di Spreadsheet: **Tools → Notification settings** → tambah aturan **"Any changes"** → pilih email. Ini memberi notifikasi untuk semua perubahan sheet, bukan hanya pesan baru, jadi kurang spesifik dibanding Telegram.

## 8. Catatan keamanan

- Web App dengan akses `Anyone` bisa dipanggil siapa saja; jangan simpan kredensial di `Code.gs`.
- Token Telegram dan Chat ID disimpan di **Script properties**, bukan di kode/repo.
- Batasi spam dengan memantau Sheet. Jika perlu, tambahkan validasi tambahan (mis. panjang deskripsi) di fungsi `validate()`.
