"use client";

import type { CSSProperties, ReactNode } from "react";
import { FieldError } from "./ChoiceChips";
import { r } from "./units";

type Props<T extends string> = {
  name: string;
  /** Judul + teks pertanyaan (tampil, sekaligus jadi legend untuk pembaca layar). */
  legend: ReactNode;
  options: readonly T[];
  value: readonly T[];
  onChange: (value: T[]) => void;
  error?: string;
  /**
   * Tata letak opsi:
   * - "flow": baris mengalir dan rata tengah (4c no. 03)
   * - angka: grid dengan sejumlah kolom tetap (4c no. 04 = 3, 4d no. 02 = 2)
   */
  layout: "flow" | number;
  /** Lebar kolom grid (satuan kanvas), hanya untuk layout grid. */
  colWidth?: number;
  /** Jarak dari mockup (satuan kanvas): atas, kiri, lebar maks. (flow), jarak antarbaris, jarak antaropsi (flow). */
  spacing?: { top?: number; left?: number; maxWidth?: number; rowGap?: number; columnGap?: number };
};

/** Centang pixel ala Windows lama, grid 7 × 7. */
function CheckMark() {
  return (
    <svg viewBox="0 0 7 7" className="hidden size-[70%] group-has-checked:block" shapeRendering="crispEdges" aria-hidden>
      <path d="M6 0h1v2H6zM5 1h1v2H5zM4 2h1v2H4zM3 3h1v3H3zM2 4h1v2H2zM1 3h1v2H1zM0 2h1v2H0z" fill="#111" />
    </svg>
  );
}

/**
 * Pilihan ganda berbentuk kotak centang. Di baliknya checkbox asli, jadi bisa
 * dipakai dengan keyboard (Tab lalu Spasi) dan dibaca pembaca layar.
 */
export function CheckboxGroup<T extends string>({ name, legend, options, value, onChange, error, layout, colWidth = 200, spacing = {} }: Props<T>) {
  const errorId = `form-${name}-error`;
  const isGrid = layout !== "flow";

  function toggle(option: T, checked: boolean) {
    // Urutan jawaban mengikuti urutan opsi, bukan urutan klik.
    const next = options.filter((o) => (o === option ? checked : value.includes(o)));
    onChange(next);
  }

  return (
    <fieldset aria-describedby={error ? errorId : undefined} aria-invalid={error ? true : undefined}>
      <legend className="w-full">{legend}</legend>

      <div
        className={
          isGrid
            ? "grid grid-cols-2 sm:grid-cols-[repeat(var(--cols),minmax(0,1fr))] lg:grid-cols-[repeat(var(--cols),var(--cw))]"
            : "flex flex-wrap sm:justify-center"
        }
        style={
          {
            "--cols": isGrid ? layout : undefined,
            "--cw": r(colWidth),
            columnGap: r(isGrid ? 0 : (spacing.columnGap ?? 34)),
            rowGap: r(spacing.rowGap ?? 24),
            marginTop: r(spacing.top ?? 20),
            marginLeft: r(spacing.left ?? 0),
            maxWidth: spacing.maxWidth ? r(spacing.maxWidth) : undefined,
          } as CSSProperties
        }
      >
        {options.map((option, i) => (
          <label key={option} className="group flex cursor-pointer items-center" style={{ gap: r(9) }}>
            <input
              type="checkbox"
              id={`form-${name}-${i}`}
              name={name}
              value={option}
              checked={value.includes(option)}
              onChange={(e) => toggle(option, e.target.checked)}
              className="peer sr-only"
            />
            <span
              aria-hidden
              className="flex shrink-0 items-center justify-center border-solid border-[#1b1b1b] bg-white transition-transform group-hover:-translate-y-px group-has-checked:bg-form-selected group-has-focus-visible:outline-2 group-has-focus-visible:outline-offset-2 group-has-focus-visible:outline-white motion-reduce:transition-none"
              style={{ width: r(28), height: r(28), borderWidth: r(2.5), boxShadow: `inset ${r(2.5)} ${r(2.5)} 0 #9a9a9a` }}
            >
              <CheckMark />
            </span>
            <span className="font-retro leading-none text-black" style={{ fontSize: r(17) }}>
              {option}
            </span>
          </label>
        ))}
      </div>

      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}
