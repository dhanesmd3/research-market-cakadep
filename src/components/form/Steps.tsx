"use client";

import type { CSSProperties, Ref } from "react";
import { site } from "@/content/site";
import type { FieldErrors, FormDraft } from "@/lib/schema";
import { ANGKATAN, FAKULTAS, ISU_SOSIAL, JENIS_KEGIATAN, MEDIA_INFORMASI, PROKER } from "@/lib/schema";
import { CheckboxGroup } from "./CheckboxGroup";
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

/** Gaya pertanyaan per urutan di halaman: pertama putih (di langit), kedua biru (di atas awan). */
const QUESTION_STYLES = [
  {
    heading: { color: "#fff", ...headingWhite },
    text: "text-white text-outline [--oc:var(--color-form-text-shadow)]",
    /** Catatan "(boleh memilih…)" kuning di pertanyaan putih, seperti mockup 4c. */
    note: "text-form-selected",
    track: "#ffffff",
  },
  {
    heading: { color: "var(--color-form-blue)" },
    text: "text-form-blue",
    note: "",
    track: "var(--color-form-track-2)",
  },
] as const;

type QuestionText = { heading: string; text: string; note?: string };

/** Ukuran teks pertanyaan (satuan kanvas). `small` untuk pertanyaan panjang (4e), seperti mockup. */
const TEXT_SIZE = { normal: { font: 29, line: 27 }, small: { font: 24, line: 26 } } as const;
type TextSize = keyof typeof TEXT_SIZE;

/** Judul bernomor + teks pertanyaan. Pakai <span> blok supaya bisa ditaruh di dalam <legend>. */
function QuestionHeader({ q, index, textWidth = 574, size = "normal" }: { q: QuestionText; index: number; textWidth?: number; size?: TextSize }) {
  const t = TEXT_SIZE[size];
  const style = QUESTION_STYLES[index % QUESTION_STYLES.length];
  return (
    <>
      <span className="block font-brick leading-[1.1]" style={{ ...style.heading, fontSize: r(29), marginLeft: r(-5) }}>
        {q.heading}
      </span>
      <span
        className={`block font-retro lg:text-justify ${style.text}`}
        style={{ fontSize: r(t.font), lineHeight: r(t.line), marginTop: r(8), marginLeft: r(52), maxWidth: r(textWidth), "--ow": r(1.5) } as CSSProperties}
      >
        {q.text}
        {q.note ? <span className={style.note}> {q.note}</span> : null}
      </span>
    </>
  );
}

type SliderKey = "pentingSosmas" | "tertarikSosmas" | "tahuSosmas" | "relevanSosmas";
type SliderQ = QuestionText & { id: SliderKey; minLabel: string; maxLabel: string };

/** Satu pertanyaan skala 1–5 (4b, 4d, 4e). */
function SliderQuestion({
  q,
  index,
  hint,
  sliderTop,
  textWidth,
  size,
  draft,
  errors,
  update,
}: Omit<StepProps, "headingRef"> & { q: SliderQ; index: number; hint?: string; sliderTop: number; textWidth?: number; size?: TextSize }) {
  const style = QUESTION_STYLES[index % QUESTION_STYLES.length];
  return (
    <>
      <p>
        <QuestionHeader q={q} index={index} textWidth={textWidth} size={size} />
      </p>
      {hint ? (
        <p className="text-center font-retro leading-none text-black" style={{ fontSize: r(14), marginTop: r(6), maxWidth: r(700) }}>
          {hint}
        </p>
      ) : null}
      <div style={{ marginTop: r(sliderTop), marginLeft: r(33) }}>
        <ScaleSlider
          id={`form-${q.id}`}
          label={`${q.heading} ${q.text}`}
          minLabel={q.minLabel}
          maxLabel={q.maxLabel}
          value={draft[q.id]}
          onChange={(v) => update(q.id, v)}
          trackColor={style.track}
          error={errors[q.id]}
        />
      </div>
    </>
  );
}

/** Judul halaman untuk pembaca layar; difokus saat pindah halaman. */
function PageHeading({ headingRef, step }: Pick<StepProps, "headingRef"> & { step: number }) {
  return (
    <h3 ref={headingRef} tabIndex={-1} className="sr-only">
      {form.steps[step].label}
    </h3>
  );
}

