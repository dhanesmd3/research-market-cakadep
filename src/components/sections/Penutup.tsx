import { site } from "@/content/site";
import { Deco, PixelImage } from "@/components/ui/PixelImage";

const { penutup } = site;
const img = penutup.images;

/** Strip tanah yang diulang ke samping (background, supaya selalu penuh selebar layar). */
function Strip({ src, className }: { src: string; className: string }) {
  return (
    <div
      aria-hidden
      className={`pixelated absolute inset-x-0 bg-repeat-x ${className}`}
      style={{ backgroundImage: `url("${src}")` }}
    />
  );
}

/**
 * Section 5, penutup. Acuan: docs/mockup/section-5-penutup.png
 *
 * - md ke atas: kanvas rasio mockup (1366 × 655), posisi dalam persen.
 * - HP: komputer selebar layar supaya teks layar tetap terbaca; bunga, kilau kiri &
 *   bintang kanan disembunyikan supaya tidak bertumpuk.
 * Komputer sengaja terpotong di bawah (keyboard) dan bintangnya menjorok ke atas,
 * menimpa jendela form. Bagian yang keluar dipotong oleh overflow-clip di <main>.
 */
export function Penutup() {
  const { contact, kredit } = penutup;
  const contactImage = (
    <PixelImage
      image={img.contact}
      alt={contact.href ? "" : contact.label}
      className="h-auto w-full"
    />
  );

  return (
    <section
      id="penutup"
      aria-labelledby="penutup-title"
      className="relative z-10 aspect-[360/300] w-full bg-ajakan-sky md:aspect-[1366/655]"
    >
      {/* Kilau warna-warni */}
      <Deco
        image={site.kenalan.images.bintangWarna}
        className="hidden md:top-[30%] md:block md:left-[0.5%] md:w-[11%]"
      />
      <Deco
        image={site.kenalan.images.bintangWarna}
        className="top-[-6%] right-[1%] w-[20%] -scale-x-100 md:top-[-7%] md:right-[-1%] md:w-[11%]"
      />

      {/* Pohon (di belakang komputer) & bintang kanan */}
      <Deco
        image={img.pohon}
        className="right-[-24%] bottom-[8%] w-[50%] md:top-[10.5%] md:right-auto md:bottom-auto md:left-[59.3%] md:w-[34.7%]"
      />
      <Deco
        image={img.bintang}
        className="hidden rotate-[-28deg] md:top-[33%] md:block md:right-[-11.5%] md:w-[20.5%]"
      />

      {/* Tanah: bunga di belakang rumput, rumput di atas batu */}
      <Deco
        image={img.bunga}
        className="hidden md:top-[58.4%] md:block md:bottom-auto md:left-[7.3%] md:w-[4.9%]"
      />
      <Deco
        image={img.rumput}
        className="bottom-[8%] left-0 w-[45%] md:top-[80.1%] md:bottom-auto md:w-[33.1%]"
      />
      <Strip
        src={img.batu.src}
        className="bottom-0 h-[9%] bg-[length:auto_100%] md:top-[88.8%] md:bottom-auto md:h-[12.4%]"
      />

      {/* Komputer + isi layar + tombol. Posisi isi relatif terhadap gambar komputer. */}
      <div className="@container absolute top-[10%] left-[-8%] aspect-[1011/845] w-full md:top-[-4.7%] md:left-[3.6%] md:w-[73.3%]">
        <PixelImage image={img.komputer} className="absolute inset-0 h-auto w-full" />

        <div className="absolute top-[17.8%] left-[31.7%] flex h-[40.8%] w-[48.5%] flex-col items-center justify-center gap-[1.6cqw] text-center font-retro text-black">
          <h2 id="penutup-title" className="text-[6.4cqw] leading-none">
            {penutup.title}
          </h2>
          <p className="text-[3.6cqw] leading-[1.15]">
            {penutup.body.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <p className="mt-[1cqw] text-[3.6cqw] leading-[1.15]">
            {penutup.salam.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>

        {/* Tombol CONTACT US menimpa tombol yang sudah tergambar di komputer. */}
        <div className="absolute top-[58.9%] left-[59.2%] w-[24.6%]">
          {contact.href ? (
            <a
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={contact.label}
              className="block transition-[filter] duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
            >
              {contactImage}
            </a>
          ) : (
            contactImage
          )}
        </div>
      </div>

      {/* Kelinci di depan komputer (di HP keduanya bertumpuk) */}
      <Deco
        image={img.kelinci}
        className="right-[2%] bottom-[7%] w-[20%] md:top-[65.6%] md:right-auto md:bottom-auto md:left-[70.2%] md:w-[10.4%]"
      />

      {/* Atribusi font (wajib, CC BY 3.0) */}
      <p className="absolute right-[2%] bottom-[1.5%] font-retro text-[2.6vw] text-white [text-shadow:0.1em_0.1em_0_#1d2340] md:bottom-[2%] md:text-[max(10px,0.75vw)]">
        <a href={kredit.fontHref} target="_blank" rel="noopener noreferrer" className="underline">
          {kredit.text}
        </a>{" "}
        <a href={kredit.licenseHref} target="_blank" rel="noopener noreferrer license" className="underline">
          {kredit.license}
        </a>
      </p>
    </section>
  );
}
