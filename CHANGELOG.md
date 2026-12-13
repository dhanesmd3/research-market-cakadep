# Changelog

Semua perubahan penting dicatat di sini.
Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/), versi mengikuti [Semantic Versioning](https://semver.org/lang/id/).

## [Unreleased]

### Ditambahkan

- Dokumentasi proyek: `README.md`, `CLAUDE.md`, dan `docs/` (PRD, konten, form, Google Sheets, arsitektur, design system, aset, roadmap).
- Proyek Next.js 16 (App Router, TypeScript, Tailwind CSS 4, ESLint).
- Section 1 (hero) pixel art "HALO, TEMAN - TEMAN" dengan font NT Brick Sans, responsive HP–desktop, animasi ringan yang mati saat `prefers-reduced-motion`: huruf "HALO," muncul ala burst, awan fade in lalu drift pelan berlawanan arah.
- Aset section 1 di `public/assets/hero-*.png` dan mockup acuan di `docs/mockup/`.
- Section 2 "Mari saling mengenal": mobil, lampu, pohon, dan tiga bubble (isi menunggu client).
- Section 3 "Siapkah kalian membantu kami?": tombol YES (scroll ke form) dan NO, kaca pembesar berisi teks ajakan.
- Section 4 form survei bergaya jendela Paint: langkah 4a (nama/inisial, fakultas, angkatan) dan 4b (dua skala 1–5 dengan slider berlian), validasi Zod per langkah dan pesan error. Belum mengirim ke Google Sheets.
- Tombol fakultas di form memakai gambar dari desain (`form-fakultas-*.png`, 14 fakultas).
- Form halaman 4c (jenis kegiatan & isu sosial, pilihan ganda) dan 4d (seberapa tahu Sosmas + program kerja yang diketahui).
- Pengiriman jawaban ke Google Sheets: `POST /api/submit` (validasi Zod ulang, honeypot, batas waktu isi, deteksi perangkat), `apps-script/Code.gs` (tab Jawaban, Ringkasan dengan grafik, Panduan; rate limit per perangkat), layar terima kasih, dan pesan gagal kirim.
- `.env.example` untuk `SHEETS_WEBAPP_URL` dan `SHEETS_SECRET`.
- Font RetroPix (CC BY 3.0) untuk teks kecil.
- Dependency `zod` untuk validasi form.
- Section 5 penutup: komputer retro berisi "Terima Kasih", tombol CONTACT US, pohon, kelinci, bunga, tanah batu, dan atribusi font RetroPix.
- Section 2 menampilkan wajah Faisal, Najwa, dan Neyzha di kaca mobil; bubble berisi nama dan fakultas.
- Animasi muncul saat di-scroll, sekali jalan dan tetap tampil saat scroll ke atas (tanpa library): mobil section 2 datang mendekat dan wajah naik, huruf "SIAPKAH KALIAN" pop satu per satu, kaca pembesar geser dari kiri sambil fade in, teks layar komputer section 5 diketik huruf per huruf. Mati saat reduced motion.
- Musik latar dengan tombol pixel "PUTAR MUSIK" di kanan atas (selalu terlihat). Saat musik berbunyi, tombol mengecil jadi ikon speaker untuk mematikan.
- Tombol BACK di form (halaman 4b–4d) untuk kembali ke halaman sebelumnya tanpa kehilangan jawaban.
- Tombol CONTACT US terhubung ke LINE (ID `ghfriilagi`).
- Tombol NO di section 3 kabur ke tempat acak setiap diklik, disentuh, atau ditekan lewat keyboard.
- Font Press Start 2P (Google Fonts) untuk teks layar komputer section 5, dimiringkan mengikuti komputer.
- Sidebar form menyala di langkah aktif (4a TENTANG KAMU, 4b/4c OPINIMU, 4d/4e TENTANG SOSMAS), langkah lain redup.
- Form halaman 4e (langkah Tentang Sosmas): skala relevansi program kerja Sosmas dan pilihan ganda media informasi yang disukai (wajib minimal satu). NEXT di 4e sekarang yang mengirim jawaban.
- Kolom Sheets `Relevan Proker Sosmas (1-5)` dan `Media Informasi Disukai` di paling kanan tab Jawaban, plus rata-rata, sebaran skala, tabel, dan grafik media di tab Ringkasan. Data lama tetap aman; baris lama kosong di dua kolom ini.

### Diubah

- Opsi fakultas FIA ditambahkan di form 4a, dengan gambar tombol dari desain (`form-fakultas-fia.png`).
- Awan hero bergerak lebih cepat (drift 30 dtk → 14 dtk).
- Pohon pink section 2 menempel ke garis batas section 3.
- Nama web jadi "RangkaiAsaBermakna" (judul tab dan deskripsi meta).
- Section 2 di HP: bubble lebih kecil dan menunjuk kepala masing-masing; mobil & pohon naik ke area lampu (kanvas 360 × 414).
- Celah antara section 3 dan form di HP dihapus.

### Diperbaiki

- Teks layar komputer section 5 terpotong satu huruf di HP (mis. "meluangka"): animasi ketik kini menampilkan teks penuh sebelum animasi selesai.

### Dihapus

- Pesan "Yaah... kalau berubah pikiran, form-nya ada di bawah ya!" setelah klik NO (`ajakan.noMessage`).