/** 4b: Opinimu (skala) */
export function StepOpinimu({ headingRef, ...rest }: StepProps) {
  const { hint, questions } = form.opinimu;
  return (
    <div>
      <PageHeading headingRef={headingRef} step={1} />
      {questions.map((q, i) => (
        <div key={q.id} style={{ marginTop: i === 0 ? r(6) : r(14) }}>
          <SliderQuestion q={q} index={i} hint={i === 0 ? hint : undefined} sliderTop={i === 0 ? 16 : 8} {...rest} />
        </div>
      ))}
    </div>
  );
}

/** 4c: Opinimu lanjutan (pilihan ganda) */
export function StepOpinimuLanjutan({ draft, errors, update, headingRef }: StepProps) {
  const [jenis, isu] = form.opinimuLanjutan.questions;
  return (
    <div>
      <PageHeading headingRef={headingRef} step={1} />

      <div style={{ marginTop: r(6) }}>
        <CheckboxGroup
          name={jenis.id}
          legend={<QuestionHeader q={jenis} index={0} />}
          options={JENIS_KEGIATAN}
          value={draft.jenisKegiatan}
          onChange={(v) => update("jenisKegiatan", v)}
          error={errors.jenisKegiatan}
          layout="flow"
          spacing={{ top: 22, left: 10, maxWidth: 560 }}
        />
      </div>

      <div style={{ marginTop: r(28) }}>
        <CheckboxGroup
          name={isu.id}
          legend={<QuestionHeader q={isu} index={1} />}
          options={ISU_SOSIAL}
          value={draft.isuSosial}
          onChange={(v) => update("isuSosial", v)}
          error={errors.isuSosial}
          layout={3}
          colWidth={205}
          spacing={{ top: 22, left: 9, rowGap: 33 }}
        />
      </div>
    </div>
  );
}

/** 4d: Tentang Sosmas */
export function StepTentangSosmas({ headingRef, ...rest }: StepProps) {
  const { tahu, proker } = form.tentangSosmas;
  const { draft, errors, update } = rest;
  return (
    <div>
      <PageHeading headingRef={headingRef} step={2} />

      <div style={{ marginTop: r(6) }}>
        <SliderQuestion q={tahu} index={0} sliderTop={18} {...rest} />
      </div>

      <div style={{ marginTop: r(14) }}>
        <CheckboxGroup
          name={proker.id}
          legend={<QuestionHeader q={proker} index={1} textWidth={640} />}
          options={PROKER}
          value={draft.prokerDiketahui}
          onChange={(v) => update("prokerDiketahui", v)}
          error={errors.prokerDiketahui}
          layout={2}
          colWidth={284}
          spacing={{ top: 24, left: 54, rowGap: 26 }}
        />
      </div>
    </div>
  );
}

/** 4e: Tentang Sosmas lanjutan (halaman terakhir) */
export function StepTentangSosmasLanjutan({ headingRef, ...rest }: StepProps) {
  const { relevan, media } = form.tentangSosmasLanjutan;
  const { draft, errors, update } = rest;
  return (
    <div>
      <PageHeading headingRef={headingRef} step={2} />

      <div style={{ marginTop: r(6) }}>
        <SliderQuestion q={relevan} index={0} sliderTop={18} textWidth={640} size="small" {...rest} />
      </div>

      <div style={{ marginTop: r(4) }}>
        <CheckboxGroup
          name={media.id}
          legend={<QuestionHeader q={media} index={1} textWidth={660} size="small" />}
          options={MEDIA_INFORMASI}
          value={draft.mediaInformasi}
          onChange={(v) => update("mediaInformasi", v)}
          error={errors.mediaInformasi}
          layout="flow"
          // 3 opsi di baris pertama, 2 di baris kedua (rata tengah), seperti mockup 4e.
          spacing={{ top: 16, left: 25, maxWidth: 560, rowGap: 20, columnGap: 80 }}
        />
      </div>
    </div>
  );
}

/** Layar setelah jawaban terkirim (desain belum ada, copy sementara di site.ts). */
export function StepSelesai({ headingRef }: Pick<StepProps, "headingRef">) {
  const { title, body } = form.selesai;
  return (
    <div className="flex flex-col items-center justify-center text-center lg:h-full" style={{ minHeight: r(460), gap: r(18) }}>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="font-brick leading-none text-white outline-none"
        style={{ ...headingWhite, fontSize: r(56) }}
      >
        {title}
      </h3>
      <p
        className="font-retro text-white text-outline [--oc:var(--color-form-text-shadow)]"
        style={{ fontSize: r(26), lineHeight: r(32), maxWidth: r(560), "--ow": r(1.5) } as CSSProperties}
      >
        {body}
      </p>
    </div>
  );
}
