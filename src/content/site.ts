/**
 * Semua teks dan path aset yang terlihat user ada di file ini.
 * Rincian per section: docs/CONTENT.md. Ubah file itu juga kalau teks berubah.
 */

type PixelImage = {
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
    title: "Titip Pesan untuk [NAMA ORGANISASI/PRODUK]",
    description:
      "Survei singkat dari [NAMA 1] & [NAMA 2]: titipkan satu kata dan harapanmu.",
    lang: "id",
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
} as const;
