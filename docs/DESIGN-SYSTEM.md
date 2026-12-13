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

### Warna section 2–5 (final)

| Token | Hex | Dipakai untuk |
|---|---|---|
| `--color-kenalan-night` | `#00408C` | Latar malam section 2 |
| `--color-kenalan-text` | `#0137B0` | Nama & fakultas di bubble section 2 |
| `--color-ajakan-sky` | `#C2EDFF` | Latar section 3 dan 5 (dan latar form di HP/tablet) |
| `--color-ajakan-title-stroke` | `#1270BC` | Outline "SIAPKAH KALIAN" |
| `--color-ajakan-blue` | `#0137B0` | "MEMBANTU KAMI?" |
| `--color-ajakan-yes` / `--color-ajakan-no` | `#258119` / `#B00B01` | Teks tombol YES / NO |
| `--color-form-canvas` | `#7BA79B` | Kanvas Paint, tampil sebelum lanskap dimuat |
| `--color-form-dim` | `rgb(42 68 61 / .53)` | Lapisan redup di atas lanskap (halaman 4a dan layar terima kasih) |
| `--color-form-shadow` | `#06327D` | Bayangan judul pertanyaan putih |
| `--color-form-text-shadow` | `#1B4782` | Outline teks pertanyaan putih |
| `--color-form-blue` | `#0137B0` | Pertanyaan 2 di 4b |
| `--color-form-track-2` | `#B01F5F` | Garis slider pertanyaan 2 |
| `--color-form-selected` / `--color-form-error` | `#FFE14D` | Outline pilihan aktif, teks error (kuning, kontras tinggi di kanvas hijau gelap), cahaya langkah aktif di sidebar |
| `--color-win-face` / `--color-win-panel` / `--color-win-dark` | `#AFAFAF` / `#D2D2D2` / `#686868` | Bingkai jendela Paint versi CSS (HP/tablet) |

## 2. Tipografi

**Judul hero:** NT Brick Sans (`next/font/local`, `src/app/fonts/nt-brick-sans.ttf`), kelas `font-brick`. Status lisensi: `ASSETS.md` §4.

| Teks | Ukuran | Efek |
|---|---|---|
| "HALO," | tinggi huruf kapital ≈ 11,3% lebar hero (desktop) | putih, bayangan keras `0.06em 0.06em` biru tua |
| "TEMAN - TEMAN" | ≈ 3,2% lebar hero (desktop) | putih, bayangan keras `0.08em 0.08em` biru tua, di tengah label merah |

Ukuran judul memakai unit `cqw`, jadi ikut lebar grup judul, bukan breakpoint.

**Teks kecil pixel:** RetroPix (`next/font/local`, `src/app/fonts/retropix/retropix.otf`), kelas `font-retro`. Dipakai untuk bubble section 2, teks lensa section 3, chip fakultas, input nama, isi pertanyaan, caption skala, label sidebar, dan NEXT. Lisensi CC BY 3.0, wajib atribusi (`ASSETS.md` §4).

NT Brick Sans juga dipakai untuk judul section 3, tombol YES/NO, judul pertanyaan form, angkatan, dan angka skala.

**Layar komputer section 5:** Press Start 2P (Google Fonts lewat `next/font/google`, di-host sendiri), kelas `font-press`. Font mono, jadi efek ketik pas 1 langkah = 1 huruf. Teks dimiringkan −2° mengikuti layar komputer di mockup.

