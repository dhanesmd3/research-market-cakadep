# Aset dari client

Checklist semua aset yang dibutuhkan, format, ukuran, dan aturan export dari Canva. Kirim file ini ke client sebagai panduan.

## 1. Yang perlu dikirim client

1. **Mockup utuh:** export tiap section atau seluruh halaman sebagai PNG/PDF, versi desktop (lebar 1440 px) dan, kalau ada, HP (lebar 390 px). Ini acuan tampilan, bukan aset yang dipasang.
2. **Aset terpisah:** sesuai tabel §2.
3. **Warna:** daftar kode hex.
4. **Font:** nama font yang dipakai (lihat §4).
5. **Teks:** semua copy di satu Google Doc, mengikuti urutan di `CONTENT.md`.
6. **Catatan interaksi:** poin singkat, misalnya "bendera naik saat kata terkirim".

## 2. Daftar aset

Simpan di `public/assets/`. Status: ☐ belum, ◐ sementara, ☑ final.

| File | Isi | Format | Ukuran minimum | Latar | Status |
|---|---|---|---|---|---|
| `logo.svg` | Logo utama | SVG (atau PNG) | lebar 600 px kalau PNG | transparan | ☐ |
| `favicon.png` | Ikon tab browser | PNG persegi | 512 × 512 | bebas | ☐ |
| `og.png` | Gambar saat link dibagikan | PNG/JPG | 1200 × 630 | penuh | ☐ |
| `hero-langit.png` | Langit pixel biru (latar section 1) | PNG | 1396 × 1072 | penuh | ☑ |
| `hero-awan.png` | Awan (dipakai 2×: kiri & kanan) | PNG | 591 × 180 | transparan | ☑ |
| `hero-vines.png` | Vines menggantung (dipakai 2×) | PNG | 98 × 261 | transparan | ☑ |
| `hero-tanda-seru.png` | Tanda seru merah + ledakan kuning | PNG | 360 × 348 | transparan | ☑ |
| `hero-label.png` | Kotak label merah untuk "TEMAN - TEMAN" (tanpa teks) | PNG | 543 × 118 | transparan | ☑ |
| `hero-semak-kiri.png` | Semak + jamur (kiri bawah) | PNG | 395 × 205 | transparan | ☑ |
| `hero-semak-kanan.png` | Semak berbunga (kanan bawah) | PNG | 609 × 177 | transparan | ☑ |
| `hero-tanah.png` | Rumput + tanah (paling bawah) | PNG | 1749 × 152 | penuh | ☑ |
| `orang-1.webp` | Foto orang 1 (badan, tanpa latar) | PNG/WebP | 1200 px tinggi | transparan | ☐ |
| `orang-1-bg.webp` | Latar kartu orang 1 | PNG/JPG | 1200 × 1500 | penuh | ☐ |
| `orang-1-avatar.webp` | Avatar bulat untuk chat | PNG/JPG persegi | 256 × 256 | bebas | ☐ |
| `orang-2.webp` | Foto orang 2 | PNG/WebP | 1200 px tinggi | transparan | ☐ |
| `orang-2-bg.webp` | Latar kartu orang 2 | PNG/JPG | 1200 × 1500 | penuh | ☐ |
| `orang-2-avatar.webp` | Avatar orang 2 | PNG/JPG persegi | 256 × 256 | bebas | ☐ |
| `kotak-surat.svg` | Ilustrasi kotak surat | SVG / PNG | 1200 px sisi terpanjang | transparan | ◐ (prototipe) |
| `kotak-surat-bendera.svg` | Bendera kotak surat **terpisah** (untuk animasi) | SVG / PNG | sama skala dengan kotak surat | transparan | ☐ |
| `footer-ilustrasi.svg` | Ilustrasi footer | SVG / PNG | lebar 2880 px | transparan atau penuh | ☐ |
| `bg-*.svg` | Bentuk gumpalan latar, kalau tidak dibuat dengan CSS | SVG | – | transparan | ☐ |

Nama file kebab-case, huruf kecil, tanpa spasi. Aset per section diberi awalan nama section-nya (`hero-…`, `kenalan-…`). Konversi ke WebP/AVIF dilakukan developer, **kecuali aset pixel art** (lihat §6).

Mockup utuh per section disimpan di `docs/mockup/` sebagai acuan, misalnya `docs/mockup/section-1-hero.png`. File ini tidak dipasang di web.

### Aset pixel art (section 1)

