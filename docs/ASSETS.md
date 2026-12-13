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
| `kenalan-judul.png` | Badge "MARI SALING MENGENAL" (teks sudah di gambar) | PNG | 508 × 151 | transparan | ☑ |
| `kenalan-mobil.png` | Mobil merah | PNG | 680 × 544 | transparan | ☑ |
| `kenalan-lampu.png` | Lampu warna-warni (grid titik) | PNG | 1477 × 695 | transparan | ☑ |
| `kenalan-bubble.png` | Bubble percakapan kosong (dipakai 3×) | PNG | 345 × 107 | transparan | ☑ |
| `kenalan-pohon-kiri.png` / `kenalan-pohon-kanan.png` | Pohon pink | PNG | 422 × 422 / 435 × 438 | transparan | ☑ |
| `kenalan-kilau-kiri.png` / `kenalan-kilau-kanan.png` | Kilau bintang | PNG | 118 × 256 / 209 × 238 | transparan | ☑ |
| `kenalan-bintang-warna.png` | Bintang warna (dipakai 2×, satu dicerminkan) | PNG | 219 × 178 | transparan | ☑ |
| `ajakan-latar.png` | Latar langit + grid biru section 3 | PNG | 1503 × 705 | transparan | ☑ |
| `ajakan-awan-kiri.png` / `ajakan-awan-kanan.png` | Awan di atas section 3 (kiri dan kanan, ada jarak di tengah) | PNG | 620 × 167 | transparan | ☑ |
| `ajakan-kaca-pembesar.png` | Kaca pembesar + bunga (teks lensa ditulis di web) | PNG | 905 × 1114 | transparan | ☑ |
| `ui-tombol.png` | Kotak tombol putih (9-slice, sudut 26 px) untuk YES/NO dan angkatan | PNG | 250 × 133 | transparan | ☑ |
| `form-jendela-paint.png` | Jendela Paint (toolbox, kanvas, sidebar) untuk desktop | PNG | 1379 × 829 | penuh | ◐ (ikon bola tenis di toolbox belum ada) |
| `form-lanskap.png` | Lanskap pixel di kanvas form | PNG | 992 × 418 | penuh | ☑ (lihat §6) |
| `form-ikon-tentang-kamu.png` / `form-ikon-opinimu.png` / `form-ikon-tentang-sosmas.png` | Ikon sidebar langkah form | PNG | ±100 × 110 | transparan | ☑ |
| `form-kilau.png` | Kilau kuning di kanvas | PNG | 97 × 90 | transparan | ☑ |
| `form-fakultas-<kode>.png` | Tombol fakultas berisi teks nama fakultas (15 file: fk, fh, ft, feb, fisip, fpsi, fkm, fib, fik, fasilkom, fmipa, ff, vokasi, fkg, fia). Dicrop ke 126 × 43–44. `fia` dibuat dari kiriman berlatar putih (151 × 51): latar dan sisa anti-alias abu dibuat transparan, lalu dicrop | PNG | **504 px lebar (export 4×)** | transparan | ◐ (file sekarang cuma 126 px dan sudah blur dari export, jadi buram di layar retina. Minta export ulang 4×) |
| `form-berlian.png` | Berlian pink, jempol slider skala | PNG | 65 × 51 | transparan | ☑ |
| `kenalan-wajah-faisal.png` / `kenalan-wajah-najwa.png` / `kenalan-wajah-neyzha.png` | Foto wajah di kaca mobil section 2 (bukan pixel art, tampil halus lewat `next/image`). Serpihan kecil di tepi sudah dibersihkan dan dicrop ke isi | PNG | 183 × 218 / 178 × 236 / 186 × 214 (lebih besar lebih tajam, idealnya 2×) | transparan | ☑ |
| `penutup-komputer.png` | Komputer retro + bintang kuning + tombol CONTACT US (layar kosong; teksnya ditulis di web) | PNG | 1011 × 845 | transparan | ☑ |
| `penutup-bintang.png` | Bintang kuning kanan section 5. Dipotong dari gambar komputer karena tidak dikirim terpisah | PNG | 284 × 279 | transparan | ◐ (warnanya lebih tua dari mockup; minta file terpisah kalau perlu persis) |
| `penutup-pohon.png` | Pohon hijau + semak | PNG | 483 × 521 | transparan | ☑ |
| `penutup-kelinci.png` | Kelinci pink | PNG | 154 × 160 | transparan | ☑ |
| `penutup-bunga.png` | Bunga matahari | PNG | 85 × 212 | transparan | ☑ |
| `penutup-rumput.png` | Strip rumput | PNG | 461 × 70 | transparan | ☑ |
| `penutup-batu.png` | Strip batu (diulang ke samping selebar layar) | PNG | 461 × 83 | penuh | ☑ |
| `ui-contact.png` | Tombol CONTACT US (menimpa tombol di gambar komputer, jadi link) | PNG | 252 × 97 | transparan | ☑ |
| `orang-1.webp` | Foto orang 1 (badan, tanpa latar) | PNG/WebP | 1200 px tinggi | transparan | ☐ |
| `orang-1-bg.webp` | Latar kartu orang 1 | PNG/JPG | 1200 × 1500 | penuh | ☐ |
| `orang-1-avatar.webp` | Avatar bulat untuk chat | PNG/JPG persegi | 256 × 256 | bebas | ☐ |
| `orang-2.webp` | Foto orang 2 | PNG/WebP | 1200 px tinggi | transparan | ☐ |
| `orang-2-bg.webp` | Latar kartu orang 2 | PNG/JPG | 1200 × 1500 | penuh | ☐ |
| `orang-2-avatar.webp` | Avatar orang 2 | PNG/JPG persegi | 256 × 256 | bebas | ☐ |
| `kotak-surat.svg` | Ilustrasi kotak surat | SVG / PNG | 1200 px sisi terpanjang | transparan | ◐ (prototipe) |
| `kotak-surat-bendera.svg` | Bendera kotak surat **terpisah** (untuk animasi) | SVG / PNG | sama skala dengan kotak surat | transparan | ☐ |
| `bg-*.svg` | Bentuk gumpalan latar, kalau tidak dibuat dengan CSS | SVG | – | transparan | ☐ |

