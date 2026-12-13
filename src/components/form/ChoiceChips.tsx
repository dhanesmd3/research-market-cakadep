import type { CSSProperties } from "react";
import type { PixelImage as PixelImageData } from "@/content/site";
import { PixelImage } from "@/components/ui/PixelImage";
import { r } from "./units";

/** Rasio tombol fakultas dari desain (126 × 43,5 px). Tombol CSS cadangan ikut rasio ini. */
const CHIP_ASPECT = "aspect-[126/43.5]";

/** Warna chip per fakultas: [isi, garis atas (terang), garis bawah (gelap)]. Dari mockup. */
const CHIP_COLORS: Record<string, readonly [string, string, string]> = {
  FK: ["#07aa1d", "#a2f255", "#2b7735"],
  FH: ["#d31409", "#ff5349", "#950900"],
  FT: ["#008cf5", "#6fcff1", "#12449a"],
  FEB: ["#cfcfcf", "#e6e6e6", "#898989"],
  FISIP: ["#ff9100", "#ffc228", "#c87507"],
  FPSI: ["#70d1f5", "#b4ebff", "#1fa3c8"],
  FKM: ["#9c7beb", "#b494ff", "#522db3"],
  FIB: ["#e9e9e9", "#ffffff", "#c9c9c9"],
  FIK: ["#0072db", "#00e6ff", "#00e6ff"],
  FASILKOM: ["#d31409", "#0045ff", "#950a01"],
  FMIPA: ["#1d381e", "#0045ff", "#1d381e"],
  FF: ["#0045ff", "#007eff", "#079943"],
  VOKASI: ["#ff9100", "#07aa1d", "#0045ff"],
  FKG: ["#10d000", "#a2f255", "#f3fcf2"],
  FIA: ["#d31409", "#ff5349", "#522db3"],
};
const FALLBACK = ["#8a8a8a", "#c4c4c4", "#5a5a5a"] as const;

/** Label yang panjang dikecilkan supaya muat di chip (seperti FASILKOM di mockup). */
const chipFontSize = (label: string) => (label.length > 6 ? 20 : 28);

type Props<T extends string> = {
  name: string;
  legend: string;
  options: readonly T[];
  value: T | null;
  onChange: (value: T) => void;
  error?: string;
  /** "chip" = pil warna-warni (fakultas), "box" = kotak putih (angkatan). */
  variant: "chip" | "box";
  /** Gambar tombol per opsi (varian chip). Opsi tanpa gambar memakai tombol CSS. */
  images?: Partial<Record<string, PixelImageData>>;
};

/**
 * Pilihan tunggal berbentuk chip/kotak. Di baliknya radio button asli, jadi
 * bisa dipakai dengan keyboard (Tab lalu panah) dan dibaca pembaca layar.
 */
export function ChoiceChips<T extends string>({ name, legend, options, value, onChange, error, variant, images }: Props<T>) {
  const errorId = `form-${name}-error`;
  const isChip = variant === "chip";

  return (
    <fieldset aria-describedby={error ? errorId : undefined} aria-invalid={error ? true : undefined}>
      <legend className="font-brick leading-none text-white" style={{ fontSize: r(25), textShadow: `${r(2.5)} ${r(2.5)} 0 var(--color-form-shadow)` }}>
        {legend}
      </legend>

      <div
        className={`group grid ${isChip ? "grid-cols-3 sm:grid-cols-4 lg:w-max lg:grid-cols-[repeat(4,var(--cw))]" : "grid-cols-4 lg:w-max lg:grid-cols-[repeat(4,var(--cw))]"}`}
        style={
          isChip
            ? ({ "--cw": r(123), marginTop: r(14), marginLeft: r(10), columnGap: r(15), rowGap: r(9.3) } as CSSProperties)
            : ({ "--cw": r(165), marginTop: r(19), marginLeft: r(3), columnGap: r(12) } as CSSProperties)
        }
      >
        {options.map((option, i) => {
          const checked = value === option;
          const [fill, top, bottom] = CHIP_COLORS[option] ?? FALLBACK;
          const chipImage = images?.[option];
          return (
            <label
              key={option}
              className="relative block cursor-pointer transition-[translate,opacity,filter] duration-150 group-has-checked:opacity-60 has-checked:-translate-y-[2px] has-checked:opacity-100 has-checked:[filter:drop-shadow(2px_0_0_#ffe14d)_drop-shadow(-2px_0_0_#ffe14d)_drop-shadow(0_2px_0_#ffe14d)_drop-shadow(0_-2px_0_#ffe14d)] has-focus-visible:[filter:drop-shadow(2px_0_0_#fff)_drop-shadow(-2px_0_0_#fff)_drop-shadow(0_2px_0_#fff)_drop-shadow(0_-2px_0_#fff)] hover:opacity-100 motion-reduce:transition-none"
            >
              <input
                type="radio"
                id={`form-${name}-${i}`}
                name={name}
                value={option}
                checked={checked}
                onChange={() => onChange(option)}
                className="peer sr-only"
              />
              {isChip && chipImage ? (
                // Gambar sudah berisi nama fakultas; alt jadi nama aksesibel radio-nya.
                // Gambarnya halus (bukan pixel murni), jadi tidak pakai nearest-neighbor.
                <PixelImage image={chipImage} alt={option} className={`block h-auto w-full ${CHIP_ASPECT} [image-rendering:auto]!`} />
              ) : isChip ? (
                <span
                  className={`pixel-pill block bg-[#111] ${CHIP_ASPECT}`}
                  style={{ "--u": r(2.4), padding: r(2.4) } as CSSProperties}
                >
                  <span
                    className="pixel-pill flex h-full items-center justify-center"
                    style={{ "--u": r(2), background: `linear-gradient(${top} 0 50%, ${bottom} 50% 100%)`, padding: `${r(3)} ${r(3)} ${r(4)}` } as CSSProperties}
                  >
                    <span
                      className="pixel-pill flex size-full items-center justify-center font-retro leading-none text-white"
                      style={{ "--u": r(1.6), background: fill, fontSize: r(chipFontSize(option)), textShadow: `${r(2)} ${r(2)} 0 #0b2a66` } as CSSProperties}
                    >
                      {option}
                    </span>
                  </span>
                </span>
              ) : (
                <span
                  className="pixel-box relative flex items-center justify-center font-brick text-[calc(var(--r)*19)] leading-none text-black sm:text-[calc(var(--r)*29)]"
                  style={{ "--bw": r(9), height: r(60) } as CSSProperties}
                >
                  {/* Isi kuning saat dipilih (di dalam bingkai putih) */}
                  <span aria-hidden className={`absolute inset-0 bg-form-selected transition-opacity ${checked ? "opacity-100" : "opacity-0"}`} />
                  <span className="relative">{option}</span>
                </span>
              )}
            </label>
          );
        })}
      </div>

      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

/** Pesan error kecil di bawah field. Ruangnya selalu ada supaya layout tidak lompat. */
export function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <p
      id={id}
      className="flex items-center font-retro leading-none text-form-error text-outline [--oc:#06327d]"
      style={{ height: r(22), fontSize: r(17), paddingLeft: r(12), "--ow": r(1.5) } as CSSProperties}
    >
      {message ?? ""}
    </p>
  );
}
