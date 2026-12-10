# Arsitektur

## 1. Gambaran besar

```mermaid
flowchart LR
  subgraph Browser
    P[Halaman Next.js<br/>static + client components]
  end
  subgraph Vercel
    R1["/api/submit<br/>(route handler)"]
    R2["/api/words<br/>(route handler, cache 60 dtk)"]
  end
  subgraph Google
    AS[Apps Script Web App]
    GS[(Google Sheets<br/>milik client)]
  end
  P -- POST kata --> R1 --> AS --> GS
  P -- GET daftar kata --> R2 --> AS
  GS -. dibaca client .-> C[Client buka Sheets]
```

- Halaman dirender statis saat build (cepat, murah). Bagian interaktif (form, word cloud, animasi) adalah client component.
- Server Next.js hanya jadi perantara tipis: validasi, sembunyikan secret, cache.
- Tidak ada database lain. Sheets adalah satu-satunya sumber data.

## 2. Komponen

| Lapisan | File | Tanggung jawab |
|---|---|---|
| Halaman | `src/app/page.tsx` | Menyusun section dari `site.ts` |
| Section | `src/components/sections/*` | `Hero`, `Kenalan`, `Percakapan`, `KotakPesan`, `Footer` |
| UI | `src/components/ui/*` | `WordPill`, `WordCloud`, `SpeechBubbleInput`, `ChatBubble`, `ProfileCard`, `DitherBg`, `SquareCursor`, `WhatsAppButton` |
| Konten | `src/content/site.ts` | Semua teks dan path aset |
| Skema | `src/lib/schema.ts` | Skema Zod form, dipakai client & server |
| Sheets | `src/lib/sheets.ts` | `callSheets(action, payload)` dengan timeout 8 detik |
| Kata | `src/lib/words.ts` | Normalisasi, pemilihan gaya pill (hash kata → varian, ukuran, rotasi) |
| Apps Script | `apps-script/Code.gs` | Lihat `GOOGLE-SHEETS.md` §3 |

## 3. Alur kirim jawaban

1. `KotakPesan` memvalidasi input dengan skema Zod.
2. `fetch("/api/submit")` dengan body sesuai `FORM.md` §5.
3. Route handler:
   1. Parse & validasi ulang dengan skema yang sama.
   2. Honeypot terisi atau `startedAt` < 1,5 detik → balas `200 { ok: true, display: false }` tanpa menyimpan.
   3. Hitung `device` dari header `user-agent`.
   4. Rate limit ringan per IP di memori (best-effort, karena serverless bisa punya banyak instance). Rate limit utama ada di Apps Script per `clientId`.
   5. `callSheets("submit", data)` dengan timeout 8 detik.
   6. Teruskan hasilnya ke browser dengan kode status sesuai `FORM.md` §5.
4. Sukses + `display: true` → kata ditambahkan ke word cloud secara optimistic.

## 4. Alur word cloud

1. Saat section kotak pesan hampir terlihat, `WordCloud` memanggil `GET /api/words`.
2. Route handler memanggil `callSheets("words")` dan menyimpan hasil dengan `revalidate = WORDS_REVALIDATE_SECONDS` (default 60).
3. Apps Script juga meng-cache hasil hitungan 30 detik, supaya Sheets tidak dihitung ulang di setiap permintaan.
4. Ukuran kata mengikuti frekuensi (4 tingkat). Varian warna dan rotasi dipilih dari hash kata, sehingga kata yang sama selalu tampil sama.
5. Kalau gagal dimuat: tampilkan kata contoh dari `site.ts` tanpa pesan error. Form tetap bisa dipakai.

Batas tampil: 150 kata di desktop, 60 di HP (dipotong di client).

## 5. Keamanan

| Risiko | Penanganan |
|---|---|
| URL Apps Script bocor lalu dibanjiri | URL & secret hanya di env server. Apps Script menolak permintaan tanpa `SECRET` |
| Spam / bot | Honeypot, waktu isi minimum, cooldown, rate limit per perangkat, daftar blokir, moderasi manual |
| Kata kasar tampil publik | Daftar blokir + opsi `AUTO_APPROVE=false` |
| XSS lewat kata | Kata hanya huruf/angka (regex), dan React selalu me-render sebagai teks |
| Data pribadi | Tidak mengumpulkan IP, nama, atau lokasi. ID perangkat acak dan anonim |
| Secret tertulis di repo | `.env*` di `.gitignore`, hanya `.env.example` yang di-commit |

Header keamanan dasar di `next.config`: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimal.

Kalau nanti form mengumpulkan data pribadi (nama, nomor HP, email), wajib menambahkan persetujuan yang jelas dan kebijakan privasi singkat sesuai UU Pelindungan Data Pribadi (UU No. 27 Tahun 2022).

## 6. Performa

| Target | Cara |
|---|---|
| LCP < 2,5 dtk di HP | Gambar hero diprioritaskan (`priority`), SVG dioptimalkan dengan SVGO, font `display: swap` lewat `next/font` |
| JS kecil | Section statis tetap server component. Motion hanya dimuat di komponen yang beranimasi |
| Gambar ringan | Foto: WebP/AVIF lewat `next/image`, ukuran sesuai breakpoint. Ilustrasi besar: SVG atau WebP ≤ 300 KB |
| Tidak ada layout shift | Semua gambar punya `width`/`height` atau `aspect-ratio`. Word cloud punya tinggi minimum |
| Dither | Pola CSS (`radial-gradient`), bukan gambar besar dan bukan WebGL |

## 7. SEO & share

- Metadata dari `site.meta` lewat `generateMetadata`.
- Open Graph & Twitter card dengan `og.png` 1200 × 630.
- `robots.txt` dan `sitemap.xml` sederhana.
- `lang="id"` di `<html>`.

## 8. Lingkungan & deploy

| Lingkungan | Branch | Sheets | URL |
|---|---|---|---|
| Lokal | – | Dev | `localhost:3000` |
| Preview | branch selain `main` | Dev | URL preview Vercel |
| Production | `main` | **Production (client)** | domain client |

Env diatur per lingkungan di Vercel → Settings → Environment Variables.

## 9. Keputusan desain teknis

| Keputusan | Alternatif | Alasan memilih |
|---|---|---|
| Apps Script Web App | Google Sheets API + service account | Setup lebih sederhana untuk client, tidak perlu Google Cloud project, format Sheets bisa diatur dari script yang sama |
| Lewat route handler Next.js | Browser langsung ke Apps Script | Secret tersembunyi, tidak ada masalah CORS, validasi terpusat |
| Kolom ditulis berdasarkan nama header | Berdasarkan urutan | Menambah pertanyaan tidak merusak data lama |
| Satu halaman statis | Multi-halaman / CMS | Sesuai kebutuhan kampanye singkat. Teks cukup diubah di satu file |
| Dither di aset/CSS | Shader WebGL | Lebih ringan di HP. Efek real-time bisa ditambah nanti bila diminta |
