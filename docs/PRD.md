# PRD — RangkaiAsaBermakna (Web Market Research)

| | |
|---|---|
| Versi dokumen | 0.1 (draf) |
| Status | Menunggu desain final dari client |
| Referensi | <https://www.dekatberdampak.com/IKMTitipPesan> |

## 1. Latar belakang

Client ingin mengumpulkan pendapat audiens dengan cara yang terasa personal dan ringan, bukan formulir survei yang kaku. Formatnya mengikuti referensi: halaman satu-scroll dengan gaya ilustrasi poster, percakapan ala chat dari pembuat survei, lalu kotak pesan tempat audiens meninggalkan jawaban singkat. Jawaban yang masuk tampil kembali sebagai word cloud sehingga pengunjung merasa suaranya "terlihat".

## 2. Tujuan

1. **Utama:** mengumpulkan jawaban audiens sebanyak mungkin, dengan data yang bersih dan mudah dibaca client di Google Sheets.
2. Membuat pengisian terasa cepat (≤ 2 menit) dan menyenangkan.
3. Memberi client kontrol penuh atas data: lihat, saring, sembunyikan jawaban, tanpa perlu developer.

## 3. Metrik sukses

| Metrik | Target awal | Cara ukur |
|---|---|---|
| Tingkat pengisian (submit ÷ pengunjung) | ≥ 15% | Analytics (event `form_submit_success` ÷ pageview) |
| Error submit | < 1% dari percobaan | Event `form_submit_error` |
| Waktu muat di HP (LCP) | < 2,5 detik di 4G | Lighthouse / Vercel Speed Insights |
| Skor Lighthouse mobile | ≥ 90 (Performance, Accessibility, SEO) | Lighthouse |
| Data masuk Sheets | 100% submit sukses tercatat | Bandingkan event sukses vs jumlah baris |

Target bisa disesuaikan setelah client menyebutkan target respons dan durasi kampanye.

## 4. Audiens

- Pengunjung utama dari **HP** (link dibagikan lewat Instagram, WhatsApp, X/Twitter). Desain dan pengujian mobile-first.
- Tidak perlu login. Tidak ada data pribadi yang wajib diisi.

## 5. Ruang lingkup

### Masuk v1

- Halaman satu-scroll dengan 6 section + tombol WhatsApp (lihat `CONTENT.md`).
- Form satu kata seperti referensi, lengkap dengan validasi, state loading/sukses/error, dan anti-spam dasar.
- Pengiriman jawaban ke Google Sheets lewat Apps Script.
- Google Sheets yang sudah diformat rapi: tab **Jawaban**, **Ringkasan**, **Panduan** (lihat `GOOGLE-SHEETS.md`).
- Word cloud yang membaca jawaban berstatus *Tampilkan* dari Sheets.
- Moderasi sederhana: client mencentang/mengosongkan kolom *Tampilkan* di Sheets.
- Responsive: 360 px sampai 1920 px.
- Meta tag, Open Graph image, favicon.
- Analytics dasar (Vercel Analytics atau GA4, menunggu keputusan client).

### Tidak masuk v1

- Login, akun, atau dashboard admin terpisah (Sheets sudah berfungsi sebagai dashboard).
- Multi-bahasa.
- CMS. Teks diubah lewat `src/content/site.ts`.
- Efek dither real-time (WebGL). Efek dither diterapkan di aset gambar atau CSS.

### Bisa ditambah nanti (sudah disiapkan strukturnya)

- Form multi-pertanyaan untuk market research yang lebih dalam (pilihan ganda, skala 1–5, teks panjang). Lihat `FORM.md` §7.
- Pelacakan sumber kampanye lewat UTM (sudah dicatat di Sheets sejak v1).

## 6. Alur pengguna

```mermaid
flowchart TD
  A[Buka link dari medsos] --> B[Hero: sapaan + ajakan scroll]
  B --> C[Kenalan: 2 profil]
  C --> D[Percakapan: alasan survei]
  D --> E[Kotak pesan: lihat word cloud]
  E --> F{Ketik satu kata, kirim}
  F -- valid --> G[Loading → kata muncul di word cloud + pesan terima kasih]
  F -- tidak valid --> H[Pesan error di bawah input]
  H --> F
  G --> I[Opsional: chat WhatsApp]
```

## 7. Kebutuhan fungsional

| ID | Kebutuhan |
|---|---|
| F-01 | Pengunjung bisa mengirim satu kata (huruf/angka, 1–24 karakter) tanpa login |
| F-02 | Jawaban tersimpan di Sheets dalam ≤ 3 detik setelah klik kirim |
| F-03 | Setelah sukses, kata langsung tampil di word cloud pengirim (optimistic) tanpa menunggu refresh |
| F-04 | Word cloud memuat kata-kata berstatus *Tampilkan* dari Sheets, perubahan terlihat dalam ±1–2 menit (cache Next.js 60 dtk + cache Apps Script 30 dtk) |
| F-05 | Client bisa menyembunyikan kata dari web dengan mengosongkan checkbox di Sheets |
| F-06 | Kata yang mengandung kata kasar (daftar blokir) otomatis berstatus tidak tampil, tapi tetap tercatat |
| F-07 | Satu perangkat tidak bisa mengirim lebih dari 1 jawaban tiap 5 detik, dan maks. 10 jawaban per jam |
| F-08 | Tombol WhatsApp membuka chat ke nomor client dengan pesan pembuka terisi |
| F-09 | Link "scroll" di hero melompat mulus ke section kenalan |
| F-10 | Semua teks bisa diganti dari satu file konten |

## 8. Kebutuhan non-fungsional

| ID | Kebutuhan |
|---|---|
| NF-01 | Responsive dan teruji di 360, 390, 768, 1024, 1440 px |
| NF-02 | Bisa dipakai dengan keyboard, kontras teks memenuhi WCAG AA |
| NF-03 | URL Apps Script dan secret tidak pernah terlihat di browser |
| NF-04 | Tidak menyimpan data pribadi (IP tidak disimpan; perangkat hanya dicatat jenisnya) |
| NF-05 | Animasi mati saat `prefers-reduced-motion` aktif |
| NF-06 | Halaman tetap bisa dibaca kalau JavaScript gagal dimuat (form saja yang tidak jalan) |

## 9. Asumsi

- Desain dibuat client di Canva dan diserahkan sebagai mockup PNG/PDF + aset terpisah (lihat `ASSETS.md`).
- Google Sheets dibuat di akun Google **milik client**, supaya data tetap milik client setelah proyek selesai.
- Volume di bawah ~20.000 jawaban dan ~30 submit per menit saat ramai, masih aman untuk Apps Script.

## 10. Pertanyaan terbuka untuk client

- [ ] Pertanyaan form tetap satu kata seperti referensi, atau ditambah pertanyaan lain (nama opsional, asal, skala, dll.)?
- [ ] Siapa audiens dan apa pertanyaan riset utamanya? (Menentukan copy dan label di input.)
- [ ] Word cloud ditampilkan publik? Kalau ya, jawaban langsung tampil atau harus disetujui dulu?
- [ ] Nomor WhatsApp dan pesan pembukanya.
- [ ] Domain yang dipakai.
- [ ] Analytics: Vercel Analytics atau Google Analytics 4?
- [ ] Batas waktu kampanye: apakah form harus ditutup otomatis pada tanggal tertentu?
- [ ] Akun Google mana yang memiliki Sheets, dan siapa saja yang perlu akses?
