# Google Sheets sebagai database

Semua jawaban masuk ke satu Google Sheets milik client. Sheets ini sekaligus jadi "dashboard": client bisa melihat, menyaring, menyembunyikan jawaban, dan mengunduh data tanpa bantuan developer.

## 1. Cara kerja singkat

```mermaid
sequenceDiagram
  participant B as Browser
  participant N as Next.js /api/submit
  participant A as Apps Script Web App
  participant S as Google Sheets
  B->>N: POST kata + metadata
  N->>N: validasi (Zod), deteksi bot, deteksi perangkat
  N->>A: POST { secret, action: "submit", data }
  A->>A: cek secret, rate limit, daftar blokir, kunci (LockService)
  A->>S: tambah baris di tab Jawaban
  A-->>N: { ok, id, display }
  N-->>B: { ok, id, display }
```

- Browser **tidak pernah** berhubungan langsung dengan Apps Script. URL dan secret hanya ada di server Next.js.
- Apps Script menulis kolom **berdasarkan nama header**, bukan urutan. Menambah kolom di kanan tidak merusak apa pun.

## 2. Struktur spreadsheet

Nama file disarankan: `Titip Pesan — Jawaban [NAMA KAMPANYE]`.
Zona waktu spreadsheet: **Asia/Jakarta (WIB)**, diatur otomatis oleh `setupSheet()`.

Ada 4 tab. Semuanya dibuat dan diformat otomatis oleh fungsi `setupSheet()`.

### Tab 1 — `Jawaban`

Tempat semua jawaban. Satu baris = satu kiriman. Baris terbaru ditambahkan di bawah.

| Kol | Header | Isi | Diisi oleh | Lebar |
|---|---|---|---|---|
| A | `Waktu` | tanggal & jam kirim, format `11 Des 2026, 21.40` | script | 150 |
| B | `ID` | kode pendek unik, contoh `J-8F3K2A` | script | 100 |
| C | `Kata` | persis seperti diketik | script | 180 |
| D | `Kata (normal)` | huruf kecil, untuk hitungan | script | 180 |
| E | `Tampilkan` | ☑ checkbox. Kosongkan untuk menyembunyikan dari web | script, **client boleh ubah** | 100 |
| F | `Catatan` | bebas, untuk client | **client** | 240 |
| G | `Perangkat` | `HP` / `Tablet` / `Desktop` | script | 100 |
| H | `Sumber` | `utm_source`, atau domain referrer kalau UTM kosong | script | 130 |
| I | `Medium` | `utm_medium` | script | 110 |
| J | `Kampanye` | `utm_campaign` | script | 130 |
| K | `Referrer` | URL asal lengkap | script | 220 |
| L | `Halaman` | path halaman | script | 90 |
| M | `ID Perangkat` | UUID anonim | script | 120 |
| N | `Alasan disembunyikan` | `daftar blokir` atau kosong | script | 160 |

Format otomatis:

- Baris header dibekukan, tebal, teks putih di latar hitam `#111111`, tinggi 36 px.
- Warna selang-seling (banding) pada baris data supaya mudah dibaca.
- Filter aktif di header.
- Kolom G–N dikelompokkan (**bisa dilipat** dengan tombol `−` di atas kolom), supaya tampilan harian cukup Waktu → Catatan.
- Baris dengan *Tampilkan* tidak tercentang otomatis berwarna abu-abu dan teksnya dicoret.
- Header dilindungi (peringatan saat diedit) supaya tidak berubah tanpa sengaja.

### Tab 2 — `Ringkasan`

Angka dan grafik yang langsung terbaca. Isinya rumus, jadi diperbarui otomatis.

| Blok | Rumus inti |
|---|---|
| Total jawaban | `=COUNTA(Jawaban!B2:B)` |
| Kata unik | `=COUNTUNIQUE(Jawaban!D2:D)` |
| Jawaban hari ini | `=COUNTIFS(Jawaban!A2:A, ">="&TODAY())` |
| 7 hari terakhir | `=COUNTIFS(Jawaban!A2:A, ">="&TODAY()-6)` |
| Pengisi unik | `=COUNTUNIQUE(Jawaban!M2:M)` |
| Ditampilkan / disembunyikan | `=COUNTIF(Jawaban!E2:E, TRUE)` / `=COUNTIF(Jawaban!E2:E, FALSE)` |
| Top 20 kata | `=QUERY(Jawaban!D2:D, "select D, count(D) where D is not null group by D order by count(D) desc limit 20 label D 'Kata', count(D) 'Jumlah'", 0)` |
| Jawaban per hari | `=QUERY({ARRAYFORMULA(INT(Jawaban!A2:A)), Jawaban!B2:B}, "select Col1, count(Col2) where Col1 > 0 group by Col1 order by Col1 label Col1 'Tanggal', count(Col2) 'Jawaban'", 0)` |
| Per perangkat | `=QUERY(Jawaban!G2:G, "select G, count(G) where G is not null group by G order by count(G) desc label G 'Perangkat', count(G) 'Jumlah'", 0)` |
| Per sumber | `=QUERY(Jawaban!H2:H, "select H, count(H) where H is not null group by H order by count(H) desc label H 'Sumber', count(H) 'Jumlah'", 0)` |

Grafik yang dibuat otomatis:

1. Garis: jawaban per hari.
2. Batang horizontal: 10 kata teratas.
3. Donat: perangkat.

Tab ini dilindungi penuh (hanya pemilik yang bisa mengubah) supaya rumusnya tidak terhapus.

