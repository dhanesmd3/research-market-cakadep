# Spesifikasi form

Form adalah bagian terpenting di proyek ini. Semua keputusan di sini mengutamakan dua hal: **data yang masuk bersih** dan **pengisi tidak pernah bingung apakah jawabannya terkirim**.

## 1. Field

### Terlihat oleh pengisi (desain section 4)

Form berbentuk jendela Paint dengan lima halaman (4a–4e) di section yang sama (`#form`), dikelompokkan jadi tiga langkah di sidebar: Tentang kamu (4a), Opinimu (4b, 4c), Tentang Sosmas (4d, 4e). NEXT memvalidasi halaman sekarang dulu. BACK (kiri bawah kanvas, di 4b–4e) kembali ke halaman sebelumnya tanpa validasi; jawaban tetap tersimpan, dan pesan gagal kirim dihapus. Langkah yang sudah dicapai bisa dibuka lagi lewat sidebar (masuk ke halaman pertamanya).

| Langkah | Field | Tipe | Wajib | Aturan |
|---|---|---|---|---|
| 4a Tentang kamu | `nama` | teks satu baris | ya | di-`trim`, 1–50 karakter. Boleh inisial |
| 4a | `fakultas` | pilihan tunggal (chip) | ya | salah satu dari `form.tentangKamu.fakultas.options` |
| 4a | `angkatan` | pilihan tunggal (kotak) | ya | salah satu dari `form.tentangKamu.angkatan.options` |
| 4b Opinimu | `pentingSosmas` | skala 1–5 (slider berlian) | ya | bilangan bulat 1–5. Dianggap belum diisi sampai slider disentuh |
| 4b | `tertarikSosmas` | skala 1–5 (slider berlian) | ya | bilangan bulat 1–5 |
| 4c Opinimu | `jenisKegiatan` | pilihan ganda (kotak centang) | ya, min. 1 | subset dari `form.opinimuLanjutan.questions[0].options`, urutan mengikuti urutan opsi |
| 4c | `isuSosial` | pilihan ganda | ya, min. 1 | subset dari `questions[1].options` |
| 4d Tentang Sosmas | `tahuSosmas` | skala 1–5 (slider berlian) | ya | bilangan bulat 1–5 |
| 4d | `prokerDiketahui` | pilihan ganda | **tidak** (boleh kosong) | subset dari `form.tentangSosmas.proker.options`. Boleh kosong karena orang yang belum kenal Sosmas memang mungkin tidak tahu satu pun |
| 4e Tentang Sosmas | `relevanSosmas` | skala 1–5 (slider berlian) | ya | bilangan bulat 1–5 |
| 4e | `mediaInformasi` | pilihan ganda | ya, min. 1 | subset dari `form.tentangSosmasLanjutan.media.options` |

Skema Zod per halaman ada di `src/lib/schema.ts` (`tentangKamuSchema`, `opinimuSchema`, `opinimuLanjutanSchema`, `tentangSosmasSchema`, `tentangSosmasLanjutanSchema`, `validatePage`). Semua daftar opsi dibaca dari `site.ts`, jadi menambah opsi cukup di satu tempat. Untuk Sheets nanti, pilihan ganda disimpan sebagai satu sel berisi opsi yang dipisah koma.

> NEXT di halaman terakhir (4e) mengirim semua jawaban ke `POST /api/submit`, lalu ke Google Sheets lewat Apps Script (`GOOGLE-SHEETS.md`). Field `word` (satu kata) dan word cloud dari rancangan v1 tidak dipakai lagi.

### Tersembunyi (diisi otomatis)