**Unit di form (`--r`):** satu `--r` = satu piksel kanvas mockup (lebar kanvas 842). Di desktop `--r = 100cqw / 842`, jadi seluruh isi kanvas ikut skala jendela. Di HP `--r` tetap (0,78 px; `sm` 0,95 px; `md` 1,05 px). Helper: `r(n)` di `src/components/form/units.ts`.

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
| Kenalan (section 2) | Kanvas 360 × 414. Badge di atas; lampu memenuhi bagian bawah dan mobil (3 wajah di kaca) + pohon berdiri di dalamnya. Bubble kecil (36% lebar) menunjuk kepala masing-masing: Najwa di baris atas tengah, Faisal (bubble dicerminkan) & Neyzha di baris bawah | **Mulai `md`:** kanvas rasio 1366 × 702, posisi persen sesuai `section-2-kenalan-baru.png`. Tiap bubble ditarik dengan rasio sendiri seperti di mockup. Urutan tumpukan: mobil < bubble < wajah |
| Ajakan (section 3) | Kanvas 9:19. Judul → YES/NO → kaca pembesar besar di bawah | **Mulai `md`:** kanvas 1366 × 704. Kaca pembesar di kiri, menjorok ke section 2 dan ke jendela Paint. Latar skala 1:1 dari `section-3-latar-lengkap.png`: dua awan berjarak di tengah, kotak-kotak biru mentok ke tepi kanan |
| Form (section 4) | Jarak atas 4vw saja (cukup untuk gagang kaca pembesar), jadi tidak ada celah dari section 3. Jendela Paint dibuat dengan CSS (bevel Win95): menu bar → strip 3 langkah → kanvas. Chip fakultas 3 kolom (`sm` 4 kolom) | **Mulai `lg`:** gambar `form-jendela-paint.png` rasio 1366 × 773, sidebar dan kanvas ditumpuk tepat di atas gambar |
| Penutup (section 5) | Kanvas 360 × 300. Komputer selebar layar (teks layar tetap terbaca), pohon & kelinci di kanan, rumput + batu di bawah. Bunga, kilau kiri, dan bintang kanan disembunyikan | **Mulai `md`:** kanvas 1366 × 655, posisi persen sesuai mockup. Bintang komputer menjorok ke jendela form; keyboard terpotong di bawah oleh `overflow-clip` di `<main>`. Strip batu diulang selebar layar |
| Tombol WA | 56 px, kanan bawah 16 px | 76 px, kanan bawah 40 px |
| Kursor kotak | **Tidak tampil** (perangkat sentuh) | Tampil, hanya jika `(hover: hover) and (pointer: fine)` |

Di HP, saat input fokus dan keyboard terbuka, tombol WA disembunyikan supaya tidak menutupi tombol kirim.

## 5. Komponen

### Section 2–5 (sudah dibuat)

| Komponen | File | Catatan |
|---|---|---|
| `MusicToggle` | `src/components/ui/MusicToggle.tsx` | Musik latar (`<audio loop>`, volume 0,4) + tombol di kanan atas, `fixed` dan selalu terlihat (`z-50`, tinggi 44 px; `md` 52 px; ikut safe area iPhone), kotak `pixel-box` seperti YES/NO. **Musik belum berbunyi:** tombol "PUTAR MUSIK" (NT Brick Sans biru + ikon not ♫ pixel yang goyang patah-patah tiap 3 dtk, `animate-musik-ajak`). **Musik berbunyi:** mengecil jadi ikon speaker pixel untuk mematikan. Browser memblokir suara sebelum pengunjung menekan sesuatu, dan scroll tidak dihitung, jadi musik dimulai lewat tombol ini (kalau browser mengizinkan autoplay, langsung berbunyi saat dibuka). Pilihan mute diingat di `localStorage` (`rangkai:musik-mati`). Musik dijeda saat tab disembunyikan |


