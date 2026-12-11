import { site } from "@/content/site";
import { Deco, PixelImage } from "@/components/ui/PixelImage";

const { kenalan } = site;
const img = kenalan.images;

/** Posisi 3 bubble: [kiri, atas, kanan]. HP dulu, lalu md (rasio mockup). */
const BUBBLE_POS = [
  "top-[19%] left-[3%] md:top-[30.2%] md:left-[9.66%]",
  "top-[31%] right-[3%] md:top-[16.4%] md:right-auto md:left-[52.1%]",
  "top-[43%] left-[6%] md:top-[49.7%] md:left-[70.3%]",
] as const;

/**
 * Section 2. Acuan: docs/mockup/section-2-kenalan.png & docs/mockup/halaman-penuh.png
 *
 * - md ke atas: kanvas rasio mockup (1366 × 702), posisi dalam persen.
 * - HP: kanvas 9:16, mobil di bawah, bubble bertumpuk di atasnya.
 * Judul & bintang sengaja menjorok ke atas, menimpa tanah hero (seperti mockup).
 */
export function Kenalan() {
  return (
    <section
      id="kenalan"
      aria-labelledby="kenalan-title"
      className="relative z-10 aspect-[9/16] w-full bg-kenalan-night md:aspect-[1366/702]"
    >
      {/* Lampu warna-warni di belakang mobil */}
      <Deco
        image={img.lampu}
        className="top-[8%] left-[-40%] w-[180%] max-w-none md:top-[1%] md:left-[-4.03%] md:w-[108.1%]"
      />

      {/* Bintang & kilau */}
      <Deco
        image={img.bintangWarna}
        className="top-[-5%] left-[2%] w-[30%] md:top-[-7.55%] md:left-[16.1%] md:w-[16%]"
      />
      <Deco
        image={img.bintangWarna}
        className="top-[-7%] right-[2%] w-[30%] -scale-x-100 md:top-[-12.25%] md:right-auto md:left-[72.2%] md:w-[16%]"
      />
      <Deco
        image={img.kilauKiri}
        className="top-[9%] left-[3%] w-[13%] md:top-[7.1%] md:left-[4.03%] md:w-[8.64%]"
      />
      <Deco
        image={img.kilauKanan}
        className="top-[12%] right-[2%] w-[24%] md:top-[13.1%] md:right-auto md:left-[82.6%] md:w-[15.3%]"
      />

      {/* Pohon pink di kiri-kanan */}
      <Deco
        image={img.pohonKiri}
        className="bottom-0 left-[-14%] w-[55%] md:top-[37.3%] md:bottom-auto md:left-[-0.37%] md:w-[30.9%]"
      />
      <Deco
        image={img.pohonKanan}
        className="right-[-14%] bottom-0 w-[56%] md:top-[37.3%] md:right-auto md:bottom-auto md:left-[68.4%] md:w-[31.8%]"
      />

      {/* Mobil */}
      <Deco
        image={img.mobil}
        className="bottom-0 left-[7.5%] w-[85%] md:top-[25.6%] md:bottom-auto md:left-[25%] md:w-[48.4%]"
      />

      {/* Judul (gambar berisi teks; teksnya jadi alt) */}
      <h2
        id="kenalan-title"
        className="absolute top-[-4%] left-[12%] w-[76%] md:top-[-7.83%] md:left-[31.8%] md:w-[36.5%]"
      >
        <PixelImage image={img.judul} alt={kenalan.title} className="h-auto w-full" />
      </h2>

      {/* Bubble percakapan */}
      {kenalan.bubbles.map((text, i) => (
        <div
          key={i}
          className={`@container absolute aspect-[345/107] w-[62%] md:w-[25.3%] ${BUBBLE_POS[i]}`}
        >
          <PixelImage image={img.bubble} className="absolute inset-0 size-full" />
          {text ? (
            <p className="absolute inset-x-[7%] top-[12%] bottom-[30%] flex items-center justify-center text-center font-retro text-[5.6cqw] leading-[1.15] text-[#111]">
              {text}
            </p>
          ) : null}
        </div>
      ))}
    </section>
  );
}
