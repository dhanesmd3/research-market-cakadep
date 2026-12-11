"use client";

import type { CSSProperties, Ref } from "react";
import { site } from "@/content/site";
import type { FieldErrors, FormDraft } from "@/lib/schema";
import { ANGKATAN, FAKULTAS } from "@/lib/schema";
import { ChoiceChips, FieldError } from "./ChoiceChips";
import { ScaleSlider } from "./ScaleSlider";
import { r } from "./units";

const { form } = site;

export type StepProps = {
  draft: FormDraft;
  errors: FieldErrors;
  update: <K extends keyof FormDraft>(key: K, value: FormDraft[K]) => void;
  /** Judul langkah (untuk fokus pembaca layar saat pindah langkah). */
  headingRef: Ref<HTMLHeadingElement>;
};

const headingWhite: CSSProperties = {
  textShadow: `${r(2.5)} ${r(2.5)} 0 var(--color-form-shadow)`,
};

/** 4a: Tentang kamu */
export function StepTentangKamu({ draft, errors, update, headingRef }: StepProps) {
  const { nama, fakultas, angkatan } = form.tentangKamu;
  return (
    <div>
      <h3 ref={headingRef} tabIndex={-1} className="sr-only">
        {form.steps[0].label}
      </h3>

      {/* 01. Nama */}
      <label htmlFor="form-nama" className="block font-brick leading-none text-white" style={{ ...headingWhite, fontSize: r(25) }}>
        {nama.label}
      </label>
      <div style={{ marginTop: r(22), marginLeft: r(23), maxWidth: r(437) }}>
        <input
          id="form-nama"
          name="nama"
          type="text"
          autoComplete="name"
          maxLength={nama.maxLength}
          value={draft.nama}
          onChange={(e) => update("nama", e.target.value)}
          aria-invalid={errors.nama ? true : undefined}
          aria-describedby={errors.nama ? "form-nama-error" : undefined}
          className="block w-full border-0 border-b-solid border-white bg-transparent font-retro text-white caret-white outline-none focus-visible:border-form-selected"
          style={{ height: r(45), borderBottomWidth: r(3), fontSize: r(24), paddingInline: r(4) }}
        />
      </div>
      <FieldError id="form-nama-error" message={errors.nama} />

      {/* 02. Fakultas */}
      <div style={{ marginTop: r(3) }}>
        <ChoiceChips
          name="fakultas"
          legend={fakultas.label}
          options={FAKULTAS}
          images={fakultas.images}
          value={draft.fakultas}
          onChange={(v) => update("fakultas", v)}
          error={errors.fakultas}
          variant="chip"
        />
      </div>

      {/* 03. Angkatan */}
      <div style={{ marginTop: r(9) }}>
        <ChoiceChips
          name="angkatan"
          legend={angkatan.label}
          options={ANGKATAN}
          value={draft.angkatan}
          onChange={(v) => update("angkatan", v)}
          error={errors.angkatan}
          variant="box"
        />
      </div>
    </div>
  );
}

/** Gaya tiap pertanyaan di 4b (Q1 putih di langit, Q2 biru di atas awan). */
const QUESTION_STYLES = [
  {
    heading: { color: "#fff", ...headingWhite },
    text: "text-white text-outline [--oc:var(--color-form-text-shadow)]",
    track: "#ffffff",
  },
  {
    heading: { color: "var(--color-form-blue)" },
    text: "text-form-blue",
    track: "var(--color-form-track-2)",
  },
] as const;

/** 4b: Opinimu */
export function StepOpinimu({ draft, errors, update, headingRef }: StepProps) {
  const { hint, questions } = form.opinimu;
  return (
    <div>
      <h3 ref={headingRef} tabIndex={-1} className="sr-only">
        {form.steps[1].label}
      </h3>

      {questions.map((q, i) => {
        const style = QUESTION_STYLES[i % QUESTION_STYLES.length];
        const key = q.id;
        return (
          <div key={q.id} style={{ marginTop: i === 0 ? r(6) : r(14) }}>
            <p className="font-brick leading-[1.1]" style={{ ...style.heading, fontSize: r(29), marginLeft: r(-5) }}>
              {q.heading}
            </p>
            <p
              className={`font-retro lg:text-justify ${style.text}`}
              style={{ fontSize: r(29), lineHeight: r(27), marginTop: r(8), marginLeft: r(52), maxWidth: r(574), "--ow": r(1.5) } as CSSProperties}
            >
              {q.text}
            </p>
            {i === 0 ? (
              <p className="text-center font-retro leading-none text-black" style={{ fontSize: r(14), marginTop: r(6), maxWidth: r(700) }}>
                {hint}
              </p>
            ) : null}
            <div style={{ marginTop: i === 0 ? r(16) : r(8), marginLeft: r(33) }}>
              <ScaleSlider
                id={`form-${key}`}
                label={`${q.heading} ${q.text}`}
                minLabel={q.minLabel}
                maxLabel={q.maxLabel}
                value={draft[key]}
                onChange={(v) => update(key, v)}
                trackColor={style.track}
                error={errors[key]}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** 4c: Tentang sosmas. Menunggu desain dari client. */
export function StepTentangSosmas({ headingRef }: Pick<StepProps, "headingRef">) {
  return (
    <div className="flex min-h-[inherit] items-center justify-center text-center" style={{ minHeight: r(500) }}>
      <h3 ref={headingRef} tabIndex={-1} className="font-retro text-white text-outline [--oc:var(--color-form-shadow)]" style={{ fontSize: r(26), "--ow": r(2) } as CSSProperties}>
        {form.tentangSosmas.placeholder}
      </h3>
    </div>
  );
}
