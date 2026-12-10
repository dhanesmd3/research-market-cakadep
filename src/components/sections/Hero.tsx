import Image from "next/image";
import type { ComponentProps } from "react";
import { site } from "@/content/site";

const { hero } = site;
const img = hero.images;

/** "HALO," mulai muncul saat awan masih fade in, lalu huruf berikutnya tiap 90 ms. */
const BURST_START_MS = 300;
const BURST_STEP_MS = 90;

type DecoProps = Omit<ComponentProps<typeof Image>, "alt" | "src" | "width" | "height"> & {
  image: { src: string; width: number; height: number };
};

/**
 * Ilustrasi dekoratif pixel art. Tidak lewat Image Optimization karena
 * resampling membuat tepi piksel blur; file PNG-nya sudah kecil (< 50 KB).
 */
function Deco({ image, className = "", ...rest }: DecoProps) {
  return (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      alt=""
      aria-hidden
      unoptimized
      loading="eager"
      draggable={false}
      className={`pixelated pointer-events-none absolute select-none ${className}`}
      {...rest}
    />
  );
}

/**
 * Section 1. Acuan: docs/mockup/section-1-hero.png
 *
 * - md ke atas: kanvas dengan rasio mockup (1456 × 798), semua posisi dalam
 *   persen supaya sama persis dengan desain di lebar berapa pun.
 * - HP: tinggi ±1 layar, judul di tengah, dekorasi menempel ke tepi.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="@container relative isolate h-svh max-h-[860px] min-h-[560px] overflow-hidden bg-hero-sky bg-cover bg-bottom md:aspect-[1456/798] md:h-auto md:max-h-none md:min-h-0"
      // Langit versi mini sebagai latar sementara, posisinya sama dengan gambar asli
      // (cover + rata bawah), jadi tidak ada kedipan saat gambar asli belum siap.
      style={{ backgroundImage: `url(${img.langit.placeholder})` }}
    >
      {/* Langit: bagian bawah gambar yang penting, jadi rata bawah. */}
      <Deco
        image={img.langit}
        fetchPriority="high"
        decoding="sync"
        className="inset-0 -z-10 size-full object-cover object-bottom"
      />

      {/* Awan: fade in, lalu drift pelan. Kiri → kanan, kanan → kiri. */}
      <Deco
        image={img.awan}
        className="top-[6%] left-[-30%] w-[110%] max-w-none motion-safe:animate-awan-kiri md:top-[2%] md:left-[-10%] md:w-[43.6%]"
      />
      <Deco
        image={img.awan}
        className="top-[60%] left-[38%] w-[100%] max-w-none motion-safe:animate-awan-kanan md:top-[24%] md:left-[70.7%] md:w-[43%]"
      />

      {/* Vines menggantung dari atas */}
      <Deco
        image={img.vines}
        className="top-[-3%] left-[6%] w-[9%] origin-top motion-safe:animate-vines md:top-[-6%] md:left-[5.8%] md:w-[3.4%]"
      />
      <Deco
        image={img.vines}
        className="top-[-1%] right-[6%] w-[14%] origin-top motion-safe:animate-vines motion-safe:[animation-delay:-1.5s] md:top-[-3%] md:right-auto md:left-[89.3%] md:w-[6.2%]"
      />

      {/* Tanah: tinggi tetap, lebar mengikuti rasio dan dipotong di kiri-kanan. */}
      <Deco
        image={img.tanah}
        className="bottom-0 left-1/2 h-[22cqw] w-auto max-w-none -translate-x-1/2 md:h-[21%]"
      />

      {/* Semak berdiri di atas rumput (di depan tanah, seperti di mockup). */}
      <Deco
        image={img.semakKiri}
        className="bottom-[15cqw] left-[-6%] w-[48%] md:bottom-[13.5%] md:left-[-4%] md:w-[29%]"
      />
      <Deco
        image={img.semakKanan}
        className="right-[-14%] bottom-[16cqw] w-[64%] max-w-none md:right-auto md:bottom-[17.9%] md:left-[54.3%] md:w-[43.6%]"
      />

      {/* Judul. Satu grup dengan rasio tetap; isinya diukur dalam cqw grup. */}
      <h1 className="@container absolute top-[38%] left-1/2 aspect-[892/393] w-[88%] -translate-x-1/2 -translate-y-1/2 font-brick leading-none font-normal text-white md:top-[13.8%] md:left-[15%] md:w-[61.3%] md:translate-none">
        {/* Ditulis paling awal supaya berada di belakang "HALO," dan label. */}
        <Deco
          image={img.tandaSeru}
          className="top-0 left-[62.4%] w-[37.6%] motion-safe:animate-seru"
        />

        <span className="absolute top-[5.74cqw] left-[3%] text-[19.77cqw] whitespace-pre [text-shadow:0.06em_0.06em_0_var(--color-hero-title-shadow)]">
          {/* Animasi "burst": huruf dipecah supaya bisa muncul satu per satu. */}
          <span aria-hidden>
            {Array.from(hero.greeting).map((char, i) => (
              <span
                key={i}
                className="inline-block motion-safe:animate-huruf"
                style={{ animationDelay: `${BURST_START_MS + i * BURST_STEP_MS}ms` }}
              >
                {char}
              </span>
            ))}
          </span>
          {/* Pembaca layar membaca kata utuh, bukan huruf per huruf. */}
          <span className="sr-only">{hero.greeting}</span>
        </span>

        <span className="absolute top-[30cqw] left-0 block aspect-[543/118] w-[64.7%]">
          <Deco image={img.label} className="inset-0 size-full" />
          <span className="absolute inset-0 flex items-center justify-center text-[5.23cqw] whitespace-nowrap [text-shadow:0.08em_0.08em_0_var(--color-hero-label-shadow)]">
            {hero.audience}
          </span>
        </span>
      </h1>
    </section>
  );
}
