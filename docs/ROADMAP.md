# Roadmap

Setiap fase diakhiri dengan commit (oleh pemilik repo) dan, kalau relevan, demo ke client.

## Fase 0 — Perencanaan

- [x] Analisis halaman referensi
- [x] Prototipe desain section kotak pesan + word cloud
- [x] Dokumentasi proyek (`README`, `CLAUDE.md`, `docs/*`)
- [ ] Jawaban client untuk pertanyaan terbuka di `PRD.md` §10
- [ ] Kirim `ASSETS.md` ke client sebagai panduan export

## Fase 1 — Fondasi

- [x] Inisialisasi Next.js 16 + TypeScript + Tailwind 4 + ESLint
- [ ] Token warna & font di `globals.css` sesuai `DESIGN-SYSTEM.md` (section 1–4 sudah)
- [ ] `src/content/site.ts` berisi teks sementara dari `CONTENT.md` (meta + section 1–4 sudah)
- [x] `.gitignore`
- [ ] `.env.example`, header keamanan dasar
- [ ] Deploy kosong ke Vercel (cek pipeline jalan)

## Fase 2 — Tampilan (pakai aset sementara)

- [x] Hero / section 1 (desain & aset final, pixel art). Header tidak ada di desain
- [x] Kenalan / section 2 (mobil, lampu, 3 bubble). Isi bubble menunggu client
- [x] Ajakan / section 3 (SIAPKAH KALIAN, YES/NO, kaca pembesar)
- [x] Form / section 4 jendela Paint: langkah 4a (nama, fakultas, angkatan) dan 4b (2 skala 1–5) dengan validasi Zod di client
- [x] Form halaman 4c (Opinimu lanjutan, pilihan ganda) dan 4d (Tentang Sosmas)
- [ ] Form halaman 4e (menunggu desain)
- [ ] ~~Percakapan~~ dan ~~word cloud~~: tidak ada di desain baru, menunggu keputusan client
- [ ] Footer + tombol WhatsApp
- [ ] Kursor kotak (desktop saja)
- [ ] Cek responsive di 360, 390, 768, 1024, 1440
- [ ] Demo ke client: alur & rasa, sebelum aset final

## Fase 3 — Form & Google Sheets

- [ ] `apps-script/Code.gs`: `setupSheet`, `doPost`, `submit_`, `words_`, `testSubmit`
- [ ] Sheets **dev** di akun developer, jalankan `setupSheet`, deploy Web App
- [ ] `src/lib/schema.ts` (skema client 4a/4b sudah) + `src/lib/sheets.ts`
- [ ] Kolom Sheets untuk field baru: nama, fakultas, angkatan, 3 skala, 3 pilihan ganda (tambah di kanan)
- [ ] `POST /api/submit` (validasi, honeypot, waktu isi, device, rate limit)
- [ ] `GET /api/words` (cache)
- [ ] Semua state form (`FORM.md` §3) dan pesan error (`FORM.md` §4)
- [ ] Word cloud membaca data asli + pop-in optimistic
- [ ] Uji: kirim normal, kata terblokir, spam cepat, offline, secret salah

## Fase 4 — Aset & konten final

- [ ] Ganti semua aset dengan versi final dari client (`ASSETS.md` §2)
- [ ] Ganti token warna & font kalau berbeda
- [ ] Ganti teks dengan copy final
- [ ] OG image, favicon, metadata
- [ ] Analytics + event (`FORM.md` §8)

## Fase 5 — Rilis

- [ ] Sheets **production** di akun client (`GOOGLE-SHEETS.md` §4)
- [ ] Env production di Vercel
- [ ] Domain custom + HTTPS
- [ ] Lighthouse mobile ≥ 90 untuk Performance, Accessibility, SEO
- [ ] Uji di HP Android (Chrome) & iPhone (Safari), dan di dalam browser Instagram/WhatsApp
- [ ] Kirim 1 jawaban uji di production → cek di Sheets client → hapus barisnya
- [ ] Serah terima ke client (`GOOGLE-SHEETS.md` §5)
- [ ] Tag versi `v1.0.0` + entri `CHANGELOG.md`

## Setelah rilis (opsional)

- [ ] Form multi-pertanyaan (`FORM.md` §7)
- [ ] Cloudflare Turnstile kalau spam tinggi
- [ ] Penutupan form otomatis pada tanggal tertentu
- [ ] Efek dither real-time (WebGL) di hero
