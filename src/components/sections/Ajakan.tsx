import { site } from "@/content/site";
import { Deco, PixelImage } from "@/components/ui/PixelImage";
import { Sparkle } from "@/components/ui/Sparkle";
import { cssVars } from "@/lib/css-vars";
import { AjakanActions } from "./AjakanActions";

const { ajakan } = site;
const img = ajakan.images;

/**
 * Animasi muncul saat judul masuk layar (globals.css): huruf "SIAPKAH KALIAN"
 * pop satu per satu seperti "HALO," di hero, lalu "MEMBANTU KAMI?" menyusul.
 */
const BURST_STEP_S = 0.08;
const TITLE_LETTERS = ajakan.titleLines.join("").length;
const burstDelay = (i: number) => cssVars({ "--delay": `${i * BURST_STEP_S}s` });
const subtitleDelay = cssVars({ "--delay": `${TITLE_LETTERS * BURST_STEP_S + 0.25}s` });

/**
 * Section 3. Acuan: docs/mockup/section-3-ajakan.png & docs/mockup/halaman-penuh.png
 *
 * - md ke atas: kanvas rasio mockup (1366 × 704), posisi dalam persen.
 * - HP: judul → tombol → kaca pembesar (lebih besar supaya teksnya terbaca).
 * Kaca pembesar sengaja keluar batas: bunganya menimpa section 2, gagangnya
 * menimpa jendela Paint di section 4 (seperti mockup).
 */
export function Ajakan() {
  return (
    <section
      id="ajakan"
      aria-labelledby="ajakan-title"
      className="@container relative z-20 aspect-[9/19] w-full bg-ajakan-sky md:aspect-[1366/704]"
    >
      {/*
        Latar: kotak-kotak biru di kanan bawah. Acuan posisi:
        docs/mockup/section-3-latar-lengkap.png, skala 1:1 dan digeser 37 px ke kiri,
        jadi kotak-kotaknya terpotong pas di tepi kanan (tanpa celah).
      */}
      <Deco
        image={img.latar}
        className="right-[-7.7%] bottom-0 w-[200%] max-w-none md:right-auto md:left-[-2.71%] md:w-[110.03%]"
      />

      {/* Awan di batas atas, menyambung dari langit malam section 2. Ada jarak di tengah. */}
      <Deco image={img.awanKiri} className="top-0 left-[-1.54%] w-[45.39%] max-w-none" />
      <Deco image={img.awanKanan} className="top-[0.28%] left-[59.96%] w-[45.39%] max-w-none" />

      {/* Judul */}
      <div className="absolute top-[7%] left-0 w-full text-center md:top-[11.1%] md:left-[49.4%] md:w-auto md:text-left">
        <h2 id="ajakan-title" data-reveal className="font-brick leading-none font-normal">
          {/* Huruf dipecah supaya bisa pop satu per satu; pembaca layar membaca teks utuh. */}
          <span aria-hidden>
            {ajakan.titleLines.map((line, li) => {
              const offset = ajakan.titleLines.slice(0, li).join("").length;
              return (
                <span
                  key={line}
                  className="block text-[15cqw] text-white [-webkit-text-stroke:0.2em_var(--color-ajakan-title-stroke)] [paint-order:stroke_fill] md:text-[6.7cqw] md:leading-[1.25]"
                >
                  {Array.from(line).map((char, ci) => (
                    <span
                      key={ci}
                      style={burstDelay(offset + ci)}
                      className="reveal-burst inline-block"
                    >
                      {char}
                    </span>
                  ))}
                </span>
              );
            })}
            <span
              style={subtitleDelay}
              className="reveal-fade mt-[2cqw] block text-[7.4cqw] text-ajakan-blue md:mt-[0.6cqw] md:ml-[1.5cqw] md:text-[3.11cqw]"
            >
              {ajakan.subtitle}
            </span>
          </span>
          <span className="sr-only">
            {[...ajakan.titleLines, ajakan.subtitle].join(" ")}
          </span>
        </h2>
      </div>

      {/* Kilau di samping judul */}
      <Sparkle className="absolute top-[13%] right-[6%] w-[7%] motion-safe:animate-pulse md:top-[29%] md:right-auto md:left-[80%] md:w-[5%]" />
      <Sparkle className="absolute top-[5%] left-[8%] w-[5%] md:top-[40%] md:left-[85.5%] md:w-[4.3%]" />

      {/* Tombol YES / NO */}
      <div className="absolute top-[31%] left-[6%] z-10 w-[88%] md:top-[62.2%] md:left-[49.5%] md:w-[39.2%]">
        <AjakanActions />
      </div>

      {/* Kaca pembesar + teks di lensanya. Animasi: geser dari kiri sambil fade in saat masuk layar. */}
      <div
        data-reveal
        className="@container reveal-pan pointer-events-none absolute top-[43%] left-[-22%] aspect-[905/1114] w-[120%] md:top-[-17.9%] md:left-[-15.08%] md:w-[64.27%]"
      >
        <PixelImage image={img.kacaPembesar} className="absolute inset-0 size-full" />
        {/* data-dodge-avoid: tombol NO yang kabur tidak boleh menutupi teks ini. */}
        <p
          data-dodge-avoid
          className="absolute top-[44%] left-[59%] w-[44%] -translate-x-1/2 -translate-y-1/2 rotate-[18deg] text-center font-retro text-[2.9cqw] leading-[1.3] tracking-[0.04em] text-white text-outline [--oc:#0a3d7a] [--ow:0.22cqw] md:w-[40%] md:text-[2.75cqw]"
        >
          {ajakan.lensText}
        </p>
      </div>
    </section>
  );
}
