/**
 * Semua teks dan path aset yang terlihat user ada di file ini.
 * Rincian per section: docs/CONTENT.md. Ubah file itu juga kalau teks berubah.
 */

export type PixelImage = {
  src: string;
  /** Ukuran asli file, dipakai next/image untuk mencegah layout shift. */
  width: number;
  height: number;
};

const img = (src: string, width: number, height: number): PixelImage => ({
  src,
  width,
  height,
});

export const site = {
  meta: {
    /** Nama web (judul tab & saat link dibagikan). */
    title: "RangkaiAsaBermakna",
    description:
      "Survei singkat Sosmas BEM UI 2027: bantu kami menyusun arah gerak yang lebih adaptif, inklusif, dan bermanfaat.",
    lang: "id",
  },

  /** Musik latar + tombol mute di kanan atas (MusicToggle.tsx). */
  musik: {
    src: "/assets/musik-latar.mp3",
    /** 0–1. Sengaja pelan supaya tidak mengagetkan. */
    volume: 0.4,
    /** Teks tombol saat musik belum/tidak berbunyi. */
    labelPutar: "PUTAR MUSIK",
    /** Label tombol ikon untuk pembaca layar & tooltip. */
    labelMatikan: "Matikan musik",
    labelNyalakan: "Nyalakan musik",
  },

  hero: {
    /** Baris besar, font NT Brick Sans. */
    greeting: "HALO,",
    /** Teks di dalam label merah, font NT Brick Sans. */
    audience: "TEMAN - TEMAN",
    images: {
      langit: {
        ...img("/assets/hero-langit.png", 1396, 1072),
        /**
         * Versi mini (24 × 18 px) yang tampil sebelum gambar asli selesai dimuat,
         * supaya langit tidak "hilang" saat refresh. Kalau gambar langit diganti,
         * buat ulang dengan perintah di docs/ASSETS.md §6.
         */
        placeholder:
          "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAASCAIAAADOjonJAAAA80lEQVR42s2UzU7DMBCEv9k4IVIEr8D7vxAnXgBEEWoLyo/T5RDSJnVAkZoDexyNx7PjkYU33DwZGBvN/xMKeIKliNYI9drIUbeV0CG7KWGBw2lwJCicyPWa/ks6muRYOAadAhFyiE6AVgtJ/z3D3U6ggQYwDE6rX83TjN7WHRNovOmK8+AcFKiXDHsife+UsNNF6zytMALtikLmEGEP5tTCE44R2M+hCirnKEpnp4ujd5FBCZ/LIQaeE/TReRW1Zn3px/+in2d0B5XzocBXIvRk5NBNkAKcn6J0c/Jg8EiwbsI+5xXnhYyjlzjuNd3uRWZ8AxFiUjHDQcy+AAAAAElFTkSuQmCC",
      },
      awan: img("/assets/hero-awan.png", 591, 180),
      vines: img("/assets/hero-vines.png", 98, 261),
      tandaSeru: img("/assets/hero-tanda-seru.png", 360, 348),
      label: img("/assets/hero-label.png", 543, 118),
      semakKiri: img("/assets/hero-semak-kiri.png", 395, 205),
      semakKanan: img("/assets/hero-semak-kanan.png", 609, 177),
      tanah: img("/assets/hero-tanah.png", 1749, 152),
    },
  },

  /** Section 2: "Mari saling mengenal" (mobil + 3 bubble). */
  kenalan: {
    /** Teks judul. Judulnya berupa gambar, teks ini jadi alt-nya. */
    title: "Mari saling mengenal",
    /**
     * 3 orang di kaca mobil, urutan: kiri, tengah (bubble atas), kanan.
     * `nama` & `asal` tampil di bubble (otomatis huruf kapital);
     * `foto` tampil di kaca mobil dengan alt "Foto <nama>".
     */
    tim: [
      {
        nama: "Faisal Ghifari",
        asal: "(FMIPA'25)",
        foto: img("/assets/kenalan-wajah-faisal.png", 183, 218),
      },
      {
        nama: "Najwa Eka Putri",
        asal: "(FPSI'25)",
        foto: img("/assets/kenalan-wajah-najwa.png", 178, 236),
      },
      {
        nama: "Neyzha Putri",
        asal: "(FPSI'25)",
        foto: img("/assets/kenalan-wajah-neyzha.png", 186, 214),
      },
    ],
    images: {
      judul: img("/assets/kenalan-judul.png", 508, 151),
      mobil: img("/assets/kenalan-mobil.png", 680, 544),
      bubble: img("/assets/kenalan-bubble.png", 345, 107),
      lampu: img("/assets/kenalan-lampu.png", 1477, 695),
      pohonKiri: img("/assets/kenalan-pohon-kiri.png", 422, 422),
      pohonKanan: img("/assets/kenalan-pohon-kanan.png", 435, 438),
      kilauKiri: img("/assets/kenalan-kilau-kiri.png", 118, 256),
      kilauKanan: img("/assets/kenalan-kilau-kanan.png", 209, 238),
      bintangWarna: img("/assets/kenalan-bintang-warna.png", 219, 178),
    },
  },

  /** Section 3: "Siapkah kalian membantu kami?" */
  ajakan: {
    titleLines: ["SIAPKAH", "KALIAN"],
    subtitle: "MEMBANTU KAMI?",
    /** Teks di dalam kaca pembesar. */
    lensText:
      "KAMI SEDANG MENYUSUN ARAH GERAK SOSMAS BEM UI 2027 YANG LEBIH ADAPTIF, INKLUSIF SERTA MAMPU MEMBERIKAN KEBERMANFAATAN. TETAPI TENTUNYA, KAMI JUGA BUTUH BANTUAN TEMAN-TEMAN SEKALIAN",
    yes: "YES",
    /** Tombol NO "kabur" setiap mau dipencet (AjakanActions.tsx). */
    no: "NO",
    images: {
      latar: img("/assets/ajakan-latar.png", 1503, 705),
      awanKiri: img("/assets/ajakan-awan-kiri.png", 620, 167),
      awanKanan: img("/assets/ajakan-awan-kanan.png", 620, 167),
      kacaPembesar: img("/assets/ajakan-kaca-pembesar.png", 905, 1114),
    },
  },

  /** Section 4: form bertahap di dalam jendela Paint. */
  form: {
    /** Judul untuk pembaca layar (tidak tampil). */
    srTitle: "Form survei",
    menu: ["File", "Edit", "View", "Image", "Options", "Help"],
    next: "NEXT",
    /** Tombol kembali ke halaman sebelumnya (muncul di 4b–4e). */
    back: "BACK",
    steps: [
      { id: "tentang-kamu", label: "TENTANG KAMU", icon: img("/assets/form-ikon-tentang-kamu.png", 97, 109) },
      { id: "opinimu", label: "OPINIMU", icon: img("/assets/form-ikon-opinimu.png", 119, 122) },
      { id: "tentang-sosmas", label: "TENTANG SOSMAS", icon: img("/assets/form-ikon-tentang-sosmas.png", 96, 110) },
    ],

    /** 4a: Tentang kamu */
    tentangKamu: {
      nama: { label: "01. NAMA ATAU INISIAL", maxLength: 50 },
      fakultas: {
        label: "02. ASAL FAKULTAS",
        options: ["FK", "FH", "FT", "FEB", "FISIP", "FPSI", "FKM", "FIB", "FIK", "FASILKOM", "FMIPA", "FF", "VOKASI", "FKG", "FIA"],
        /**
         * Gambar tombol dari desain (teks nama fakultas sudah ada di gambar).
         * Fakultas tanpa gambar otomatis memakai tombol CSS (ChoiceChips).
         */
        images: {
          FK: img("/assets/form-fakultas-fk.png", 126, 43),
          FH: img("/assets/form-fakultas-fh.png", 126, 44),
          FT: img("/assets/form-fakultas-ft.png", 126, 44),
          FEB: img("/assets/form-fakultas-feb.png", 126, 44),
          FISIP: img("/assets/form-fakultas-fisip.png", 126, 44),
          FPSI: img("/assets/form-fakultas-fpsi.png", 126, 44),
          FKM: img("/assets/form-fakultas-fkm.png", 126, 44),
          FIB: img("/assets/form-fakultas-fib.png", 126, 44),
          FIK: img("/assets/form-fakultas-fik.png", 126, 43),
          FASILKOM: img("/assets/form-fakultas-fasilkom.png", 126, 43),
          FMIPA: img("/assets/form-fakultas-fmipa.png", 126, 43),
          FF: img("/assets/form-fakultas-ff.png", 126, 43),
          VOKASI: img("/assets/form-fakultas-vokasi.png", 126, 44),
          FKG: img("/assets/form-fakultas-fkg.png", 126, 43),
          FIA: img("/assets/form-fakultas-fia.png", 126, 43),
        },
      },
      angkatan: { label: "03. ANGKATAN", options: ["2023", "2024", "2025", "2026"] },
    },

    /** 4b: Opinimu. Skala 1–5, geser berlian. */
    opinimu: {
      hint: "(GESER BERLIANNYA)",
      questions: [
        {
          id: "pentingSosmas",
          heading: "01. MENURUT KAMU,",
          text: "SEBERAPA PENTING KEGIATAN SOSIAL MASYARAKAT BAGI IKM UI DAN MASYARAKAT?",
          minLabel: "SANGAT TIDAK PENTING",
          maxLabel: "SANGAT PENTING",
        },
        {
          id: "tertarikSosmas",
          heading: "02. SEBERAPA TERTARIK",
          text: "KAMU UNTUK MENGIKUTI KEGIATAN SOSIAL MASYARAKAT?",
          minLabel: "SANGAT TIDAK TERTARIK",
          maxLabel: "SANGAT TERTARIK",
        },
      ],
    },

    /** 4c: Opinimu (lanjutan). Pilihan ganda, boleh lebih dari satu. */
    opinimuLanjutan: {
      questions: [
        {
          id: "jenisKegiatan",
          heading: "03. JENIS KEGIATAN SOSIAL",
          text: "APA YANG PALING MENARIK BAGI ANDA?",
          note: "(BOLEH MEMILIH LEBIH DARI SATU JAWABAN)",
          options: ["VOLUNTEERING", "AKSI KEBENCANAAN", "DONASI", "SEMINAR", "ONLINE CAMPAIGN"],
        },
        {
          id: "isuSosial",
          heading: "04. DARI BEBERAPA",
          text: "ISU SOSIAL UTAMA BERIKUT, ISU APA SAJA YANG ANDA IKUTI AKHIR-AKHIR INI?",
          note: "",
          options: ["PENDIDIKAN", "INKLUSIVITAS", "KESEHATAN", "EKONOMI", "HAK ATAS KOTA", "KEBENCANAAN"],
        },
      ],
    },

    /** 4d: Tentang Sosmas. */
    tentangSosmas: {
      tahu: {
        id: "tahuSosmas",
        heading: "01. SEBERAPA TAHU",
        text: "KAMU MENGENAI DEPARTEMEN SOSIAL MASYARAKAT BEM UI?",
        minLabel: "SANGAT TIDAK TAHU",
        maxLabel: "SANGAT TAHU",
      },
      proker: {
        id: "prokerDiketahui",
        heading: "02. DIANTARA PROGRAM KERJA",
        text: "DAN KEGIATAN BERIKUT, MANA SAJAKAH YANG ANDA KETAHUI?",
        note: "(DAPAT MEMILIH LEBIH DARI SATU JAWABAN)",
        options: ["GERAKAN UI MENGAJAR", "RUMAH BELAJAR BEM UI", "UI UNTUK SEKITAR", "SOSMAS AGENT"],
      },
    },

    /** 4e: Tentang Sosmas (lanjutan). Halaman terakhir, NEXT mengirim jawaban. */
    tentangSosmasLanjutan: {
      relevan: {
        id: "relevanSosmas",
        heading: "03. BAGI KAMU,",
        text: "SEBERAPA RELEVAN PROGRAM KERJA DEPARTEMEN SOSIAL MASYARAKAT BEM UI DALAM MENANGGAPI ISU SOSIAL YANG ADA DI MASYARAKAT?",
        minLabel: "SANGAT TIDAK RELEVAN",
        maxLabel: "SANGAT RELEVAN",
      },
      media: {
        id: "mediaInformasi",
        heading: "04. DALAM MENDUKUNG",
        text: "PENGAWALAN ISU SOSIAL LEBIH LANJUT, PREFERENSI MEDIA APA YANG KAMU SUKAI DAN DIRASA EFEKTIF DALAM MEMBAGIKAN INFORMASI?",
        note: "",
        options: ["INFOGRAFIS", "THREAD X", "KAJIAN ESAI", "PODCAST", "REELS"],
      },
    },

    /** Setelah jawaban terkirim (desain belum ada, copy sementara). */
    selesai: {
      title: "TERIMA KASIH!",
      body: "Jawabanmu sudah kami terima. Makasih sudah bantu menyusun arah gerak Sosmas BEM UI 2027!",
    },

    /** Tombol NEXT di halaman terakhir (4e) mengirim jawaban. */
    sending: "MENGIRIM...",
    /** Label field jebakan bot (tidak terlihat, hanya untuk jaga-jaga pembaca layar). */
    honeypotLabel: "Jangan isi kolom ini",
    /** Pesan gagal kirim, sesuai kode dari /api/submit (docs/FORM.md §4). */
    submitErrors: {
      NETWORK: "Koneksi lagi putus. Jawabanmu belum terkirim, coba lagi ya.",
      SERVER: "Server lagi sibuk. Jawabanmu belum terkirim, coba lagi sebentar lagi ya.",
      RATE_LIMITED: "Kamu sudah mengirim beberapa kali. Coba lagi nanti ya.",
      INVALID: "Ada jawaban yang belum lengkap. Cek lagi halaman sebelumnya ya.",
    },

    errors: {
      namaKosong: "Isi dulu nama atau inisialmu ya.",
      namaPanjang: "Maksimal 50 karakter ya.",
      fakultas: "Pilih asal fakultasmu dulu ya.",
      angkatan: "Pilih angkatanmu dulu ya.",
      skala: "Geser berliannya dulu ya.",
      pilihMinimal: "Pilih minimal satu ya.",
    },

    images: {
      jendela: img("/assets/form-jendela-paint.png", 1379, 829),
      lanskap: img("/assets/form-lanskap.png", 992, 418),
      kilau: img("/assets/form-kilau.png", 97, 90),
    },
  },

  /** Section 5: penutup (komputer retro + taman). */
  penutup: {
    /** Judul besar di layar komputer. */
    title: "Terima Kasih",
    /** Baris di bawah judul. Tiap item = satu baris. */
    body: ["Telah meluangkan", "waktu"],
    /** Salam penutup. Tiap item = satu baris. */
    salam: ["Salam hangat,", "#RangkaiAsaBermakna"],
    contact: {
      label: "CONTACT US",
      /**
       * Tujuan tombol CONTACT US: tambah teman LINE lewat ID (ghfriilagi).
       * Format ID LINE: https://line.me/ti/p/~<id>. Kosong = tombol tidak bisa diklik.
       */
      href: "https://line.me/ti/p/~ghfriilagi",
    },
    /** Atribusi font RetroPix, wajib oleh lisensi CC BY 3.0. */
    kredit: {
      text: "Font RetroPix oleh Brandon Kleeman,",
      fontHref: "https://fontstruct.com/fontstructions/show/1716995",
      license: "CC BY 3.0",
      licenseHref: "https://creativecommons.org/licenses/by/3.0/",
    },
    images: {
      komputer: img("/assets/penutup-komputer.png", 1011, 845),
      bintang: img("/assets/penutup-bintang.png", 284, 279),
      pohon: img("/assets/penutup-pohon.png", 483, 521),
      kelinci: img("/assets/penutup-kelinci.png", 154, 160),
      bunga: img("/assets/penutup-bunga.png", 85, 212),
      rumput: img("/assets/penutup-rumput.png", 461, 70),
      batu: img("/assets/penutup-batu.png", 461, 83),
      contact: img("/assets/ui-contact.png", 252, 97),
    },
  },
} as const;
