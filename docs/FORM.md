# Spesifikasi form

Form adalah bagian terpenting di proyek ini. Semua keputusan di sini mengutamakan dua hal: **data yang masuk bersih** dan **pengisi tidak pernah bingung apakah jawabannya terkirim**.

## 1. Field

### Terlihat oleh pengisi (desain section 4)

Form berbentuk jendela Paint dengan lima halaman (4a–4e) di section yang sama (`#form`), dikelompokkan jadi tiga langkah di sidebar: Tentang kamu (4a), Opinimu (4b, 4c), Tentang Sosmas (4d, 4e). NEXT memvalidasi halaman sekarang dulu. Langkah yang sudah dicapai bisa dibuka lagi lewat sidebar (masuk ke halaman pertamanya).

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
| 4e | — | — | — | **menunggu desain** |

Skema Zod per halaman ada di `src/lib/schema.ts` (`tentangKamuSchema`, `opinimuSchema`, `opinimuLanjutanSchema`, `tentangSosmasSchema`, `validatePage`). Semua daftar opsi dibaca dari `site.ts`, jadi menambah opsi cukup di satu tempat. Untuk Sheets nanti, pilihan ganda disimpan sebagai satu sel berisi opsi yang dipisah koma.

> **Status:** pengiriman ke `/api/submit` dan Google Sheets belum dibuat (Fase 3). Field `word` (satu kata) dan word cloud dari v1 tidak ada di desain baru dan menunggu keputusan client. Bagian §2–§8 di bawah masih menjelaskan alur v1 dan akan diperbarui saat Fase 3.

### Tersembunyi (diisi otomatis)

| Field | Asal | Disimpan di Sheets | Keterangan |
|---|---|---|---|
| `website` | input tersembunyi | tidak | **Honeypot.** Manusia tidak melihatnya. Kalau terisi, kiriman dianggap bot |
| `startedAt` | waktu form pertama kali tampil (ms) | tidak | Kiriman < 1,5 detik setelah form tampil dianggap bot |
| `clientId` | UUID acak di `localStorage` | ya (ID Perangkat) | Anonim. Untuk menghitung pengisi unik dan rate limit |
| `utm_source`, `utm_medium`, `utm_campaign` | query string URL | ya | Untuk tahu kampanye mana yang paling efektif |
| `referrer` | `document.referrer` | ya | Kosong kalau dibuka langsung |
| `page` | `location.pathname` | ya | Berguna kalau nanti ada lebih dari satu halaman survei |
| `device` | dihitung di server dari User-Agent | ya | `HP`, `Tablet`, atau `Desktop`. User-Agent mentah tidak disimpan |

**Tidak disimpan:** alamat IP, User-Agent lengkap, lokasi, atau data pribadi lain di luar field yang diisi sendiri oleh pengisi. Desain baru menanyakan `nama` (boleh inisial), jadi teks privasi di halaman perlu menyebutkan hal itu.

## 2. Normalisasi

Dilakukan di server sebelum dikirim ke Sheets:

1. `trim()` lalu hapus semua spasi di tengah.
2. Normalisasi Unicode `NFKC`.
3. Simpan dua versi:
   - **Kata:** persis seperti diketik.
   - **Kata (normal):** huruf kecil. Dipakai untuk menghitung, word cloud, dan daftar blokir.

## 3. State form

| State | Tampilan | Masuk dari |
|---|---|---|
| `idle` | Placeholder + hint abu-abu | awal, setelah sukses |
| `invalid` | Hint berubah jadi pesan error merah, input bergetar pelan | validasi client gagal |
| `submitting` | Tombol nonaktif + spinner, teks `Mengirim…` | klik Kirim / Enter |
| `success` | Kata pop-in ke word cloud, bendera kotak surat naik, pesan sukses 3 detik, input dikosongkan | respons `ok: true` |
| `error` | Pesan error + tombol coba lagi. **Isi input tidak dihapus** | jaringan/server gagal |
| `cooldown` | Tombol nonaktif dengan hitung mundur | 5 detik setelah sukses, atau respons 429 |

Aturan:

- Pesan error dan sukses diumumkan ke pembaca layar lewat `aria-live="polite"`.
- Enter di input = kirim.
- Validasi berjalan saat kirim, bukan setiap ketikan. Setelah error tampil, validasi ulang setiap ketikan supaya error hilang begitu input benar.
- Input otomatis membuang spasi saat diketik dan membatasi panjang ke 24 karakter.

## 4. Pesan error

| Kode | Kapan | Teks untuk pengisi |
|---|---|---|
| `EMPTY` | input kosong | Isi dulu satu katanya ya. |
| `TOO_LONG` | > 24 karakter | Maksimal 24 karakter ya. |
| `INVALID_CHARS` | ada simbol atau spasi | Cuma huruf atau angka, tanpa spasi atau simbol. |
| `RATE_LIMITED` | terlalu sering | Pelan-pelan dulu ya, coba lagi dalam {detik} detik. |
| `NETWORK` | fetch gagal / offline | Koneksi lagi putus. Kata kamu belum terkirim, coba lagi ya. |
| `SERVER` | Apps Script error / timeout | Kotak suratnya lagi macet. Coba lagi sebentar lagi ya. |
| `BOT` | honeypot terisi / terlalu cepat | Tidak ditampilkan. Server membalas sukses palsu supaya bot tidak belajar |

