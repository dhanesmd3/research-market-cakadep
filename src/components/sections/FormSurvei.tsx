"use client";

import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { site } from "@/content/site";
import { PixelImage } from "@/components/ui/PixelImage";
import { emptyDraft, validateStep, type FieldErrors, type FormDraft } from "@/lib/schema";
import { NextArrow } from "@/components/form/NextArrow";
import { StepOpinimu, StepTentangKamu, StepTentangSosmas } from "@/components/form/Steps";
import { r } from "@/components/form/units";

const { form } = site;
const img = form.images;

/** Ukuran ikon & posisi (desktop) tiap langkah di sidebar, dari mockup. */
const STEP_LAYOUT = [
  { icon: "w-[13cqw] lg:w-[38.5cqw]", top: "lg:top-[9.2%]" },
  { icon: "w-[16cqw] lg:w-[47.2cqw]", top: "lg:top-[35.7%]" },
  { icon: "w-[13cqw] lg:w-[38.1cqw]", top: "lg:top-[67.4%]" },
] as const;

/** Field pertama tiap langkah, untuk difokus saat ada error. */
const FIELD_FOCUS: Record<keyof FormDraft, string> = {
  nama: "form-nama",
  fakultas: "form-fakultas-0",
  angkatan: "form-angkatan-0",
  pentingSosmas: "form-pentingSosmas",
  tertarikSosmas: "form-tertarikSosmas",
};

/**
 * Section 4: form bertahap di dalam jendela Paint.
 * Acuan: docs/mockup/section-4a-form-tentang-kamu.png, docs/mockup/section-4b-form-opinimu.png
 *
 * - lg ke atas: gambar jendela Paint asli, kanvas & sidebar ditumpuk di atasnya
 *   pada posisi persis mockup (1366 × 773, title bar tersembunyi).
 * - di bawah lg: jendela dibuat dengan CSS (menu → langkah → kanvas), isi kanvas
 *   mengalir ke bawah supaya terbaca di HP.
 *
 * Data belum dikirim ke mana pun: pengiriman ke Google Sheets dikerjakan di Fase 3.
 */
