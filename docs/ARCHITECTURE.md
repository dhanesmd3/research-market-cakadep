# Arsitektur

## 1. Gambaran besar

```mermaid
flowchart LR
  subgraph Browser
    P[Halaman Next.js<br/>static + client components]
  end
  subgraph Vercel
    R1["/api/submit<br/>(route handler)"]
  end
  subgraph Google
    AS[Apps Script Web App]
    GS[(Google Sheets<br/>milik client)]
  end
  P -- POST jawaban --> R1 --> AS --> GS
  GS -. dibaca client .-> C[Client buka Sheets]
```

- Halaman dirender statis saat build (cepat, murah). Bagian interaktif (tombol YES/NO, form) adalah client component.
- Server Next.js hanya jadi perantara tipis: validasi ulang, deteksi bot, sembunyikan secret.
- Tidak ada database lain. Sheets adalah satu-satunya sumber data.

## 2. Komponen

| Lapisan | File | Tanggung jawab |
|---|---|---|
| Halaman | `src/app/page.tsx` | Menyusun section |
| Section | `src/components/sections/*` | `Hero`, `Kenalan`, `Ajakan` (+ `AjakanActions`), `FormSurvei` |
| Form | `src/components/form/*` | `Steps` (halaman 4a–4d + layar terima kasih), `ChoiceChips`, `CheckboxGroup`, `ScaleSlider`, `NextArrow` |
| UI | `src/components/ui/*` | `PixelImage`, `Sparkle` |
| Konten | `src/content/site.ts` | Semua teks dan path aset |
| Skema | `src/lib/schema.ts` | Skema Zod per halaman + `submissionSchema`, dipakai client & server |
| Sheets | `src/lib/sheets.ts` | `callSheets("submit", row)` dengan timeout 10 detik. **Server only** |
| API | `src/app/api/submit/route.ts` | Validasi, deteksi bot & perangkat, ubah jawaban jadi baris Sheets |
| Apps Script | `apps-script/Code.gs` | Lihat `GOOGLE-SHEETS.md` §3 |

## 3. Alur kirim jawaban

1. Tiap NEXT memvalidasi halaman sekarang (`validatePage`). Di halaman 4d, semua jawaban divalidasi sekali lagi (`answersSchema`).
2. `fetch("/api/submit")` dengan body sesuai `FORM.md` §5 (jawaban + honeypot, waktu mulai, ID perangkat, UTM, referrer, path).
3. Route handler:
   1. Tolak body > 10 KB atau bukan JSON.
   2. Validasi ulang dengan `submissionSchema`.
   3. Honeypot terisi atau diisi < 5 detik → balas `200 { ok: true }` tanpa menyimpan.
   4. Hitung `device` dari header `user-agent` (User-Agent mentah tidak disimpan).
   5. Ubah jawaban jadi baris berkunci nama header (`toRow()`), lalu `callSheets("submit", row)`.
   6. Teruskan hasilnya ke browser dengan kode status sesuai `FORM.md` §5.
4. Sukses → layar "TERIMA KASIH!" dan sidebar dikunci. Gagal → pesan di kanvas, jawaban tetap ada, NEXT bisa ditekan lagi.

Rate limit utama ada di Apps Script per ID perangkat. Tidak ada batas per IP karena Wi-Fi kampus membuat banyak pengisi berbagi satu IP.

## 4. Word cloud

Tidak dipakai di desain baru (tidak ada jawaban satu kata yang ditampilkan publik). `GET /api/words` tidak dibuat.

## 5. Keamanan

| Risiko | Penanganan |
|---|---|
| URL Apps Script bocor lalu dibanjiri | URL & secret hanya di env server (`src/lib/sheets.ts`, tanpa prefix `NEXT_PUBLIC_`). Apps Script menolak permintaan tanpa `SECRET` |
| Spam / bot | Honeypot, waktu isi minimum 5 detik, rate limit per perangkat, batas ukuran body |
| Rumus disisipkan lewat isian (CSV/formula injection) | Apps Script memberi petik di depan teks yang diawali `=`, `+`, `-`, `@` |
| XSS | Semua teks dirender React sebagai teks. Pilihan hanya boleh dari daftar opsi (`z.enum`) |
| Data pribadi | Form menanyakan **nama atau inisial**. Tidak mengumpulkan IP, lokasi, atau User-Agent mentah. ID perangkat acak dan anonim |
| Secret tertulis di repo | `.env*` di `.gitignore`, hanya `.env.example` (kosong) yang di-commit |

Header keamanan dasar di `next.config` (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimal) belum dipasang.

Karena form mengumpulkan nama, sebaiknya ada kalimat singkat di dekat form tentang untuk apa data dipakai dan siapa yang bisa melihatnya, sesuai semangat UU Pelindungan Data Pribadi (UU No. 27 Tahun 2022). Teksnya menunggu client.

## 6. Performa

| Target | Cara |
|---|---|
| LCP < 2,5 dtk di HP | Gambar hero diprioritaskan (`priority`), SVG dioptimalkan dengan SVGO, font `display: swap` lewat `next/font` |
| JS kecil | Section statis tetap server component. Motion hanya dimuat di komponen yang beranimasi |
| Gambar ringan | Foto: WebP/AVIF lewat `next/image`, ukuran sesuai breakpoint. Ilustrasi besar: SVG atau WebP ≤ 300 KB |
| Tidak ada layout shift | Semua gambar punya `width`/`height` atau `aspect-ratio`. Tempat pesan error dicadangkan |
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