| Field | Asal | Disimpan di Sheets | Keterangan |
|---|---|---|---|
| `website` | input tersembunyi | tidak | **Honeypot.** Manusia tidak melihatnya. Kalau terisi, kiriman dianggap bot |
| `startedAt` | waktu form pertama kali tampil (ms) | tidak | Kiriman < 5 detik setelah form tampil dianggap bot (form punya 5 halaman, manusia tidak mungkin secepat itu) |
| `clientId` | UUID acak di `localStorage` (`titip-pesan:client-id`) | ya (ID Perangkat) | Anonim. Untuk menghitung perangkat unik dan rate limit |
| `utm_source`, `utm_medium`, `utm_campaign` | query string URL | ya | Untuk tahu kampanye mana yang paling efektif |
| `referrer` | `document.referrer` | ya | Kosong kalau dibuka langsung |
| `page` | `location.pathname` | ya | Berguna kalau nanti ada lebih dari satu halaman survei |
| `device` | dihitung di server dari User-Agent | ya | `HP`, `Tablet`, atau `Desktop`. User-Agent mentah tidak disimpan |

**Tidak disimpan:** alamat IP, User-Agent lengkap, lokasi, atau data pribadi lain di luar field yang diisi sendiri oleh pengisi. Desain baru menanyakan `nama` (boleh inisial), jadi teks privasi di halaman perlu menyebutkan hal itu.

## 2. Normalisasi

Dilakukan oleh skema Zod (`src/lib/schema.ts`) di browser **dan** di server:

1. `nama` di-`trim()`.
2. Pilihan ganda disimpan berurutan sesuai urutan opsi (bukan urutan klik), lalu digabung dengan `", "` saat ditulis ke Sheets.
3. Skala disimpan sebagai angka 1–5.
4. Di Apps Script, teks yang diawali `=`, `+`, `-`, atau `@` diberi petik di depan supaya tidak dibaca sebagai rumus.

## 3. State form

| State | Tampilan | Masuk dari |
|---|---|---|
| `idle` | Halaman 4a–4e, NEXT pindah halaman | awal |
| `invalid` | Pesan error kuning di bawah pertanyaan, fokus ke pertanyaan pertama yang salah | NEXT saat halaman belum lengkap |
| `sending` | NEXT nonaktif, teks jadi `MENGIRIM...`, panah berkedip pelan (mati saat reduced motion) | NEXT di halaman 4e |
| `error` | Pesan gagal di kiri bawah kanvas (`role="status"`). **Jawaban tidak dihapus**, NEXT bisa ditekan lagi | respons gagal / jaringan putus |
| `done` | Layar "TERIMA KASIH!" di kanvas, sidebar dikunci supaya tidak terkirim dua kali | respons `ok: true` |

## 4. Pesan error

Pesan gagal kirim ada di `form.submitErrors` (`site.ts`):

| Kode | Kapan | Teks untuk pengisi |
|---|---|---|
| `INVALID` | jawaban tidak lolos validasi server | Ada jawaban yang belum lengkap. Cek lagi halaman sebelumnya ya. |
| `RATE_LIMITED` | melewati batas kiriman per perangkat | Kamu sudah mengirim beberapa kali. Coba lagi nanti ya. |
| `NETWORK` | fetch gagal / offline | Koneksi lagi putus. Jawabanmu belum terkirim, coba lagi ya. |
| `SERVER` | Apps Script error, timeout, atau env belum diisi | Server lagi sibuk. Jawabanmu belum terkirim, coba lagi sebentar lagi ya. |
| `BOT` | honeypot terisi / terlalu cepat | Tidak ditampilkan. Server membalas sukses palsu supaya bot tidak belajar |

Pesan error per field (teks di `form.errors` pada `site.ts`). Tampil di bawah field dan terhubung lewat `aria-describedby` + `aria-invalid`. Saat NEXT ditekan, fokus pindah ke field pertama yang salah sehingga pembaca layar ikut membacakan errornya.

| Kunci | Kapan | Teks |
|---|---|---|
| `namaKosong` | nama kosong | Isi dulu nama atau inisialmu ya. |
| `namaPanjang` | nama > 50 karakter | Maksimal 50 karakter ya. |
| `fakultas` | belum pilih fakultas | Pilih asal fakultasmu dulu ya. |
| `angkatan` | belum pilih angkatan | Pilih angkatanmu dulu ya. |
| `skala` | slider belum disentuh | Geser berliannya dulu ya. |
| `pilihMinimal` | pilihan ganda wajib belum dicentang | Pilih minimal satu ya. |

## 5. Kontrak API

### `POST /api/submit`

Route handler: `src/app/api/submit/route.ts`. Request (skema `submissionSchema`):

