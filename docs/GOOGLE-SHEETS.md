# Google Sheets sebagai database

Semua jawaban masuk ke satu Google Sheets milik client. Sheets ini sekaligus jadi "dashboard": client bisa melihat, menyaring, menyembunyikan jawaban, dan mengunduh data tanpa bantuan developer.

## 1. Cara kerja singkat

```mermaid
sequenceDiagram
  participant B as Browser
  participant N as Next.js /api/submit
  participant A as Apps Script Web App
  participant S as Google Sheets
  B->>N: POST { answers, meta }
  N->>N: validasi (Zod), deteksi bot, deteksi perangkat
  N->>A: POST { secret, action: "submit", data }
  A->>A: cek secret, validasi ulang, rate limit, kunci (LockService)
  A->>S: tambah baris di tab Jawaban
  A-->>N: { ok, id }
  N-->>B: { ok, id }
```

- Browser **tidak pernah** berhubungan langsung dengan Apps Script. URL dan secret hanya ada di server Next.js (`src/lib/sheets.ts`).
- Apps Script menulis kolom **berdasarkan nama header**, bukan urutan. Menambah kolom di kanan tidak merusak apa pun.
- Kode: `src/app/api/submit/route.ts` (server Next.js) dan `apps-script/Code.gs` (Apps Script).

## 2. Struktur spreadsheet

Nama file disarankan: `Survei Sosmas BEM UI 2027 — Jawaban`.
Zona waktu spreadsheet: **Asia/Jakarta (WIB)**, diatur otomatis oleh `setupSheet()`.

Ada 3 tab. Semuanya dibuat dan diformat otomatis oleh fungsi `setupSheet()`.

### Tab 1 — `Jawaban`

Tempat semua jawaban. Satu baris = satu kiriman. Baris terbaru ditambahkan di bawah.

| Kol | Header | Isi | Diisi oleh |
|---|---|---|---|
| A | `Waktu` | tanggal & jam kirim (WIB) | script |
| B | `ID` | kode pendek unik, contoh `J-8F3K2A` | script |
| C | `Nama` | nama atau inisial (4a no. 01) | pengisi |
| D | `Fakultas` | kode fakultas, contoh `FASILKOM` | pengisi |
| E | `Angkatan` | 2023–2026 | pengisi |
| F | `Penting Sosmas (1-5)` | 4b no. 01 | pengisi |
| G | `Tertarik Ikut (1-5)` | 4b no. 02 | pengisi |
| H | `Jenis Kegiatan Menarik` | 4c no. 03, pilihan dipisah koma | pengisi |
| I | `Isu Sosial Diikuti` | 4c no. 04, pilihan dipisah koma | pengisi |
| J | `Tahu Sosmas BEM UI (1-5)` | 4d no. 01 | pengisi |
| K | `Proker Diketahui` | 4d no. 02, pilihan dipisah koma, **boleh kosong** | pengisi |
| L | `Catatan` | bebas, untuk tim (header biru) | **client** |
| M | `Perangkat` | `HP` / `Tablet` / `Desktop` | server |
| N | `Sumber` | `utm_source`, atau domain referrer kalau UTM kosong | server |
| O | `Medium` | `utm_medium` | server |
| P | `Kampanye` | `utm_campaign` | server |
| Q | `Referrer` | URL asal lengkap | server |
| R | `Halaman` | path halaman | server |
| S | `ID Perangkat` | UUID anonim dari browser | server |
| T | `Relevan Proker Sosmas (1-5)` | 4e no. 03. Kosong di baris yang masuk sebelum 4e ada | pengisi |
| U | `Media Informasi Disukai` | 4e no. 04, pilihan dipisah koma. Kosong di baris yang masuk sebelum 4e ada | pengisi |

Nama header C–K dan M–U harus sama persis dengan kunci di `toRow()` (`src/app/api/submit/route.ts`) dan `COLUMNS` (`apps-script/Code.gs`).

Format otomatis:

- Baris header dibekukan, tebal, teks putih di latar hitam `#111111`. Kolom Waktu & ID ikut dibekukan.
- Warna selang-seling pada baris data, filter aktif di header.
- Kolom M–S (teknis) dikelompokkan dan **terlipat**. Buka dengan tombol `+` di atas kolom.
- Kolom T–U ditambahkan belakangan (halaman 4e), jadi letaknya di kanan kolom teknis. Aturannya: kolom baru selalu di paling kanan, jangan menyisipkan atau menggeser kolom lama.
- Header dilindungi (peringatan saat diedit) supaya tidak berubah tanpa sengaja.
- Teks dari pengisi yang diawali `=`, `+`, `-`, atau `@` diberi petik di depan supaya tidak dijalankan sebagai rumus.