Pesan error form section 4 (teks di `form.errors` pada `site.ts`). Tampil di bawah field dan terhubung lewat `aria-describedby` + `aria-invalid`. Saat NEXT ditekan, fokus pindah ke field pertama yang salah sehingga pembaca layar ikut membacakan errornya.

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

Request:

```json
{
  "word": "semangat",
  "website": "",
  "startedAt": 1765450000000,
  "clientId": "7f0c2b9e-…",
  "utm": { "source": "instagram", "medium": "story", "campaign": "launch" },
  "referrer": "https://l.instagram.com/",
  "page": "/"
}
```

Respons:

| Status | Body | Arti |
|---|---|---|
| 200 | `{ "ok": true, "id": "J-8F3K2A", "display": true }` | Tersimpan dan boleh tampil di word cloud |
| 200 | `{ "ok": true, "id": "J-8F3K2A", "display": false }` | Tersimpan tapi disembunyikan (kena daftar blokir). Client tetap tampilkan sukses, kata **tidak** ditambahkan ke word cloud |
| 400 | `{ "ok": false, "code": "INVALID_CHARS" }` | Validasi gagal |
| 429 | `{ "ok": false, "code": "RATE_LIMITED", "retryAfter": 42 }` | Terlalu sering |
| 502 | `{ "ok": false, "code": "SERVER" }` | Apps Script gagal atau timeout (8 detik) |

### `GET /api/words`

```json
{
  "words": [{ "text": "semangat", "count": 41 }, { "text": "maju", "count": 17 }],
  "total": 312,
  "updatedAt": "2026-12-11T09:00:00+07:00"
}
```

- Maks. 150 kata, urut dari yang paling sering.
- Hanya kata dengan *Tampilkan* tercentang.
- Di-cache 60 detik di Next.js (`WORDS_REVALIDATE_SECONDS`) dan 30 detik di Apps Script, jadi perubahan di Sheets terlihat di web dalam ±1–2 menit.

## 6. Anti-spam dan batas kiriman

| Lapisan | Aturan |
|---|---|
| Client | Cooldown 5 detik setelah sukses |
| Honeypot | Field `website` harus kosong |
| Waktu isi | Minimal 1,5 detik sejak form tampil |
| Server (Next.js) | Validasi ulang dengan skema Zod yang sama |
| Apps Script | Maks. 10 kiriman per `clientId` per jam (diatur di Script Property `RATE_LIMIT_PER_HOUR`) |
| Daftar blokir | Kata yang cocok dengan tab **Blokir** di Sheets otomatis `Tampilkan = FALSE` |
| Moderasi manual | Client mengosongkan checkbox *Tampilkan* di Sheets |

Kalau spam tetap tinggi setelah rilis, tambahkan Cloudflare Turnstile (gratis, tanpa teka-teki gambar). Belum dipasang di v1 supaya pengisian tetap mulus.

## 7. Menambah pertanyaan (untuk market research lanjutan)

Form disiapkan supaya pertanyaan bisa ditambah tanpa membongkar kode. Pertanyaan didefinisikan di `src/content/site.ts`:

```ts
form: {
  questions: [
    { id: "word", type: "word", label: "Tinggalkan satu kata…", required: true, maxLength: 24 },
    // contoh tambahan:
    { id: "asal", type: "choice", label: "Kamu dari mana?", required: false,
      options: ["Fakultas A", "Fakultas B", "Lainnya"] },
    { id: "skor", type: "scale", label: "Seberapa setuju kamu?", min: 1, max: 5, required: false },
    { id: "saran", type: "text", label: "Ada saran lain?", required: false, maxLength: 280 },
  ],
}
```

| `type` | Komponen | Validasi |
|---|---|---|
| `word` | input satu kata (gaya bubble) | seperti §1 |
| `text` | textarea | panjang maks. `maxLength` |
| `choice` | tombol pilihan (pill) | harus salah satu dari `options` |
| `scale` | deretan angka `min`–`max` | angka bulat dalam rentang |

Langkah menambah pertanyaan:

1. Tambah objek di `questions`.
2. Tambah kolom baru **di paling kanan** tab Jawaban dengan judul persis sama dengan `id` pertanyaan. Apps Script menulis berdasarkan nama kolom, bukan urutan, jadi kolom lama aman.
3. Perbarui tabel di `docs/GOOGLE-SHEETS.md` dan `docs/CONTENT.md`.
4. Kalau perlu, tambah rumus ringkasan di tab Ringkasan.

Kalau pertanyaannya lebih dari 3, pertimbangkan format langkah demi langkah (satu pertanyaan per layar) supaya tetap ringan di HP.

## 8. Analytics event

| Event | Kapan | Properti |
|---|---|---|
| `form_view` | section kotak pesan terlihat ≥ 50% | — |
| `form_start` | pertama kali mengetik | — |
| `form_submit_success` | respons ok | `display` |
| `form_submit_error` | respons gagal | `code` |
| `whatsapp_click` | klik tombol WA | — |

Kata yang diketik **tidak** dikirim ke analytics.