| Komponen | File | Catatan |
|---|---|---|
| `PixelImage` / `Deco` | `src/components/ui/PixelImage.tsx` | `next/image` + `unoptimized` + `pixelated`. `alt` kosong otomatis `aria-hidden` |
| `Sparkle` | `src/components/ui/Sparkle.tsx` | Kilau kuning 4 sudut, SVG grid 9 × 11 |
| `AjakanActions` | `src/components/sections/AjakanActions.tsx` | Tombol YES/NO memakai `pixel-box` (9-slice `ui-tombol.png`) |
| `ChoiceChips` | `src/components/form/ChoiceChips.tsx` | Radio group. Varian `chip` (gambar tombol fakultas dari `form.tentangKamu.fakultas.images`, rasio 126 × 43,5; kalau gambarnya belum ada, pakai pil CSS `pixel-pill` dengan rasio sama) dan `box` (kotak putih, angkatan). Terpilih: outline kuning + naik 2 px; yang lain jadi 60% |
| `ScaleSlider` | `src/components/form/ScaleSlider.tsx` | `input[type=range]` 1–5, jempolnya `form-berlian.png`. Angka bisa diklik. Belum dianggap terisi sampai disentuh |
| `CheckboxGroup` | `src/components/form/CheckboxGroup.tsx` | Pilihan ganda: kotak putih bergaris hitam + bayangan dalam ala Win95, centang pixel SVG, kuning saat dicentang. Layout `flow` (baris rata tengah, 4c no. 03 dan 4e no. 04) atau grid N kolom (4c no. 04, 4d no. 02). Di HP grid jadi 2 kolom |
| `NextArrow` | `src/components/form/NextArrow.tsx` | Panah pixel kuning SVG. Di 4b–4e ukurannya 70% supaya tidak menabrak isi kanvas. Dicerminkan (`-scale-x-100`) untuk tombol BACK di kiri bawah kanvas (4b–4e, tidak di 4a dan layar terima kasih); pesan gagal kirim di desktop pindah ke antara BACK dan NEXT |
| `FieldError` | `src/components/form/ChoiceChips.tsx` | Tinggi dicadangkan supaya layout tidak loncat saat error muncul |
| Sidebar langkah | `src/components/sections/FormSurvei.tsx` (`STEP_LIT` / `STEP_DIM`) | Langkah aktif "nyala": ikon sedikit lebih terang + `drop-shadow` kuning, label putih bercahaya kuning. Langkah lain redup (ikon 45% + grayscale 60%, label 55%). 4a → TENTANG KAMU, 4b/4c → OPINIMU, 4d/4e → TENTANG SOSMAS. Setelah terkirim, semua kembali normal. Transisi 300 ms, mati saat reduced motion |
| `Penutup` | `src/components/sections/Penutup.tsx` | Teks layar & tombol CONTACT US diposisikan relatif terhadap gambar komputer (`@container`, unit `cqw`). Tombol jadi link hanya kalau `penutup.contact.href` diisi |

Utilitas CSS di `globals.css`: `text-outline` (outline 8 arah lewat `--ow`/`--oc`), `pixel-pill` (sudut berundak lewat `--u`), `pixel-box` (`--bw`), `win-raised` / `win-sunken` (bevel Win95), `.scale-range`.

> Komponen di bawah ini dari rancangan v1 (sebelum desain client) dan belum dipakai.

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
| Awan kiri di hero (`animate-awan-kiri`) | Fade in, lalu **drift** pelan ke kanan sejauh 8% lebar awan, lalu kembali | fade 1,2 dtk, drift 14 dtk bolak-balik |
| Awan kanan di hero (`animate-awan-kanan`) | Fade in, lalu **drift** pelan ke kiri sejauh 8% lebar awan, lalu kembali | fade 1,2 dtk, drift 14 dtk bolak-balik |
| Vines di hero (`animate-vines`) | Bergoyang ±3° dari titik atas | 3 dtk, bolak-balik |
| Ikon not di tombol PUTAR MUSIK (`animate-musik-ajak`) | Diam, lalu goyang + lompat kecil patah-patah (`steps`) | 3 dtk loop |
| Tanda seru di hero (`animate-seru`) | Diam, lalu "boing" goyang + membesar sedikit. Patah-patah (`steps`) biar terasa 8-bit | 2,6 dtk loop |
| Tombol YES | Scroll halus ke form lalu fokus ke kolom nama (`scroll-behavior: smooth`, jadi `auto` saat reduced motion) | ±0,4 dtk |
| Panah NEXT | Geser 4 px ke kanan saat hover | transisi default |
| Pesan chat | Fade + naik 16 px saat terlihat | 0,4 dtk |
| Bendera kotak surat | Turun lalu naik saat terkirim | 0,7 dtk, easing memantul |
| Kata baru | `pop` | 0,8 dtk |
| Error input | Getar horizontal 3× | 0,3 dtk |

