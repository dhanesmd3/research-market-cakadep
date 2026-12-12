import Image from "next/image";
import { site } from "@/content/site";
import { Deco, PixelImage } from "@/components/ui/PixelImage";
import { cssVars } from "@/lib/css-vars";

const { kenalan } = site;
const img = kenalan.images;

/**
 * Posisi 3 bubble: [Faisal, Najwa, Neyzha]. HP dulu, lalu md (rasio mockup).
 * HP: bubble kecil, ekornya menunjuk kepala masing-masing. Najwa di baris atas
 * (tengah), Faisal & Neyzha di baris bawah (kiri & kanan).
 * md: di desain tiap bubble ditarik dengan rasio berbeda, jadi aspect-nya per bubble.
 */
const BUBBLE_POS = [
  "top-[27.8%] left-[2%] md:top-[29%] md:left-[9.66%] md:w-[22.9%] md:aspect-[186/63]",
  "top-[16.5%] left-[43.8%] md:top-[15.3%] md:left-[47.6%] md:w-[25%] md:aspect-[204/50]",
  "top-[27.8%] left-[62%] md:top-[39.2%] md:left-[67.1%] md:w-[22.7%] md:aspect-[185/62]",
] as const;

/** Di HP bubble Faisal dicerminkan supaya ekornya (kanan bawah) menunjuk kepalanya. */
const BUBBLE_FLIP = ["-scale-x-100 md:scale-x-100", "", ""] as const;

/** Kotak mobil. Dipakai 2×: gambar mobil, dan lapisan wajah di atas bubble. */
const CAR_BOX =
  "absolute bottom-0 left-[7.5%] aspect-[680/544] w-[85%] md:top-[25.6%] md:bottom-auto md:left-[25%] md:w-[48.4%]";

/** Posisi wajah, relatif terhadap kotak mobil: [kiri, tengah, kanan]. */
const FACE_POS = [
  "top-[0.9%] left-[11.1%] w-[25.3%]",
  "top-[-1.7%] left-[37.2%] w-[22.8%]",
  "top-[6.2%] left-[61.8%] w-[24.8%]",
] as const;

/** Animasi muncul (globals.css): mobil datang dulu, lalu wajah naik satu per satu dari kiri. */
const faceDelay = (i: number) => cssVars({ "--delay": `${0.75 + i * 0.18}s` });

/**
 * Section 2. Acuan: docs/mockup/section-2-kenalan-baru.png
 *
 * - md ke atas: kanvas rasio mockup (1366 × 702), posisi dalam persen.
 * - HP: kanvas 360 × 414. Lampu memenuhi bagian bawah, mobil & pohon berdiri di
 *   dalamnya; bubble kecil di atas kepala masing-masing.
 * Judul & bintang sengaja menjorok ke atas, menimpa tanah hero (seperti mockup).
 * Urutan tumpukan: mobil < bubble < wajah (wajah menutupi ujung bubble).
 * Animasi muncul saat di-scroll (sekali): mobil mendekat, lalu wajah naik satu per satu.
 */
export function Kenalan() {
  return (
    <section
      id="kenalan"
      aria-labelledby="kenalan-title"
      className="@container relative z-10 aspect-[360/414] w-full bg-kenalan-night md:aspect-[1366/702]"
    >
      {/* Lampu warna-warni di belakang mobil */}
      <Deco
        image={img.lampu}
        className="top-[17.4%] left-[-50%] w-[200%] max-w-none md:top-[1%] md:left-[-4.03%] md:w-[108.1%]"
      />

      {/* Bintang & kilau */}
      <Deco
        image={img.bintangWarna}
        className="top-[-7.7%] left-[2%] w-[30%] md:top-[-7.55%] md:left-[16.1%] md:w-[16%]"
      />
      <Deco
        image={img.bintangWarna}
        className="top-[-10.8%] right-[2%] w-[30%] -scale-x-100 md:top-[-12.25%] md:right-auto md:left-[72.2%] md:w-[16%]"
      />
      <Deco
        image={img.kilauKiri}
        className="top-[14%] left-[3%] w-[13%] md:top-[7.1%] md:left-[4.03%] md:w-[8.64%]"
      />
      <Deco
        image={img.kilauKanan}
        className="top-[18.5%] right-[2%] w-[24%] md:top-[13.1%] md:right-auto md:left-[82.6%] md:w-[15.3%]"
      />

      {/* Pohon pink di kiri-kanan, menempel ke garis bawah section (awan section 3). */}
      <Deco
        image={img.pohonKiri}
        className="bottom-0 left-[-14%] w-[55%] md:left-[-0.37%] md:w-[30.9%]"
      />
      <Deco
        image={img.pohonKanan}
        className="right-[-14%] bottom-0 w-[56%] md:right-auto md:left-[68.4%] md:w-[31.8%]"
      />

      {/* Mobil. Animasi: datang dari jauh (membesar) saat masuk layar. */}
      <div data-reveal className={`reveal-approach ${CAR_BOX}`}>
        <PixelImage image={img.mobil} className="absolute inset-0 h-auto w-full" />
      </div>

      {/* Judul (gambar berisi teks; teksnya jadi alt) */}
      <h2
        id="kenalan-title"
        className="absolute top-[-6%] left-[12%] w-[76%] md:top-[-7.83%] md:left-[31.8%] md:w-[36.5%]"
      >
        <PixelImage image={img.judul} alt={kenalan.title} className="h-auto w-full" />
      </h2>

      {/* Bubble nama */}
      {kenalan.tim.map((orang, i) => (
        <div
          key={orang.nama}
          className={`absolute z-10 aspect-[2.9/1] w-[36%] ${BUBBLE_POS[i]}`}
        >
          <PixelImage image={img.bubble} className={`absolute inset-0 size-full ${BUBBLE_FLIP[i]}`} />
          <p className="absolute inset-x-[6%] top-[8%] bottom-[24%] flex flex-col items-center justify-center text-center font-retro text-[3.1cqw] leading-[1.1] text-kenalan-text uppercase md:text-[2.05cqw]">
            <span>{orang.nama}</span>
            <span>{orang.asal}</span>
          </p>
        </div>
      ))}

      {/*
        Wajah di kaca mobil. Kotaknya kembar dengan kotak mobil dan ikut animasi
        yang sama, tapi dipisah supaya bisa di atas bubble (mobil di bawah bubble).
      */}
      <div data-reveal className={`reveal-approach z-20 ${CAR_BOX}`}>
        {kenalan.tim.map((orang, i) => (
          <Image
            key={orang.nama}
            src={orang.foto.src}
            width={orang.foto.width}
            height={orang.foto.height}
            alt={`Foto ${orang.nama}`}
            sizes="(min-width: 768px) 13vw, 22vw"
            draggable={false}
            style={faceDelay(i)}
            className={`reveal-rise absolute h-auto select-none ${FACE_POS[i]}`}
          />
        ))}
      </div>
    </section>
  );
}