Nama file kebab-case, huruf kecil, tanpa spasi. Aset per section diberi awalan nama section-nya (`hero-…`, `kenalan-…`). Konversi ke WebP/AVIF dilakukan developer, **kecuali aset pixel art** (lihat §6).

Mockup utuh per section disimpan di `docs/mockup/` sebagai acuan, misalnya `docs/mockup/section-1-hero.png`. File ini tidak dipasang di web.

| Mockup | Isi |
|---|---|
| `halaman-penuh.png` | Seluruh halaman 1366 px (konten sampai y 2925) |
| `section-2-kenalan-baru.png` | Section 2 versi final (wajah di kaca mobil + nama di bubble) |
| `section-2-kenalan.png`, `section-3-ajakan.png` | Section 2 versi lama (bubble kosong) dan section 3 |
| `section-3-kaca-pembesar-dengan-teks.png` | Acuan posisi teks di lensa |
| `section-3-latar-lengkap.png` | Latar section 3 utuh (awan + kotak-kotak, 1503 × 709). Acuan posisi: skala 1:1, digeser 37 px ke kiri, jadi kotak-kotak terpotong di tepi kanan dan ada jarak di antara dua awan |
| `section-4a-form-tentang-kamu.png`, `section-4a-fakultas-zoom.png`, `section-4b-form-opinimu.png`, `section-4c-form-opinimu-lanjutan.png`, `section-4d-form-tentang-sosmas.png`, `section-4e-form-tentang-sosmas-lanjutan.png` | Form halaman 4a–4e (form selesai di 4e) |
| `section-4-jendela-paint-tanpa-sidebar.png`, `section-4-lanskap-asli.png` | Versi aset yang tidak dipakai (cadangan) |
| `section-5-penutup.png` | Section 5 penutup (komputer retro, terpotong di bawah) |

Elemen kecil yang tidak dikirim sebagai file dibuat developer sebagai SVG/CSS: panah NEXT (`NextArrow.tsx`), kilau kuning section 3 (`Sparkle.tsx`), bingkai jendela Paint versi HP, dan tombol fakultas cadangan (tombol CSS, dipakai otomatis kalau gambarnya belum ada).

### Aset pixel art (section 1–5)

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

## 2a. Audio

| File | Isi | Format | Catatan |
|---|---|---|---|
| `musik-latar.mp3` | Musik latar: "Kumpul Bocah", MALIQ & D'Essentials (OST Jumbo), diambil dari YouTube | MP3, 3,9 MB | ⚠️ **Lagu komersial berhak cipta.** Memutarnya di web publik butuh izin dari pemegang hak (label/penerbit). Tanpa izin, berisiko diturunkan (takedown) atau ditegur. Alternatif aman: musik bebas royalti (mis. chiptune berlisensi CC0/CC BY). Ganti file di path yang sama, tidak perlu ubah kode |

## 4. Font

- Pilih font yang tersedia di [Google Fonts](https://fonts.google.com) (contoh: Figtree, Plus Jakarta Sans, Poppins, DM Sans).
- Banyak font bawaan Canva tidak bisa diunduh dan belum tentu berlisensi untuk web.
- Kalau client punya font berbayar sendiri, kirim file `.woff2`/`.otf` beserta bukti lisensi web.

### Font yang sudah dipakai

| Font | File | Dipakai untuk | Lisensi |
|---|---|---|---|
| NT Brick Sans (Nurrontype, 2022) | `src/app/fonts/nt-brick-sans.ttf` | Judul dan angka: "HALO,", "TEMAN - TEMAN", "SIAPKAH KALIAN", YES/NO, judul pertanyaan form, angkatan, angka skala | ⚠️ **Belum ada bukti lisensi web.** Metadata font menandai embedding terbatas (`fsType` 4). Pemilik repo sedang mencari versi berlisensi; ganti file-nya di path yang sama, tidak perlu ubah kode |
| RetroPix (Brandon Kleeman) | `src/app/fonts/retropix/retropix.otf` | Teks kecil: bubble section 2, teks lensa, chip fakultas, input nama, isi pertanyaan, caption skala, label sidebar, NEXT | CC BY 3.0. **Wajib atribusi** (nama pembuat + link lisensi) di halaman: sudah ada di pojok kanan bawah section 5 (`penutup.kredit`). `license.txt` dan `readme.txt` harus tetap ikut di folder font |
| Press Start 2P (CodeMan38) | Google Fonts, lewat `next/font/google` (file di-host sendiri saat build) | Teks layar komputer section 5 | SIL Open Font License 1.1. Tidak wajib atribusi di halaman |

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
6. **`form-lanskap.png`** dibuat dari `docs/mockup/section-4-lanskap-asli.png`. File asli sudah ditimpa lapisan gelap (rgba(42, 68, 61, 0.53) di x 101–981), jadi lapisan itu dihitung balik supaya lanskapnya terang lagi. Efek redup di halaman 4a (dan layar terima kasih) sekarang dibuat dengan CSS (`bg-form-dim`), sedangkan 4b–4e memakai lanskap terang seperti di mockup.
