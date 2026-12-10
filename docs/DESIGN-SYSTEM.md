# Design system

> **Sementara.** Nilai di bawah diambil dari referensi dan prototipe awal. Setelah desain Canva dari client masuk, ganti token warna dan font di sini dulu, lalu di `globals.css`. Komponen tidak boleh memakai warna mentah, selalu lewat token.

## 1. Warna

| Token | Hex | Dipakai untuk |
|---|---|---|
| `--c-red` | `#F41E1E` | Pill merah, aksen utama |
| `--c-red-text` | `#E30613` | Teks merah di atas putih (kontras ≥ 4,5:1) |
| `--c-red-deep` | `#A3000C` | Bayangan ilustrasi, hover |
| `--c-yellow` | `#FFD60A` | Latar dither, bubble input |
| `--c-yellow-deep` | `#E0A800` | Sisi gelap elemen kuning |
| `--c-ink` | `#111111` | Teks utama, pill hitam, tombol |
| `--c-paper` | `#FFFFFF` | Latar dasar |
| `--c-muted` | `#555555` | Hint, teks sekunder |

Aturan kontras:

- Teks hitam di atas merah `#F41E1E`: lolos tipis (4,54:1). Kalau merahnya diganti, jangan lebih terang dari ini.
- Teks putih di atas merah: **jangan** untuk teks kecil.
- Teks merah di atas putih: pakai `--c-red-text`, bukan `--c-red`.

### Warna hero (section 1, final)

Ditulis di `src/app/globals.css` (`@theme`), dipakai lewat kelas Tailwind (`bg-hero-sky`, dll.).

| Token | Hex | Dipakai untuk |
|---|---|---|
| `--color-hero-sky` | `#00E6FF` | Warna langit, tampil sebelum gambar langit selesai dimuat |
| `--color-hero-title-shadow` | `#004681` | Bayangan teks "HALO," |
| `--color-hero-label-shadow` | `#06327D` | Bayangan teks "TEMAN - TEMAN" |

Warna lain di hero (merah label, kuning tanda seru, hijau semak) sudah ada di gambar pixel art, bukan token.

## 2. Tipografi

**Judul hero:** NT Brick Sans (`next/font/local`, `src/app/fonts/nt-brick-sans.ttf`), kelas `font-brick`. Status lisensi: `ASSETS.md` §4.

| Teks | Ukuran | Efek |
|---|---|---|
| "HALO," | tinggi huruf kapital ≈ 11,3% lebar hero (desktop) | putih, bayangan keras `0.06em 0.06em` biru tua |
| "TEMAN - TEMAN" | ≈ 3,2% lebar hero (desktop) | putih, bayangan keras `0.08em 0.08em` biru tua, di tengah label merah |

Ukuran judul memakai unit `cqw`, jadi ikut lebar grup judul, bukan breakpoint.

Font teks lain sementara: **Figtree** (Google Fonts) lewat `next/font/google`, belum dipasang. Ganti dengan font dari desain client, dengan syarat tersedia untuk web (lihat `ASSETS.md` §4).

| Token | HP | Desktop | Berat | Dipakai untuk |
|---|---|---|---|---|
| `display` | – | – | – | Diganti NT Brick Sans di hero (lihat atas) |
| `h2` | 28 px | 44 px | 800 | Judul section |
| `body-lg` | 18 px | 22 px | 500 | Input bubble, pesan chat |
| `body` | 16 px | 17 px | 400 | Paragraf |
| `small` | 13 px | 14 px | 500 | Hint, kredit |

Line-height: judul 1.05, isi 1.5. Gunakan `clamp()` agar ukuran mengalir mulus di antara breakpoint.

## 3. Breakpoint & layout

| Nama | Lebar | Catatan |
|---|---|---|
| base | 0–767 | Satu kolom. Prioritas utama |
| `md` | ≥ 768 | Tablet |
| `lg` | ≥ 1024 | Dua kolom di section kotak pesan |
| `xl` | ≥ 1440 | Kontainer maks. 1440 px, konten maks. 1240 px |

Lebar uji wajib: **360, 390, 768, 1024, 1440**.

Padding samping: `clamp(16px, 4vw, 56px)`.

## 4. Perilaku responsive per section

