# Aturan kerja AI assistant di repo ini

File ini dibaca oleh AI assistant (Claude, dll.) setiap kali bekerja di proyek ini. Ikuti semua aturan di bawah.

## 1. Commit dilakukan oleh pemilik repo

- **Jangan pernah menjalankan `git commit`, `git push`, atau membuat PR.** Pemilik repo yang melakukan commit sendiri.
- **Setiap selesai mengerjakan satu tugas, akhiri jawaban dengan commit message** yang siap di-copy, dalam blok kode.
- Satu tugas = satu commit message. Kalau perubahannya terlalu beragam untuk satu commit, pecah jadi beberapa commit message, dan sebutkan file mana masuk commit yang mana.

### Format commit message

Pakai [Conventional Commits](https://www.conventionalcommits.org/), subjek dalam bahasa Inggris:

```
<type>(<scope opsional>): <ringkasan, huruf kecil, tanpa titik, maks. 72 karakter>

- poin perubahan 1
- poin perubahan 2
```

| type | Dipakai untuk |
|---|---|
| `feat` | fitur atau section baru |
| `fix` | perbaikan bug |
| `style` | perubahan tampilan/CSS tanpa mengubah logika |
| `refactor` | merapikan kode tanpa mengubah perilaku |
| `content` | perubahan teks atau aset dari client |
| `docs` | dokumentasi |
| `chore` | dependency, konfigurasi, tooling |
| `perf` | optimasi performa |

Scope yang disarankan: `hero`, `kenalan`, `percakapan`, `form`, `wordcloud`, `footer`, `sheets`, `api`, `ui`, `seo`, `deps`.

Contoh:

```
feat(form): add one-word submission with zod validation

- add /api/submit route that forwards to apps script
- show inline error, loading and success states
- add honeypot field and 5s client cooldown
```

## 2. Sumber kebenaran

Sebelum mengubah sesuatu, baca dokumen yang relevan di `docs/`. Kalau kode dan dokumen berbeda, **tanyakan dulu**, jangan menebak. Kalau perubahan disetujui, perbarui dokumennya juga dalam tugas yang sama.

| Mengubah… | Baca/perbarui |
|---|---|
| teks halaman | `docs/CONTENT.md` + `src/content/site.ts` |
| form, validasi | `docs/FORM.md` + `src/lib/schema.ts` |
| kolom Sheets, Apps Script | `docs/GOOGLE-SHEETS.md` + `apps-script/Code.gs` |
| warna, font, komponen | `docs/DESIGN-SYSTEM.md` |
| aset gambar | `docs/ASSETS.md` |

## 3. Aturan kode

- TypeScript strict. Tidak ada `any` tanpa komentar alasan.
- **Semua teks yang terlihat user ada di `src/content/site.ts`**, bukan di dalam komponen. Client sering mengganti teks.
- Mobile-first: tulis style dasar untuk layar kecil, lalu tambah `md:` dan `lg:`. Cek di lebar 360, 768, 1024, dan 1440 px.
- Gunakan `next/image` untuk gambar raster dan sertakan `alt` yang bermakna. Ilustrasi dekoratif: `alt=""`.
- Semua animasi harus berhenti saat `prefers-reduced-motion: reduce`.
- `SHEETS_WEBAPP_URL` dan `SHEETS_SECRET` hanya dipakai di server (route handler). Jangan pernah dikirim ke browser.
- Jangan menambah dependency baru tanpa menyebutkan alasannya di jawaban.
- Setiap perubahan pada kolom Sheets wajib kompatibel ke belakang: **tambah kolom di kanan, jangan menyisipkan atau mengganti urutan kolom lama.**

## 4. Di akhir setiap tugas

Jawaban ditutup dengan urutan ini:

1. Ringkasan singkat apa yang berubah (1–3 kalimat).
2. Hal yang perlu dicek manual oleh pemilik repo, kalau ada (misalnya: "deploy ulang Apps Script").
3. Commit message dalam blok kode.
4. Kalau ada perubahan yang memengaruhi versi, tambahkan entri di `CHANGELOG.md` bagian `[Unreleased]`.