### Animasi muncul saat di-scroll (section 2, 3, 5)

Jalan **sekali** saat elemennya masuk layar ketika scroll ke bawah, lalu tetap tampil; scroll ke atas tidak membuatnya mundur atau hilang (seperti dekatberdampak). `ScrollReveal` (`src/components/ui/ScrollReveal.tsx`, IntersectionObserver) memberi atribut `data-revealed` ke elemen `[data-reveal]` saat ±15% bagiannya sudah naik melewati 12% bawah layar, lalu berhenti mengamatinya. Animasinya CSS biasa berbasis waktu (`.reveal-*` di `globals.css`) yang ditahan di frame pertama (`animation-play-state: paused`) sampai elemen itu ter-reveal. Jeda/durasi per elemen lewat `--delay` / `--dur` (helper `cssVars()` di `src/lib/css-vars.ts`).

| Elemen | Pemicu `data-reveal` | Kelas | Animasi | Durasi |
|---|---|---|---|---|
| Mobil section 2 | kotak mobil | `reveal-approach` | Datang dari jauh: kecil (35%) & agak naik → ukuran normal, sambil fade in | 1,1 dtk |
| Wajah di kaca mobil | lapisan wajah (kotak kembar mobil, ikut animasi mobil) | `reveal-rise` | Naik 45% sambil fade in, kiri → tengah → kanan | 0,6 dtk, mulai 0,75 dtk, jeda 0,18 dtk |
| "SIAPKAH KALIAN" | `<h2>` | `reveal-burst` | Burst seperti "HALO,": huruf pop satu per satu | 0,5 dtk per huruf, jeda 80 ms |
| "MEMBANTU KAMI?" | `<h2>` | `reveal-fade` | Naik sedikit sambil fade in, setelah huruf terakhir | 0,6 dtk |
| Kaca pembesar | kaca pembesar | `reveal-pan` | Geser dari kiri (−35%) ke posisinya sambil fade in | 1,1 dtk |
| Teks layar komputer section 5 | kotak teks layar | `reveal-type` | Diketik huruf per huruf (`steps(huruf + 1, jump-none)`, font mono, jadi teks penuh tampil sebelum animasi selesai), baris berurutan | 45 ms per huruf, jeda 0,15 dtk antar baris |

Tanpa JavaScript (`@media (scripting: enabled)`) dan saat reduced motion, elemen langsung tampil diam.

### Tombol NO (section 3)

Tidak bisa dipencet: setiap diklik (mouse), disentuh (HP), atau ditekan lewat keyboard, tombol "kabur" ke posisi acak di bagian section 3 yang sedang terlihat. Posisinya selalu jauh dari pointer dan tidak menimpa tombol YES, judul, atau elemen bertanda `data-dodge-avoid` (teks lensa). Pindahnya pakai transisi 0,3 dtk (instan saat reduced motion). Ukuran layar berubah → kembali ke tempat asal. Kode: `AjakanActions.tsx`.

Semua animasi dimatikan pada `prefers-reduced-motion: reduce`. Konten tetap tampil di posisi akhirnya.

## 7. Aksesibilitas

- Semua kontrol bisa dijangkau keyboard, dengan fokus yang terlihat jelas.
- Target sentuh minimal 44 × 44 px.
- Input punya `<label>` (boleh disembunyikan secara visual).
- Word cloud dibungkus `<ul>` dengan `aria-label="Kata-kata dari pengunjung"`.
- Ilustrasi dekoratif `alt=""`. Foto orang punya alt berisi nama.