| Section | HP | Desktop |
|---|---|---|
| Header | Tidak ada di desain (lihat `CONTENT.md` §1) | – |
| Hero | Tinggi 1 layar (`100svh`, min. 560 px, maks. 860 px). Grup judul 88% lebar, di tengah (±38% dari atas). Awan kiri atas & kanan tengah, semak di atas tanah, tanah tinggi 22% lebar layar | **Mulai `md` (768):** kanvas rasio mockup 1456 × 798, semua elemen diposisikan dalam persen sesuai `docs/mockup/section-1-hero.png` |
| Kenalan | Kartu bertumpuk, foto 4:5 | Dua kartu berdampingan |
| Percakapan | Bubble lebar 85%, avatar 36 px | Bubble maks. 560 px, avatar 48 px |
| Kotak pesan | Ilustrasi kotak surat (tinggi maks. 280 px) → input → word cloud | Word cloud kiri, kotak surat + input kanan |
| Footer | Ilustrasi dipotong tengah (`object-position: center`) | Ilustrasi penuh selebar layar |
| Tombol WA | 56 px, kanan bawah 16 px | 76 px, kanan bawah 40 px |
| Kursor kotak | **Tidak tampil** (perangkat sentuh) | Tampil, hanya jika `(hover: hover) and (pointer: fine)` |

Di HP, saat input fokus dan keyboard terbuka, tombol WA disembunyikan supaya tidak menutupi tombol kirim.

## 5. Komponen

### `WordPill`

| Varian | Tampilan |
|---|---|
| `red` | Latar `--c-red`, teks hitam, radius penuh |
| `black` | Latar `--c-ink`, teks putih, radius penuh |
| `outline` | Latar putih, border 3 px hitam, teks hitam |
| `text-red` | Tanpa latar, teks `--c-red-text` |
| `text-black` | Tanpa latar, teks hitam |

- Ukuran: `s1`–`s4`, mengikuti frekuensi kata (s4 = paling sering).
- Rotasi: -6°, -3°, 0°, 3°, 5°.
- Varian & rotasi dipilih dari hash kata. Ukuran dari frekuensi.
- Kata baru dari pengirim: animasi `pop` (skala 0.2 → 1, naik dari bawah, 0,8 dtk, sedikit memantul).

### `SpeechBubbleInput`

Bubble kuning dengan ekor segitiga ke arah kotak surat, input besar tanpa border, tombol bulat hitam berisi ikon panah. Fokus: outline 3 px hitam di sekeliling bubble.

### `ChatBubble`

Avatar bulat + bubble. Pengirim 1 rata kiri, pengirim 2 rata kanan. Muncul dari bawah dengan jeda 120 ms antarpesan saat masuk layar.

### `DitherBg`

Gumpalan kuning bertekstur titik (pola `radial-gradient` 4 px merah-oranye di atas kuning). Bentuk gumpalan: elips besar yang diputar, atau SVG path dari desain client.

### `SquareCursor`

Kotak 48 px dengan border titik-titik hitam dan titik tengah, mengikuti kursor. Hanya desktop. Kursor asli disembunyikan di area halaman, tetapi tetap tampil normal di atas input teks.

## 6. Animasi

| Elemen | Animasi | Durasi |
|---|---|---|
| "HALO," di hero (`animate-huruf`) | **Burst** (istilah Canva): huruf pop satu per satu, dari kecil → sedikit kebesaran → ukuran normal. Mulai 0,3 dtk, jeda 90 ms antarhuruf. Sekali saat halaman dibuka | 0,5 dtk per huruf |
| Awan kiri di hero (`animate-awan-kiri`) | Fade in, lalu **drift** pelan ke kanan sejauh 8% lebar awan, lalu kembali | fade 1,2 dtk, drift 30 dtk bolak-balik |
| Awan kanan di hero (`animate-awan-kanan`) | Fade in, lalu **drift** pelan ke kiri sejauh 8% lebar awan, lalu kembali | fade 1,2 dtk, drift 30 dtk bolak-balik |
| Vines di hero (`animate-vines`) | Bergoyang ±3° dari titik atas | 3 dtk, bolak-balik |
| Tanda seru di hero (`animate-seru`) | Diam, lalu "boing" goyang + membesar sedikit. Patah-patah (`steps`) biar terasa 8-bit | 2,6 dtk loop |
| Pesan chat | Fade + naik 16 px saat terlihat | 0,4 dtk |
| Bendera kotak surat | Turun lalu naik saat terkirim | 0,7 dtk, easing memantul |
| Kata baru | `pop` | 0,8 dtk |
| Error input | Getar horizontal 3× | 0,3 dtk |

Semua animasi dimatikan pada `prefers-reduced-motion: reduce`. Konten tetap tampil di posisi akhirnya.

## 7. Aksesibilitas

- Semua kontrol bisa dijangkau keyboard, dengan fokus yang terlihat jelas.
- Target sentuh minimal 44 × 44 px.
- Input punya `<label>` (boleh disembunyikan secara visual).
- Word cloud dibungkus `<ul>` dengan `aria-label="Kata-kata dari pengunjung"`.
- Ilustrasi dekoratif `alt=""`. Foto orang punya alt berisi nama.
