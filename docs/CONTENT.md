# Konten halaman

Struktur dan teks **sementara** per section. Urutan dan alurnya mengikuti referensi. Teksnya ditulis ulang sebagai placeholder dan akan diganti dengan copy dari client.

- Semua teks di file ini dipindahkan ke `src/content/site.ts`. Komponen hanya membaca dari file itu.
- Teks dalam `[KURUNG SIKU]` wajib diisi client.
- Kalau client mengubah teks, perbarui file ini **dan** `site.ts` dalam commit yang sama (`content: ...`).

---

## 0. Meta (SEO & share)

| Kunci | Isi sementara |
|---|---|
| `meta.title` | RangkaiAsaBermakna (nama web, judul tab) |
| `meta.description` | Survei singkat Sosmas BEM UI 2027: bantu kami menyusun arah gerak yang lebih adaptif, inklusif, dan bermanfaat. *(copy sementara)* |
| `meta.ogImage` | `/og.png` (1200 × 630, dari client) |
| `meta.lang` | `id` |

## 0b. Musik latar

| Kunci | Isi | Catatan |
|---|---|---|
| `musik.src` | `/assets/musik-latar.mp3` | "Kumpul Bocah" (MALIQ & D'Essentials, OST Jumbo). ⚠️ Lagu komersial, lihat `ASSETS.md` §2a soal izin |
| `musik.volume` | 0.4 | 0–1 |
| `musik.labelPutar` | PUTAR MUSIK | Teks tombol di kanan atas saat musik belum/tidak berbunyi |
| `musik.labelMatikan` / `musik.labelNyalakan` | Matikan musik / Nyalakan musik | Label tombol ikon (pembaca layar) & tooltip |

## 1. Header

Desain section 1 dari client **tidak memakai header/logo**. Hero langsung jadi bagian paling atas halaman. Kalau nanti client mengirim logo, tambahkan lagi di sini.

## 2. Hero (section 1): `#top`

Desain final, acuan: `docs/mockup/section-1-hero.png`. Gaya pixel art: langit, awan, vines, semak, tanah.

| Kunci | Isi | Catatan |
|---|---|---|
| `hero.greeting` | HALO, | Baris besar, font NT Brick Sans, putih dengan bayangan biru tua |
| `hero.audience` | TEMAN - TEMAN | Di dalam label merah (`hero-label.png`), font NT Brick Sans |
| Tanda seru | `hero-tanda-seru.png` | Gambar, bukan teks. Dekoratif |

`hero.greeting` + `hero.audience` dirender sebagai satu `<h1>`.

Tidak ada teks isi atau link "scroll" di desain section 1, jadi `hero.body` dan `hero.scrollCta` versi lama dihapus. Kebutuhan F-09 di PRD menunggu konfirmasi client.

## 3. Kenalan (section 2): `#kenalan`

Desain final, acuan: `docs/mockup/section-2-kenalan-baru.png` (versi lama tanpa wajah: `section-2-kenalan.png`). Latar malam biru tua, mobil merah di tengah dengan tiga wajah di kacanya, lampu warna-warni, pohon pink di kiri-kanan.

| Kunci | Isi | Catatan |
|---|---|---|
| `kenalan.title` | Mari saling mengenal | Teksnya sudah tergambar di `kenalan-judul.png`. String ini dipakai sebagai `alt` dan isi `<h2>` |
| `kenalan.tim[0]` | Faisal Ghifari, (FMIPA'25) | Bubble kiri + wajah kiri |
| `kenalan.tim[1]` | Najwa Eka Putri, (FPSI'25) | Bubble atas + wajah tengah |
| `kenalan.tim[2]` | Neyzha Putri, (FPSI'25) | Bubble kanan + wajah kanan |

Tiap item `tim` berisi `nama`, `asal`, dan `foto`. Di bubble, `nama` dan `asal` tampil dua baris, huruf kapital, font RetroPix biru (`kenalan-text`). Foto tampil di kaca mobil dengan alt "Foto <nama>". Mengganti orang: ganti ketiganya sekaligus (teks + file foto, lihat `ASSETS.md`).

## 4. Ajakan (section 3): `#ajakan`

Acuan: `docs/mockup/section-3-ajakan.png` dan `docs/mockup/section-3-kaca-pembesar-dengan-teks.png`.

| Kunci | Isi | Catatan |
|---|---|---|
| `ajakan.titleLines` | SIAPKAH / KALIAN | `<h2>`, NT Brick Sans putih dengan outline biru |
| `ajakan.subtitle` | MEMBANTU KAMI? | Bagian dari `<h2>` yang sama, biru tua |
| `ajakan.lensText` | KAMI SEDANG MENYUSUN ARAH GERAK SOSMAS BEM UI 2027 YANG LEBIH ADAPTIF, INKLUSIF SERTA MAMPU MEMBERIKAN KEBERMANFAATAN. TETAPI TENTUNYA, KAMI JUGA BUTUH BANTUAN TEMAN-TEMAN SEKALIAN | Di dalam lensa kaca pembesar, miring, RetroPix |
| `ajakan.yes` | YES | Scroll ke form lalu fokus ke kolom nama |
| `ajakan.no` | NO | Tidak bisa dipencet: tombolnya "kabur" ke tempat acak di section setiap diklik, disentuh, atau ditekan lewat keyboard. Tidak ada pesan |

## 5. Form survei (section 4): `#form`

Bentuknya jendela Paint jadul. Satu section berisi lima halaman (4a → 4b → 4c → 4d → 4e) yang diganti di tempat, tidak pindah halaman. Sidebar punya tiga langkah: Tentang kamu (4a), Opinimu (4b, 4c), Tentang Sosmas (4d, 4e). NEXT di 4e mengirim jawaban. Acuan: `docs/mockup/section-4a-form-tentang-kamu.png`, `section-4a-fakultas-zoom.png`, `section-4b-form-opinimu.png`, `section-4c-form-opinimu-lanjutan.png`, `section-4d-form-tentang-sosmas.png`, `section-4e-form-tentang-sosmas-lanjutan.png`. Field, validasi, dan pesan error ada di `FORM.md`.

| Kunci | Isi |
|---|---|
| `form.srTitle` | Form survei (judul untuk screen reader saja) |
| `form.menu` | File, Edit, View, Image, Options, Help (menu bar Paint versi HP) |
| `form.next` | NEXT |
| `form.back` | BACK (kembali ke halaman sebelumnya, muncul di 4b–4e) |
| `form.steps[0..2].label` | TENTANG KAMU, OPINIMU, TENTANG SOSMAS (sidebar langkah) |

### 4a. Tentang kamu (`form.tentangKamu`)

| Kunci | Isi |
|---|---|
| `nama.label` | 01. NAMA ATAU INISIAL |
| `fakultas.label` | 02. ASAL FAKULTAS |
| `fakultas.options` | FK, FH, FT, FEB, FISIP, FPSI, FKM, FIB, FIK, FASILKOM, FMIPA, FF, VOKASI, FKG, FIA |
| `angkatan.label` | 03. ANGKATAN |
| `angkatan.options` | 2023, 2024, 2025, 2026 |

### 4b. Opinimu (`form.opinimu`)

| Kunci | Isi |
|---|---|
| `hint` | (GESER BERLIANNYA) |
| `questions[0]` | **01. MENURUT KAMU,** SEBERAPA PENTING KEGIATAN SOSIAL MASYARAKAT BAGI IKM UI DAN MASYARAKAT? Skala 1–5: SANGAT TIDAK PENTING → SANGAT PENTING |
| `questions[1]` | **02. SEBERAPA TERTARIK** KAMU UNTUK MENGIKUTI KEGIATAN SOSIAL MASYARAKAT? Skala 1–5: SANGAT TIDAK TERTARIK → SANGAT TERTARIK |

### 4c. Opinimu lanjutan (`form.opinimuLanjutan`)

Pilihan ganda (kotak centang). Catatan dalam kurung tampil kuning di pertanyaan putih.

| Kunci | Isi |
|---|---|
| `questions[0]` | **03. JENIS KEGIATAN SOSIAL** APA YANG PALING MENARIK BAGI ANDA? *(BOLEH MEMILIH LEBIH DARI SATU JAWABAN)* |
| `questions[0].options` | VOLUNTEERING, AKSI KEBENCANAAN, DONASI, SEMINAR, ONLINE CAMPAIGN |
| `questions[1]` | **04. DARI BEBERAPA** ISU SOSIAL UTAMA BERIKUT, ISU APA SAJA YANG ANDA IKUTI AKHIR-AKHIR INI? |
| `questions[1].options` | PENDIDIKAN, INKLUSIVITAS, KESEHATAN, EKONOMI, HAK ATAS KOTA, KEBENCANAAN |

### 4d. Tentang Sosmas (`form.tentangSosmas`)

| Kunci | Isi |
|---|---|
| `tahu` | **01. SEBERAPA TAHU** KAMU MENGENAI DEPARTEMEN SOSIAL MASYARAKAT BEM UI? Skala 1–5: SANGAT TIDAK TAHU → SANGAT TAHU |
| `proker` | **02. DIANTARA PROGRAM KERJA** DAN KEGIATAN BERIKUT, MANA SAJAKAH YANG ANDA KETAHUI? (DAPAT MEMILIH LEBIH DARI SATU JAWABAN) |
| `proker.options` | GERAKAN UI MENGAJAR, RUMAH BELAJAR BEM UI, UI UNTUK SEKITAR, SOSMAS AGENT |

### 4e. Tentang Sosmas lanjutan (`form.tentangSosmasLanjutan`)

| Kunci | Isi |
|---|---|
| `relevan` | **03. BAGI KAMU,** SEBERAPA RELEVAN PROGRAM KERJA DEPARTEMEN SOSIAL MASYARAKAT BEM UI DALAM MENANGGAPI ISU SOSIAL YANG ADA DI MASYARAKAT? Skala 1–5: SANGAT TIDAK RELEVAN → SANGAT RELEVAN |
| `media` | **04. DALAM MENDUKUNG** PENGAWALAN ISU SOSIAL LEBIH LANJUT, PREFERENSI MEDIA APA YANG KAMU SUKAI DAN DIRASA EFEKTIF DALAM MEMBAGIKAN INFORMASI? |
| `media.options` | INFOGRAFIS, THREAD X, KAJIAN ESAI, PODCAST, REELS |

### Kirim & terima kasih

Desain layar terima kasih belum ada, jadi semua teks di bawah **copy sementara**.

| Kunci | Isi |
|---|---|
| `form.sending` | MENGIRIM... (label NEXT saat mengirim) |
| `form.selesai.title` | TERIMA KASIH! |
| `form.selesai.body` | Jawabanmu sudah kami terima. Makasih sudah bantu menyusun arah gerak Sosmas BEM UI 2027! |
| `form.submitErrors` | Pesan gagal kirim, lihat `FORM.md` §4 |
| `form.honeypotLabel` | Jangan isi kolom ini (label field jebakan bot, tidak terlihat) |

## 6. Penutup (section 5): `#penutup`

Desain final, acuan: `docs/mockup/section-5-penutup.png`. Komputer retro di tengah dengan pesan terima kasih di layarnya, pohon, kelinci, bunga matahari, dan tanah batu.

| Kunci | Isi | Catatan |
|---|---|---|
| `penutup.title` | Terima Kasih | `<h2>` di layar komputer, font Press Start 2P |
| `penutup.body` | Telah meluangkan / waktu | Satu item = satu baris |
| `penutup.salam` | Salam hangat, / #RangkaiAsaBermakna | Satu item = satu baris |
| `penutup.contact.label` | CONTACT US | Teks tombol (sudah tergambar di `ui-contact.png`; string ini jadi nama aksesibelnya) |
| `penutup.contact.href` | https://line.me/ti/p/~ghfriilagi | Tambah teman LINE lewat ID `ghfriilagi`, dibuka di tab baru. Link ini hanya jalan kalau pemilik akun mengaktifkan **Izinkan ditambahkan lewat ID** di LINE. Kosong = tombol tidak bisa diklik |
| `penutup.kredit` | Font RetroPix oleh Brandon Kleeman, CC BY 3.0 | Atribusi wajib lisensi font, teks kecil di pojok kanan bawah |

Teks layar memakai font Press Start 2P, dimiringkan −2° seperti mockup, dan diketik huruf per huruf saat layar komputer masuk layar. Baris panjang tidak dipotong otomatis: kalau teks diganti, usahakan tiap baris ≤ 19 huruf supaya muat di layar HP.

## 7. Tombol WhatsApp (melayang)

| Kunci | Isi |
|---|---|
| `whatsapp.number` | dari env `NEXT_PUBLIC_WA_NUMBER` |
| `whatsapp.message` | Halo [NAMA 1] & [NAMA 2], aku mau titip pesan: |
| `whatsapp.label` | Chat WhatsApp |

Link dibuat dengan `https://wa.me/<nomor>?text=<pesan ter-encode>`. Posisi: kanan bawah, tidak menutupi tombol kirim form di HP (beri jarak bawah ekstra saat input fokus).

---

## Contoh `src/content/site.ts`

```ts
export const site = {
  meta: { title: "…", description: "…", ogImage: "/og.png" },
  hero: { greeting: "HALO,", audience: "TEMAN - TEMAN", images: { langit: …, awan: …, /* dst. */ } },
  kenalan: { title: "…", tim: [{ nama: "…", asal: "…", foto: … }, /* 3 orang */], images: { … } },
  ajakan: { titleLines: ["…", "…"], subtitle: "…", lensText: "…", yes: "…", no: "…", images: { … } },
  form: { srTitle: "…", menu: […], next: "…", steps: […], tentangKamu: { … }, opinimu: { … }, tentangSosmas: { … }, errors: { … }, images: { … } },
  penutup: { title: "…", body: ["…"], salam: ["…"], contact: { label: "…", href: "" }, kredit: { … }, images: { … } },
  whatsapp: { message: "…", label: "…" },
} as const;
```