### Tab 2 — `Ringkasan`

Isinya rumus, jadi diperbarui otomatis. Huruf kolom dicari dari nama header saat `setupSheet()` dijalankan.

| Blok | Isi |
|---|---|
| Angka utama | Total jawaban, jawaban hari ini, 7 hari terakhir, perangkat unik |
| Rata-rata skala | Rata-rata keempat skala 1–5 |
| Per fakultas, per angkatan | `QUERY … group by … order by count desc` |
| Jenis kegiatan, isu sosial, proker, media informasi | Sel pilihan ganda dipecah per koma (`SPLIT` + `FLATTEN`), lalu dihitung per opsi |
| Sebaran skala | Jumlah jawaban untuk nilai 1–5 tiap skala |

Grafik otomatis: batang per fakultas, kolom per angkatan, batang jenis kegiatan, isu sosial, proker, dan media informasi.

Sel kosong tidak ikut dihitung (`is not null`, `AVERAGE`), jadi kolom yang baru ditambahkan hanya dihitung dari jawaban yang memang mengisinya. Rumus memakai rentang terbuka (`D2:D`), jadi menghapus baris di tab Jawaban langsung memperbarui Ringkasan. Hapus dengan **Delete row**, bukan *Clear contents*, dan jangan hapus baris header.

Tab ini diberi proteksi peringatan supaya rumusnya tidak terhapus tanpa sengaja.

### Tab 3 — `Panduan`

Petunjuk singkat untuk client: membaca tab Jawaban, kolom Catatan, filter, membuka kolom teknis, cara membaca pilihan ganda, mengunduh data, dan larangan mengubah header/tab serta membagikan secret.

> Tab `Blokir` dan word cloud dari rancangan v1 tidak dipakai lagi, karena form baru tidak punya jawaban satu kata yang ditampilkan publik.

## 3. Apps Script

Kode ada di `apps-script/Code.gs` dan disalin manual ke editor Apps Script.

### Fungsi

| Fungsi | Dipanggil oleh | Tugas |
|---|---|---|
| `setupSheet()` | manual, sekali | Membuat/memformat 3 tab, zona waktu, grafik, proteksi. Aman dijalankan ulang: data tidak dihapus, header yang belum ada ditambahkan di kanan |
| `doPost(e)` | Next.js | Cek secret, lalu `action: "submit"` |
| `submit_(data)` | `doPost` | Validasi ulang ringan, rate limit, tulis baris dengan `LockService` |
| `doGet()` | browser | Hanya membalas teks "OK", supaya URL bisa dicek |
| `testSubmit()` | manual | Menambah satu baris contoh untuk tes cepat dari editor |

### Script Properties

Diisi di Apps Script → Project Settings → Script Properties.

| Kunci | Contoh | Keterangan |
|---|---|---|
| `SECRET` | string acak 32+ karakter | **Wajib.** Sama dengan `SHEETS_SECRET` di Vercel/`.env.local` |
| `RATE_LIMIT_PER_HOUR` | `10` | Opsional. Maks. kiriman per ID perangkat per jam (default 10) |

Membuat secret (di terminal): `openssl rand -hex 24`. Di Windows tanpa openssl: `node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"`.

### Respons dari Apps Script

| Body | Arti |
|---|---|
| `{ ok: true, id }` | tersimpan |
| `{ ok: false, code: "UNAUTHORIZED" }` | secret salah |
| `{ ok: false, code: "RATE_LIMITED", retryAfter }` | melewati batas per jam |
| `{ ok: false, code: "INVALID" }` | data tidak lolos validasi ulang |
| `{ ok: false, code: "BUSY" }` | tidak dapat kunci dalam 10 detik |
| `{ ok: false, code: "ERROR" }` | error lain (detail di log Apps Script → Executions) |

## 4. Setup (dua lingkungan)

| Lingkungan | Sheets milik | Dipakai oleh |
|---|---|---|
| **Dev** | akun developer | `.env.local` dan Preview di Vercel |
| **Production** | **akun client** | Production di Vercel |

Data uji tidak pernah masuk ke Sheets client.