```json
{
  "answers": {
    "nama": "Dhan",
    "fakultas": "FASILKOM",
    "angkatan": "2024",
    "pentingSosmas": 4,
    "tertarikSosmas": 5,
    "jenisKegiatan": ["DONASI", "SEMINAR"],
    "isuSosial": ["PENDIDIKAN"],
    "tahuSosmas": 3,
    "prokerDiketahui": [],
    "relevanSosmas": 4,
    "mediaInformasi": ["INFOGRAFIS", "REELS"]
  },
  "meta": {
    "website": "",
    "startedAt": 1765450000000,
    "clientId": "7f0c2b9e-…",
    "utm": { "source": "instagram", "medium": "story", "campaign": "launch" },
    "referrer": "https://l.instagram.com/",
    "page": "/"
  }
}
```

Respons:

| Status | Body | Arti |
|---|---|---|
| 200 | `{ "ok": true, "id": "J-8F3K2A" }` | Tersimpan (atau bot: `id` palsu `J-000000`, tidak disimpan) |
| 400 | `{ "ok": false, "code": "INVALID" }` | Body bukan JSON atau tidak lolos validasi |
| 413 | `{ "ok": false, "code": "INVALID" }` | Body > 10 KB |
| 429 | `{ "ok": false, "code": "RATE_LIMITED", "retryAfter": 1200 }` | Terlalu sering dari perangkat yang sama |
| 502 | `{ "ok": false, "code": "SERVER" }` | Apps Script gagal, timeout (10 detik), atau env belum diisi |

## 6. Anti-spam dan batas kiriman

| Lapisan | Aturan |
|---|---|
| Client | NEXT nonaktif selama mengirim. Setelah sukses, form diganti layar terima kasih |
| Honeypot | Field `website` tersembunyi harus kosong |
| Waktu isi | Minimal 5 detik sejak form tampil |
| Server (Next.js) | Validasi ulang dengan skema Zod yang sama, batas body 10 KB |
| Apps Script | Secret wajib, validasi ulang ringan, maks. 10 kiriman per `clientId` per jam (`RATE_LIMIT_PER_HOUR`) |

Tidak ada rate limit per IP: mahasiswa yang memakai Wi-Fi kampus berbagi IP yang sama, jadi batas per IP bisa memblokir pengisi asli. Kalau spam tetap tinggi setelah rilis, tambahkan Cloudflare Turnstile (gratis, tanpa teka-teki gambar).

## 7. Menambah pertanyaan

1. Tambah teks pertanyaan di `site.ts` (`form.*`) dan komponen di `src/components/form/Steps.tsx`.
2. Tambah field di skema halaman terkait dan di `FormDraft`/`emptyDraft` (`src/lib/schema.ts`).
3. Tambah kunci baru di `toRow()` (`src/app/api/submit/route.ts`) dan di `COLUMNS` (`apps-script/Code.gs`), **di paling kanan**.
4. Tempel `Code.gs` baru, jalankan ulang `setupSheet()` (header baru ditambahkan di kanan, data lama aman), lalu deploy versi baru Apps Script (`GOOGLE-SHEETS.md` §4). **Lakukan ini sebelum deploy web.** Apps Script hanya menulis ke header yang sudah ada, jadi jawaban baru yang masuk sebelum kolomnya dibuat akan terbuang.
   Validasi ulang di Apps Script untuk kolom baru dibuat longgar (boleh tidak ada), supaya kiriman dari web versi lama tetap diterima selama jeda deploy. Contoh: `OPTIONAL_SCALE_COLUMNS`.
5. Perbarui tabel di `docs/GOOGLE-SHEETS.md`, `docs/CONTENT.md`, dan dokumen ini.

## 8. Analytics event

Belum dipasang. Rencana:

| Event | Kapan | Properti |
|---|---|---|
| `form_view` | section form terlihat ≥ 50% | — |
| `form_page` | pindah halaman form | `page` |
| `form_submit_success` | respons ok | — |
| `form_submit_error` | respons gagal | `code` |

Isi jawaban (termasuk nama) **tidak** dikirim ke analytics.
