"use client";

import type { CSSProperties } from "react";
import { FieldError } from "./ChoiceChips";
import { r } from "./units";

type Props = {
  id: string;
  /** Teks pertanyaan, jadi label untuk pembaca layar. */
  label: string;
  minLabel: string;
  maxLabel: string;
  /** null = belum disentuh. Berlian tetap tampil di angka 1 seperti desain. */
  value: number | null;
  onChange: (value: number) => void;
  /** Warna garis & titik. */
  trackColor: string;
  error?: string;
};

const STEPS = [1, 2, 3, 4, 5] as const;
const THUMB_W = 65;
const THUMB_H = 51;

/**
 * Skala 1–5: geser berlian di atas garis bertitik. Di baliknya <input type="range">
 * asli, jadi bisa digeser dengan mouse, sentuhan, atau tombol panah.
 * Klik angka di bawah titik juga memilih nilai itu.
 */
export function ScaleSlider({ id, label, minLabel, maxLabel, value, onChange, trackColor, error }: Props) {
  const errorId = `${id}-error`;
  const current = value ?? 1;
  // Titik ke-i berada tepat di bawah pusat berlian saat nilainya i.
  const dotLeft = (i: number) => `calc(${r(THUMB_W / 2)} + (100% - ${r(THUMB_W)}) * ${i / 4})`;

  return (
    <div className="w-full lg:w-auto" style={{ maxWidth: r(639) } as CSSProperties}>
      <div className="relative" style={{ height: r(THUMB_H) }}>
        {/* Garis */}
        <span
          aria-hidden
          className="absolute top-1/2 -translate-y-1/2"
          style={{ left: r(THUMB_W / 2), right: r(THUMB_W / 2), height: r(6), background: trackColor }}
        />
        {/* Titik 1–5 */}
        {STEPS.map((n, i) => (
          <span
            key={n}
            aria-hidden
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ left: dotLeft(i), width: r(28), height: r(28), background: trackColor }}
          />
        ))}
        <input
          id={id}
          type="range"
          min={1}
          max={5}
          step={1}
          value={current}
          aria-label={label}
          aria-valuetext={value === null ? "Belum dipilih" : `${value} dari 5`}
          aria-describedby={`${id}-labels${error ? ` ${errorId}` : ""}`}
          aria-invalid={error ? true : undefined}
          // Sentuhan pertama (termasuk klik di angka 1) sudah dihitung sebagai jawaban.
          onPointerDown={() => value === null && onChange(current)}
          onKeyDown={(e) => {
            if (value === null && ["ArrowLeft", "ArrowDown", "Home", "PageDown"].includes(e.key)) onChange(1);
          }}
          onChange={(e) => onChange(Number(e.target.value))}
          className="scale-range absolute inset-0 m-0 size-full"
          style={{ "--thumb-w": r(THUMB_W), "--thumb-h": r(THUMB_H) } as CSSProperties}
        />
      </div>

      {/* Angka di bawah titik */}
      <div className="relative" style={{ height: r(27), marginTop: r(14) }} aria-hidden>
        {STEPS.map((n, i) => (
          <button
            key={n}
            type="button"
            tabIndex={-1}
            onClick={() => onChange(n)}
            className="absolute top-0 -translate-x-1/2 cursor-pointer font-brick leading-none text-black"
            style={{ left: dotLeft(i), fontSize: r(27) }}
          >
            {n}
          </button>
        ))}
      </div>

      {/* Keterangan ujung */}
      <div id={`${id}-labels`} className="relative font-retro leading-[1.15] text-black" style={{ height: r(38), marginTop: r(11), fontSize: r(15) }}>
        <span className="absolute top-0 w-[30%] -translate-x-1/2 text-center" style={{ left: dotLeft(0), maxWidth: r(140) }}>
          {minLabel}
        </span>
        <span className="absolute top-0 w-[34%] -translate-x-1/2 text-center" style={{ left: dotLeft(4), maxWidth: r(170) }}>
          {maxLabel}
        </span>
      </div>

      <FieldError id={errorId} message={error} />
    </div>
  );
}