### Langkah setup (dilakukan di masing-masing akun)

1. Buat Google Sheets baru, beri nama sesuai saran di atas.
2. **Extensions → Apps Script.** Hapus isi `Code.gs`, tempel kode dari `apps-script/Code.gs`.
3. Klik ⚙️ **Project Settings**:
   - Centang *Show "appsscript.json" manifest file*, lalu set `"timeZone": "Asia/Jakarta"` di file itu.
   - Tambahkan Script Properties dari tabel di atas (minimal `SECRET`).
4. Pilih fungsi `setupSheet` → **Run**. Google meminta izin:
   - *Review permissions* → pilih akun → muncul "Google hasn't verified this app" → **Advanced** → **Go to (nama project)** → **Allow**. Ini wajar karena script buatan sendiri.
5. **Deploy → New deployment** → ikon ⚙️ → **Web app**:
   - Description: `v1`
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Klik **Deploy**, salin **Web app URL** (berakhiran `/exec`).
6. Masukkan URL ke `SHEETS_WEBAPP_URL` dan secret ke `SHEETS_SECRET`. Lokal: salin `.env.example` jadi `.env.local` lalu isi, kemudian restart `npm run dev`. Production: Vercel → Settings → Environment Variables, lalu redeploy.
7. Jalankan `testSubmit` dari editor, atau isi form di web sampai layar "TERIMA KASIH!", lalu cek baris baru di tab Jawaban. Hapus baris tes setelahnya.

> "Who has access: Anyone" diperlukan supaya server Vercel bisa memanggilnya tanpa login Google. Keamanannya dijaga oleh `SECRET`: permintaan tanpa secret yang benar ditolak.

### Saat kode Apps Script diubah

Menyimpan kode **tidak** otomatis mengubah versi yang sedang berjalan.

1. Tempel `Code.gs` baru, simpan (Ctrl+S).
2. Kalau ada kolom baru: pilih `setupSheet` → **Run**. Data lama aman, header baru ditambahkan di kanan, Ringkasan dan Panduan dibuat ulang.
3. Perbarui deployment: **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy.**
4. Baru setelah itu deploy web (Vercel), kalau web juga berubah.

Dengan cara ini URL tetap sama. Jangan pakai "New deployment" lagi, karena URL-nya akan berubah dan env di Vercel harus diganti.

## 5. Serah terima ke client

- [ ] Sheets production dibuat di akun client, bukan akun developer.
- [ ] Developer diberi akses Editor selama masa pemeliharaan, lalu dicabut setelah selesai.
- [ ] Client tahu cara membuka tab Panduan.
- [ ] Secret disimpan client di tempat aman (password manager), tidak dikirim lewat grup chat.
- [ ] Kalau secret bocor: ganti `SECRET` di Script Properties **dan** `SHEETS_SECRET` di Vercel, lalu redeploy Vercel.

## 6. Batasan dan troubleshooting

Apps Script punya kuota harian dan batas eksekusi bersamaan. Untuk skala survei kampus/komunitas biasanya aman. Kalau kampanye diperkirakan sangat ramai, cek [kuota resmi](https://developers.google.com/apps-script/guides/services/quotas) dan pertimbangkan pindah ke Google Sheets API dengan service account.

| Gejala | Penyebab umum | Solusi |
|---|---|---|
| Web menampilkan "Server lagi sibuk…" terus | Env belum diisi, URL/secret salah, atau deployment belum diperbarui | Cek env (log server menulis `[sheets] …`), cek log di Apps Script → Executions |
| Respons berisi halaman HTML login Google | "Who has access" bukan *Anyone* | Edit deployment, ubah akses |
| Perubahan kode tidak berpengaruh | Belum buat *New version* | Lihat "Saat kode Apps Script diubah" |
| Jam di Sheets selisih 7 jam | Zona waktu belum WIB | Jalankan ulang `setupSheet()` |
| Kolom baru tidak terisi | Judul header tidak sama persis dengan kunci di `toRow()`, atau web sudah dideploy sebelum `setupSheet()` dijalankan | Samakan teks header, atau jalankan ulang `setupSheet()`. Jawaban yang masuk sebelum kolomnya ada tidak bisa dipulihkan |
| Web bilang sukses tapi baris tidak muncul | Kiriman dianggap bot (diisi < 5 detik atau field jebakan terisi) | Wajar untuk bot. Untuk tes manual, isi form dengan normal |
