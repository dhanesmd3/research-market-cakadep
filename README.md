# RangkaiAsaBermakna — Web Market Research

Website satu halaman (one-page, scroll panjang) untuk mengumpulkan pendapat audiens lewat form singkat. Setiap jawaban otomatis masuk ke **Google Sheets** milik client dengan tampilan yang rapi, lalu jawaban yang disetujui tampil kembali di web sebagai **word cloud**.

Referensi gaya dan alur: <https://www.dekatberdampak.com/IKMTitipPesan>
Desain final: dari client (Canva), menyusul.

> Status: **Fase 1–2.** Proyek Next.js sudah berjalan dan section 1 (hero) sudah dibuat dari desain final. Section lain masih memakai teks dan rencana sementara.

---

## Isi halaman (ringkas)

1. **Header**: tidak ada di desain saat ini
2. **Hero (section 1)**: "HALO, TEMAN - TEMAN" dengan gaya pixel art (langit, awan, semak, tanah)
3. **Kenalan (section 2)**: mobil dengan 3 wajah pembuat survei + bubble nama
4. **Ajakan (section 3)**: "Siapkah kalian membantu kami?" + YES/NO
5. **Form (section 4)**: survei bergaya jendela Paint (4a–4d), terkirim ke Google Sheets
6. **Penutup (section 5)**: komputer retro berisi ucapan terima kasih, CONTACT US, atribusi font

Rincian per section ada di [`docs/CONTENT.md`](docs/CONTENT.md).

## Tech stack

| Bagian | Pilihan | Alasan |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Sama dengan referensi, ada API route untuk menyembunyikan URL Sheets |
| Styling | Tailwind CSS | Cepat untuk responsive, token warna terpusat |
| Animasi | Motion (`motion/react`) | Animasi scroll, pop-in kata, bendera kotak surat |
| Validasi | Zod | Satu skema dipakai di client dan server |
| Database | Google Sheets + Google Apps Script (Web App) | Client cukup buka Sheets, gratis, tanpa dashboard tambahan |
| Hosting | Vercel | Gratis, cocok untuk Next.js, domain custom mudah |

Detail arsitektur ada di [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Mulai lokal

```bash
# 1. install
npm install

# 2. salin env lalu isi nilainya (lihat tabel di bawah)
cp .env.example .env.local

# 3. jalankan
npm run dev        # http://localhost:3000
```

### Environment variables

| Nama | Wajib | Contoh | Keterangan |
|---|---|---|---|
| `SHEETS_WEBAPP_URL` | ya | `https://script.google.com/macros/s/AKfy.../exec` | URL deployment Apps Script. **Server only**, jangan pakai prefix `NEXT_PUBLIC_` |
| `SHEETS_SECRET` | ya | string acak 32+ karakter | Harus sama dengan Script Property `SECRET` di Apps Script |
| `NEXT_PUBLIC_SITE_URL` | nanti | `https://titippesan.id` | Untuk meta tag & Open Graph (belum dipakai) |
| `NEXT_PUBLIC_WA_NUMBER` | tidak | `628xxxxxxxxxx` | Nomor tombol WhatsApp, format internasional tanpa `+` (belum dipakai) |

Cara membuat `SHEETS_WEBAPP_URL` dan `SHEETS_SECRET`: [`docs/GOOGLE-SHEETS.md`](docs/GOOGLE-SHEETS.md).

### Scripts

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server development |
| `npm run build` | Build production |
| `npm run start` | Menjalankan hasil build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Cek TypeScript tanpa build |

## Struktur folder (rencana)

```
.
├── apps-script/            # kode Google Apps Script (disalin manual ke Sheets client)
│   └── Code.gs
├── docs/                   # semua dokumentasi proyek
│   └── mockup/             # mockup per section dari client (acuan, tidak dipasang)
├── public/
│   └── assets/             # aset dari client (lihat docs/ASSETS.md)
├── src/
│   ├── app/
│   │   ├── fonts/          # font lokal: NT Brick Sans, retropix/ (CC BY 3.0, wajib atribusi)
│   │   ├── api/
│   │   │   ├── submit/route.ts   # POST jawaban → Apps Script
│   │   │   └── words/route.ts    # GET daftar kata untuk word cloud
│   │   ├── globals.css     # Tailwind + token desain
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── sections/       # Hero, Kenalan, Ajakan (+ AjakanActions), FormSurvei, Penutup
│   │   ├── form/           # ChoiceChips, CheckboxGroup, ScaleSlider, Steps, NextArrow, units (r())
│   │   └── ui/             # PixelImage, Sparkle, ...
│   ├── content/
│   │   └── site.ts         # SEMUA teks halaman di satu file
│   └── lib/
│       ├── schema.ts       # skema Zod per halaman form (4a–4d)
│       ├── sheets.ts       # helper panggil Apps Script
│       └── words.ts        # normalisasi & gaya word cloud
├── AGENTS.md               # dibuat otomatis oleh Next.js (aturan untuk AI agent)
├── .env.example
├── CHANGELOG.md
├── CLAUDE.md
└── README.md
```

## Dokumentasi

| File | Isi |
|---|---|
| [`docs/PRD.md`](docs/PRD.md) | Tujuan, ruang lingkup, kebutuhan, metrik sukses, pertanyaan terbuka |
| [`docs/CONTENT.md`](docs/CONTENT.md) | Teks dan struktur tiap section (sementara) |
| [`docs/FORM.md`](docs/FORM.md) | Spesifikasi form: field, validasi, state, anti-spam, cara menambah pertanyaan |
| [`docs/GOOGLE-SHEETS.md`](docs/GOOGLE-SHEETS.md) | Struktur Sheets, Apps Script, langkah setup untuk client |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Alur data, API, keamanan, performa, deploy |
| [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md) | Warna, tipografi, komponen, animasi, aturan responsive |
| [`docs/ASSETS.md`](docs/ASSETS.md) | Checklist aset dari client, format, ukuran, aturan export Canva |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Fase pengerjaan dan checklist |
| [`CHANGELOG.md`](CHANGELOG.md) | Catatan perubahan per versi |
| [`CLAUDE.md`](CLAUDE.md) | Aturan kerja untuk AI assistant di repo ini |

## Deploy

1. Push repo ke GitHub.
2. Import di Vercel → isi environment variables yang sama dengan `.env.local`.
3. Tambahkan domain custom di Vercel → Settings → Domains.
4. Tes kirim satu jawaban di production, lalu cek baris barunya di Sheets.

Checklist sebelum rilis ada di [`docs/ROADMAP.md`](docs/ROADMAP.md#fase-5--rilis).
