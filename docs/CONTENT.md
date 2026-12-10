# Konten halaman

Struktur dan teks **sementara** per section. Urutan dan alurnya mengikuti referensi. Teksnya ditulis ulang sebagai placeholder dan akan diganti dengan copy dari client.

- Semua teks di file ini dipindahkan ke `src/content/site.ts`. Komponen hanya membaca dari file itu.
- Teks dalam `[KURUNG SIKU]` wajib diisi client.
- Kalau client mengubah teks, perbarui file ini **dan** `site.ts` dalam commit yang sama (`content: ...`).

---

## 0. Meta (SEO & share)

| Kunci | Isi sementara |
|---|---|
| `meta.title` | Titip Pesan untuk [NAMA ORGANISASI/PRODUK] |
| `meta.description` | Survei singkat dari [NAMA 1] & [NAMA 2]: titipkan satu kata dan harapanmu. |
| `meta.ogImage` | `/og.png` (1200 × 630, dari client) |
| `meta.lang` | `id` |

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

## 3. Kenalan — `#kenalan`

Dua kartu profil berdampingan (desktop) atau bertumpuk (HP).

| Kunci | Kartu 1 | Kartu 2 |
|---|---|---|
| `people[n].name` | [NAMA LENGKAP 1] | [NAMA LENGKAP 2] |
| `people[n].role` | [FAKULTAS/JABATAN] [ANGKATAN] | [FAKULTAS/JABATAN] [ANGKATAN] |
| `people[n].photo` | `assets/orang-1.webp` (latar transparan) | `assets/orang-2.webp` |
| `people[n].bg` | `assets/orang-1-bg.webp` | `assets/orang-2-bg.webp` |
| `people[n].avatar` | `assets/orang-1-avatar.webp` | `assets/orang-2-avatar.webp` |
| `people[n].alt` | Foto [NAMA LENGKAP 1] | Foto [NAMA LENGKAP 2] |

## 4. Percakapan

Daftar pesan bergantian ala chat. Tiap pesan punya avatar pengirim. Pesan muncul satu per satu saat di-scroll.

| # | Pengirim | Isi sementara |
|---|---|---|
| 1 | Orang 1 | Hai! Aku [NAMA PANGGILAN 1] dari [ASAL]. |
| 2 | Orang 2 | Aku [NAMA PANGGILAN 2] dari [ASAL]. Kami lagi menyusun ide untuk [TUJUAN]. |
| 3 | Orang 1 | Ide yang bagus nggak cuma datang dari ruang rapat. Kami mau dengar langsung dari kamu. |
| 4 | Orang 2 | Soalnya ini nggak bisa kami kerjakan berdua saja. |
| 5 | Orang 1 | Semua jawaban kami baca satu-satu, dan jadi bahan buat langkah berikutnya. |
| 6 | Orang 2 | Cuma butuh sekitar 2 menit. Makasih sudah mau bersuara! |
| — | Penutup | Salam hangat, [NAMA 1] & [NAMA 2] |

Struktur data di `site.ts`:

```ts
chat: [
  { from: 0, text: "…" }, // 0 = people[0], 1 = people[1]
  { from: 1, text: "…" },
],
chatSignoff: "Salam hangat, … & …",
```

Jumlah pesan bebas. Komponen membaca array, jadi menambah atau menghapus pesan tidak perlu mengubah kode.

## 5. Kotak pesan (form + word cloud) — `#kotak-pesan`

| Kunci | Isi sementara |
|---|---|
| `form.title` (H2) | Yuk, bantu [NAMA 1] & [NAMA 2] wujudkan [TUJUAN] |
| `form.body` | Satu kata darimu, tapi penting banget buat kami. |
| `form.label` (aksesibilitas) | Tulis satu kata untuk kami |
| `form.placeholder` | Tinggalkan satu kata… |
| `form.hint` | Satu kata, huruf atau angka, maks. 24 karakter. |
| `form.submit` | Kirim |
| `form.sending` | Mengirim… |
| `form.success` | Terkirim! Kata kamu sudah masuk kotak. |
| `form.loadingCloud` | Membuka kotak surat… |
| `form.emptyCloud` | Belum ada kata. Jadilah yang pertama! |
| Ilustrasi | Kotak surat (`assets/kotak-surat.svg`), bendera bergerak saat kata terkirim |

Pesan error ada di `FORM.md` §4.

## 6. Footer

| Kunci | Isi sementara |
|---|---|
| Ilustrasi | `assets/footer-ilustrasi.svg` (alt: Ilustrasi [TEMPAT] dalam warna merah dan kuning) |
| Logo | `assets/logo.svg` |
| `footer.credit` | by [NAMA DEVELOPER] © [TAHUN] for [NAMA CLIENT] |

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
  people: [
    { name: "…", role: "…", photo: "/assets/orang-1.webp", bg: "/assets/orang-1-bg.webp", avatar: "/assets/orang-1-avatar.webp", alt: "…" },
    { name: "…", role: "…", photo: "/assets/orang-2.webp", bg: "/assets/orang-2-bg.webp", avatar: "/assets/orang-2-avatar.webp", alt: "…" },
  ],
  chat: [{ from: 0, text: "…" }],
  chatSignoff: "…",
  form: { title: "…", body: "…", label: "…", placeholder: "…", hint: "…", submit: "…", sending: "…", success: "…", loadingCloud: "…", emptyCloud: "…" },
  footer: { credit: "…" },
  whatsapp: { message: "…", label: "…" },
} as const;
```