Ukuran file pixel art boleh kecil, karena di web diperbesar dengan `image-rendering: pixelated` sehingga tetap tajam. Yang penting: kirim ulang dengan **skala yang sama** antar-elemen, dan jangan di-export dengan efek blur/halus.

## 3. Aturan export dari Canva

- **Ukuran:** di menu Download, naikkan *Size* ke 2× atau 3×. Gambar yang tampil 600 px di layar butuh file minimal 1200 px agar tajam di HP.
- **Latar transparan:** centang *Transparent background* (butuh Canva Pro).
- **SVG:** pilih tipe file *SVG* (butuh Canva Pro). Paling bagus untuk logo dan ilustrasi datar.
- **Satu elemen per file** untuk aset yang dianimasikan, misalnya tangan, bendera, dan kotak surat dipisah.
- **Teks jangan ikut jadi gambar.** Judul dan kalimat ditulis ulang di web supaya bisa diedit, dibaca mesin pencari, dan tajam di semua layar.

### Elemen Premium Canva

Elemen berlabel Pro/Premium **tidak bisa di-download sendirian**, bahkan dengan akun Pro. Lisensinya hanya untuk dipakai di dalam sebuah desain. Pilihannya:

| Kebutuhan aset | Solusi |
|---|---|
| Harus terpisah (dianimasikan/interaktif) | Ganti dengan elemen gratis, gambar sendiri lalu upload, atau beli dari sumber stok aslinya |
| Cukup jadi bagian gambar statis | Export bersama elemen lain di section-nya (latar, dekorasi) sebagai satu gambar |

Jangan pakai trik menambah elemen tak terlihat untuk mengakali export, karena itu melanggar lisensi dan berisiko untuk proyek client.

## 4. Font

- Pilih font yang tersedia di [Google Fonts](https://fonts.google.com) (contoh: Figtree, Plus Jakarta Sans, Poppins, DM Sans).
- Banyak font bawaan Canva tidak bisa diunduh dan belum tentu berlisensi untuk web.
- Kalau client punya font berbayar sendiri, kirim file `.woff2`/`.otf` beserta bukti lisensi web.

### Font yang sudah dipakai

| Font | File | Dipakai untuk | Lisensi |
|---|---|---|---|
| NT Brick Sans (Nurrontype, 2022) | `src/app/fonts/nt-brick-sans.ttf` | Judul hero: "HALO," dan "TEMAN - TEMAN" | ⚠️ **Belum ada bukti lisensi web.** Metadata font menandai embedding terbatas (`fsType` 4). Pemilik repo sedang mencari versi berlisensi; ganti file-nya di path yang sama, tidak perlu ubah kode |

## 5. Efek dither / halftone

Efek titik-titik merah-kuning bisa dibuat dua cara:

| Cara | Kapan | Siapa |
|---|---|---|
| Sudah ada di gambar | Ilustrasi kompleks (gedung, kotak surat, footer) | Client/desainer, saat membuat ilustrasi |
| Pola CSS | Latar dan bentuk gumpalan sederhana | Developer |

Client cukup mengirim versi gumpalan polos (warna rata). Teksturnya ditambahkan di web supaya tetap tajam dan ringan.

## 6. Pengolahan oleh developer

1. SVG → dioptimalkan dengan SVGO.
2. PNG/JPG besar → dikonversi ke WebP (kualitas 80), maks. ±300 KB per gambar.
   **Pengecualian pixel art:** tetap PNG lossless dan disajikan dengan `unoptimized` + kelas `pixelated`, karena kompresi dan resampling membuat tepi piksel blur.
3. Foto → disajikan lewat `next/image` dengan `sizes` sesuai breakpoint.
4. File asli dari client disimpan di luar repo (Google Drive proyek). Yang masuk repo hanya versi teroptimasi.
5. **Latar sementara gambar langit hero:** versi mini 24 × 18 px (`hero.images.langit.placeholder` di `site.ts`) tampil sebelum `hero-langit.png` selesai dimuat, supaya langit tidak kedip/hilang saat refresh. Kalau `hero-langit.png` diganti, buat ulang lalu tempel hasilnya ke `site.ts`:

   ```bash
   python -c "from PIL import Image;import base64,io;b=io.BytesIO();Image.open('public/assets/hero-langit.png').convert('RGB').resize((24,18),Image.BOX).save(b,'PNG',optimize=True);print('data:image/png;base64,'+base64.b64encode(b.getvalue()).decode())"
   ```