### Tab 3 — `Blokir`

Daftar kata yang otomatis disembunyikan dari word cloud. Client bisa menambah sendiri.

| Kol | Header | Isi |
|---|---|---|
| A | `Kata` | kata yang diblokir, huruf kecil |
| B | `Cara cocok` | dropdown: `sama persis` atau `mengandung` |

- `sama persis`: hanya kata yang identik.
- `mengandung`: kata yang memuat potongan ini (hati-hati, kata pendek bisa ikut memblokir kata yang wajar).
- Diisi awal dengan daftar kata kasar umum bahasa Indonesia & Inggris.
- Kata yang diblokir **tetap tercatat** di tab Jawaban, hanya `Tampilkan` = FALSE dan kolom N terisi `daftar blokir`.
- Perubahan daftar hanya berlaku untuk jawaban baru. Untuk jawaban lama, kosongkan checkbox secara manual.

### Tab 4 — `Panduan`

Teks petunjuk singkat untuk client, dibuat oleh `setupSheet()`:

1. **Menyembunyikan kata dari web:** kosongkan checkbox di kolom *Tampilkan*. Web diperbarui dalam ±1–2 menit.
2. **Mencari atau menyaring:** klik ikon filter di header kolom.
3. **Melihat kolom teknis:** klik tombol `+` di atas kolom G.
4. **Mengunduh data:** File → Download → CSV atau Excel.
5. **Jangan** mengganti nama tab, mengubah teks header, atau menghapus kolom. Menambah kolom baru di paling kanan boleh.
6. **Jangan** membagikan isi Script Properties (secret) ke siapa pun.

## 3. Apps Script

Kode ada di `apps-script/Code.gs` (dibuat di Fase 3) dan disalin manual ke editor Apps Script.

### Fungsi

| Fungsi | Dipanggil oleh | Tugas |
|---|---|---|
| `setupSheet()` | manual, sekali | Membuat/memformat 4 tab, zona waktu, grafik, proteksi. Aman dijalankan ulang (tidak menghapus data) |
| `doPost(e)` | Next.js | Router: `action: "submit"` atau `action: "words"` |
| `submit_(data)` | `doPost` | Cek rate limit, daftar blokir, tulis baris dengan `LockService` |
| `words_()` | `doPost` | Hitung kata dengan *Tampilkan* = TRUE, urut, maks. 150, cache 30 detik (`CacheService`) |
| `testSubmit()` | manual | Mengirim jawaban percobaan untuk tes cepat dari editor |

Kedua aksi memakai POST supaya secret tidak muncul di URL atau log.

### Script Properties

Diisi di Apps Script → Project Settings → Script Properties.

| Kunci | Contoh | Keterangan |
|---|---|---|
| `SECRET` | string acak 32+ karakter | Sama dengan `SHEETS_SECRET` di Vercel |
| `AUTO_APPROVE` | `true` | `true`: jawaban langsung tampil. `false`: semua jawaban baru `Tampilkan` = FALSE sampai dicentang client |
| `RATE_LIMIT_PER_HOUR` | `10` | Maks. kiriman per ID perangkat per jam |

Membuat secret (di terminal): `openssl rand -hex 24`

### Respons error dari Apps Script

| `code` | Arti |
|---|---|
| `UNAUTHORIZED` | secret salah |
| `RATE_LIMITED` | melewati batas per jam (disertai `retryAfter`) |
| `INVALID` | data tidak lolos validasi ulang |
| `BUSY` | tidak dapat kunci dalam 10 detik |
| `ERROR` | error lain (detail ditulis ke log Apps Script, bukan ke respons) |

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
   - Tambahkan 3 Script Properties dari tabel di atas.
4. Pilih fungsi `setupSheet` → **Run**. Google meminta izin:
   - *Review permissions* → pilih akun → muncul "Google hasn't verified this app" → **Advanced** → **Go to (nama project)** → **Allow**. Ini wajar karena script buatan sendiri.
5. **Deploy → New deployment** → ikon ⚙️ → **Web app**:
   - Description: `v1`
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Klik **Deploy**, salin **Web app URL** (berakhiran `/exec`).
6. Masukkan URL ke `SHEETS_WEBAPP_URL` dan secret ke `SHEETS_SECRET` (di `.env.local` untuk dev, di Vercel untuk production).
7. Jalankan `testSubmit` dari editor, atau kirim satu kata dari web, lalu cek baris baru di tab Jawaban.

> "Who has access: Anyone" diperlukan supaya server Vercel bisa memanggilnya tanpa login Google. Keamanannya dijaga oleh `SECRET`: permintaan tanpa secret yang benar ditolak.

### Saat kode Apps Script diubah

Menyimpan kode **tidak** otomatis mengubah versi yang sedang berjalan.

**Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy.**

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
| Web menampilkan "Kotak suratnya lagi macet" terus | URL/secret salah, atau deployment belum diperbarui | Cek env Vercel, cek log di Apps Script → Executions |
| Respons berisi halaman HTML login Google | "Who has access" bukan *Anyone* | Edit deployment, ubah akses |
| Perubahan kode tidak berpengaruh | Belum buat *New version* | Lihat "Saat kode Apps Script diubah" |
| Jam di Sheets selisih 7 jam | Zona waktu belum WIB | Jalankan ulang `setupSheet()` |
| Kata yang disembunyikan masih tampil | Cache | Tunggu ±1–2 menit |
| Kolom baru tidak terisi | Judul header tidak sama persis dengan `id` pertanyaan | Samakan teks header |