export function FormSurvei() {
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [draft, setDraft] = useState<FormDraft>(emptyDraft);
  const [errors, setErrors] = useState<FieldErrors>({});
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  function update<K extends keyof FormDraft>(key: K, value: FormDraft[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  }

  function goTo(next: number) {
    setErrors({});
    setStep(next);
    setMaxStep((m) => Math.max(m, next));
    // Bawa jendela ke layar dan umumkan langkah baru ke pembaca layar.
    const top = sectionRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) sectionRef.current?.scrollIntoView({ block: "start" });
    window.setTimeout(() => headingRef.current?.focus({ preventScroll: true }), 50);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateStep(step, draft);
    const keys = Object.keys(found) as (keyof FormDraft)[];
    if (keys.length > 0) {
      setErrors(found);
      document.getElementById(FIELD_FOCUS[keys[0]])?.focus();
      return;
    }
    if (step < form.steps.length - 1) goTo(step + 1);
  }

  const isLastStep = step === form.steps.length - 1;
  const nextScale = step === 1 ? 0.7 : 1;
  const dimmed = step !== 1; // 4a & 4c pakai lanskap redup, 4b terang (seperti mockup)

  return (
    <section
      id="form"
      ref={sectionRef}
      aria-labelledby="form-title"
      className="relative bg-ajakan-sky px-2 pt-[30vw] pb-6 md:pt-[16vw] lg:aspect-[1366/773] lg:overflow-hidden lg:bg-transparent lg:p-0"
    >
      <h2 id="form-title" className="sr-only">
        {form.srTitle}
      </h2>

      {/* Desktop: gambar jendela Paint asli, title bar disembunyikan di atas */}
      <PixelImage
        image={img.jendela}
        className="absolute top-[-7.245%] left-0 hidden w-[100.95%] max-w-none lg:block"
      />

      <div className="win-raised bg-win-face p-1 lg:contents">
        {/* HP: menu bar ala Paint */}
        <div className="flex gap-3 px-1.5 pb-1 font-sans text-[13px] text-black lg:hidden" aria-hidden>
          {form.menu.map((m) => (
            <span key={m}>
              <span className="underline">{m[0]}</span>
              {m.slice(1)}
            </span>
          ))}
        </div>

        {/* Langkah: strip di HP, sidebar kanan di desktop */}
        <nav
          aria-label="Langkah form"
          className="@container win-sunken bg-win-panel px-2 py-3 lg:absolute lg:top-[0.26%] lg:left-[78.11%] lg:h-[99.5%] lg:w-[18.45%] lg:bg-transparent lg:p-0 lg:shadow-none"
        >
          <ol className="grid grid-cols-3 gap-2 lg:block">
            {form.steps.map((s, i) => {
              const reachable = i <= maxStep;
              return (
                <li key={s.id} className={`lg:absolute lg:left-0 lg:w-full ${STEP_LAYOUT[i].top}`}>
                  <button
                    type="button"
                    disabled={!reachable}
                    aria-current={i === step ? "step" : undefined}
                    onClick={() => goTo(i)}
                    className="mx-auto flex w-full flex-col items-center gap-[2.5cqw] disabled:cursor-default lg:gap-[11cqw] enabled:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    <PixelImage image={s.icon} className={`h-auto ${STEP_LAYOUT[i].icon}`} />
                    <span className="max-w-[90%] text-center font-retro text-[3.6cqw] leading-[1.25] text-white [text-shadow:0.08em_0.08em_0_#7a7a7a] lg:text-[9.5cqw]">
                      {s.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Kanvas */}
        <div className="@container win-sunken relative mt-1 overflow-hidden bg-form-canvas lg:absolute lg:top-[8.15%] lg:left-[12.225%] lg:mt-0 lg:h-[84.09%] lg:w-[61.64%] lg:shadow-none">
          <PixelImage
            image={img.lanskap}
            className="absolute bottom-0 left-0 h-[34%] w-auto max-w-none lg:h-auto lg:w-[117.8%]"
          />
          {dimmed ? <div aria-hidden className="absolute inset-0 bg-form-dim" /> : null}

          <div
            className="relative [--r:0.78px] sm:[--r:0.95px] md:[--r:1.05px] lg:absolute lg:inset-0 lg:[--r:calc(100cqw/842)]"
            style={{ padding: `${r(25)} ${r(30)} ${r(24)} ${r(45)}` } as CSSProperties}
          >
            {/* Kilau dekoratif (posisi beda di 4a & 4b, seperti mockup) */}
            <PixelImage
              image={img.kilau}
              className={`absolute right-[calc(var(--r)*14)] lg:right-auto lg:left-[var(--kx)] ${step === 1 ? "hidden lg:block" : ""}`}
              style={{ "--kx": r(step === 1 ? 658 : 513), top: r(step === 1 ? 24 : 32), width: r(97) } as CSSProperties}
            />
            <PixelImage
              image={img.kilau}
              className="absolute hidden lg:block"
              style={{ left: r(step === 1 ? 754 : 761), top: r(step === 1 ? 387 : 377), width: r(97) }}
            />

            <form noValidate onSubmit={handleSubmit} className="relative lg:static">
              {step === 0 ? (
                <StepTentangKamu draft={draft} errors={errors} update={update} headingRef={headingRef} />
              ) : step === 1 ? (
                <StepOpinimu draft={draft} errors={errors} update={update} headingRef={headingRef} />
              ) : (
                <StepTentangSosmas headingRef={headingRef} />
              )}

              {/* Di mockup 4b panah NEXT lebih kecil supaya tidak menabrak caption skala. */}
              {!isLastStep ? (
                <div className="flex justify-end" style={{ marginTop: r(10) }}>
                  <button
                    type="submit"
                    className="group flex cursor-pointer items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:absolute"
                    style={{ gap: r(10 * nextScale), right: r(39), bottom: r(step === 1 ? 10 : 23) } as CSSProperties}
                  >
                    <span
                      className="font-retro leading-none text-white text-outline [--oc:#163f74]"
                      style={{ fontSize: r(31 * nextScale), "--ow": r(2) } as CSSProperties}
                    >
                      {form.next}
                    </span>
                    <NextArrow
                      className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                      style={{ width: r(118 * nextScale), height: r(103 * nextScale) }}
                    />
                  </button>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
