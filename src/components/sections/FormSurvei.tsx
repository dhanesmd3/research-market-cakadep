"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { site } from "@/content/site";
import { PixelImage } from "@/components/ui/PixelImage";
import { answersSchema, emptyDraft, validatePage, type FieldErrors, type FormDraft, type Submission } from "@/lib/schema";
import { NextArrow } from "@/components/form/NextArrow";
import {
  StepOpinimu,
  StepOpinimuLanjutan,
  StepSelesai,
  StepTentangKamu,
  StepTentangSosmas,
  StepTentangSosmasLanjutan,
  type StepProps,
} from "@/components/form/Steps";
import { r } from "@/components/form/units";

const { form } = site;
const img = form.images;

/** Ukuran ikon & posisi (desktop) tiap langkah di sidebar, dari mockup. */
/** Bayangan bawaan label langkah (sama seperti mockup). */
const STEP_LABEL_BASE = "[text-shadow:0.08em_0.08em_0_#7a7a7a]";

/** Langkah aktif: ikon & label menyala kuning. Transisi mati saat reduced motion. */
const STEP_LIT = {
  icon: "brightness-110 drop-shadow-[0_0_0.35rem_#ffe14d] transition-[filter,opacity] duration-300 motion-reduce:transition-none",
  label:
    "[text-shadow:0_0_0.3em_#ffe14d,0_0_0.6em_#ffe14d,0.08em_0.08em_0_#7a7a7a] transition-opacity duration-300 motion-reduce:transition-none",
};

/** Langkah lain: redup. */
const STEP_DIM = {
  icon: "opacity-45 grayscale-[60%] transition-[filter,opacity] duration-300 motion-reduce:transition-none",
  label: `${STEP_LABEL_BASE} opacity-55 transition-opacity duration-300 motion-reduce:transition-none`,
};

const STEP_LAYOUT = [
  { icon: "w-[13cqw] lg:w-[38.5cqw]", top: "lg:top-[9.2%]" },
  { icon: "w-[16cqw] lg:w-[47.2cqw]", top: "lg:top-[35.7%]" },
  { icon: "w-[13cqw] lg:w-[38.1cqw]", top: "lg:top-[67.4%]" },
] as const;

/**
 * Halaman form (4a–4e). Satu langkah di sidebar bisa berisi beberapa halaman:
 * Opinimu = 4b + 4c, Tentang Sosmas = 4d + 4e. Urutannya sama dengan PAGE_SCHEMAS di schema.ts.
 * NEXT di halaman terakhir mengirim jawaban ke /api/submit.
 */
const PAGES: { step: number; Page: (props: StepProps) => ReactNode }[] = [
  { step: 0, Page: StepTentangKamu },
  { step: 1, Page: StepOpinimu },
  { step: 1, Page: StepOpinimuLanjutan },
  { step: 2, Page: StepTentangSosmas },
  { step: 2, Page: StepTentangSosmasLanjutan },
];
const firstPageOf = (step: number) => PAGES.findIndex((p) => p.step === step);

type SendStatus = "idle" | "sending" | "error" | "done";
type SubmitErrorCode = keyof typeof form.submitErrors;

/** ID perangkat anonim (UUID acak), disimpan supaya rate limit per perangkat jalan. */
function getClientId(): string {
  const KEY = "titip-pesan:client-id";
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved) return saved;
    const id = crypto.randomUUID();
    window.localStorage.setItem(KEY, id);
    return id;
  } catch {
    // localStorage diblokir (mode privat tertentu): pakai ID sekali pakai.
    return `anon-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function readUtm() {
  const q = new URLSearchParams(window.location.search);
  const get = (k: string) => (q.get(k) ?? "").slice(0, 100);
  return { source: get("utm_source"), medium: get("utm_medium"), campaign: get("utm_campaign") };
}

const isOk = (v: unknown) => typeof v === "object" && v !== null && (v as { ok?: unknown }).ok === true;

function errorCode(v: unknown): SubmitErrorCode {
  const code = typeof v === "object" && v !== null ? (v as { code?: unknown }).code : undefined;
  return code === "RATE_LIMITED" || code === "INVALID" ? code : "SERVER";
}

/** Elemen yang difokus saat field itu error. */
const FIELD_FOCUS: Record<keyof FormDraft, string> = {
  nama: "form-nama",
  fakultas: "form-fakultas-0",
  angkatan: "form-angkatan-0",
  pentingSosmas: "form-pentingSosmas",
  tertarikSosmas: "form-tertarikSosmas",
  jenisKegiatan: "form-jenisKegiatan-0",
  isuSosial: "form-isuSosial-0",
  tahuSosmas: "form-tahuSosmas",
  prokerDiketahui: "form-prokerDiketahui-0",
  relevanSosmas: "form-relevanSosmas",
  mediaInformasi: "form-mediaInformasi-0",
};

/**
 * Section 4: form bertahap di dalam jendela Paint.
 * Acuan: docs/mockup/section-4a-form-tentang-kamu.png, section-4b-form-opinimu.png,
 * section-4c-form-opinimu-lanjutan.png, section-4d-form-tentang-sosmas.png,
 * section-4e-form-tentang-sosmas-lanjutan.png
 *
 * - lg ke atas: gambar jendela Paint asli, kanvas & sidebar ditumpuk di atasnya
 *   pada posisi persis mockup (1366 × 773, title bar tersembunyi).
 * - di bawah lg: jendela dibuat dengan CSS (menu → langkah → kanvas), isi kanvas
 *   mengalir ke bawah supaya terbaca di HP.
 *
 * Jawaban dikirim ke /api/submit → Apps Script → Google Sheets (docs/GOOGLE-SHEETS.md).
 */
export function FormSurvei() {
  const [page, setPage] = useState(0);
  const [maxPage, setMaxPage] = useState(0);
  const [draft, setDraft] = useState<FormDraft>(emptyDraft);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SendStatus>("idle");
  const [sendError, setSendError] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const startedAt = useRef(0);

  // Waktu form mulai tampil, untuk deteksi bot (kiriman yang terlalu cepat).
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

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
    setPage(next);
    setMaxPage((m) => Math.max(m, next));
    // Bawa jendela ke layar dan umumkan langkah baru ke pembaca layar.
    const top = sectionRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) sectionRef.current?.scrollIntoView({ block: "start" });
    window.setTimeout(() => headingRef.current?.focus({ preventScroll: true }), 50);
  }

  /** BACK: ke halaman sebelumnya tanpa validasi. Jawaban tetap tersimpan. */
  function goBack() {
    if (sending) return;
    if (status === "error") {
      setStatus("idle");
      setSendError(null);
    }
    goTo(page - 1);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validatePage(page, draft);
    const keys = Object.keys(found) as (keyof FormDraft)[];
    if (keys.length > 0) {
      setErrors(found);
      document.getElementById(FIELD_FOCUS[keys[0]])?.focus();
      return;
    }
    if (page < PAGES.length - 1) goTo(page + 1);
    else void send();
  }

  async function send() {
    if (status === "sending") return;
    // Cek semua halaman sekali lagi (seharusnya sudah lolos satu per satu).
    const answers = answersSchema.safeParse(draft);
    if (!answers.success) {
      setSendError(form.submitErrors.INVALID);
      setStatus("error");
      return;
    }
    setStatus("sending");
    setSendError(null);
    const body: Submission = {
      answers: answers.data,
      meta: {
        website: honeypotRef.current?.value ?? "",
        startedAt: startedAt.current,
        clientId: getClientId(),
        utm: readUtm(),
        referrer: document.referrer,
        page: window.location.pathname,
      },
    };
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data: unknown = await res.json().catch(() => null);
      if (res.ok && isOk(data)) {
        setStatus("done");
        window.setTimeout(() => headingRef.current?.focus({ preventScroll: true }), 50);
        return;
      }
      const code = errorCode(data);
      setSendError(form.submitErrors[code]);
    } catch {
      setSendError(form.submitErrors.NETWORK);
    }
    setStatus("error");
  }

  const done = status === "done";
  const sending = status === "sending";
  const { step, Page } = PAGES[page];
  const isFirstPage = page === 0;
  // Di mockup 4e kilau atas bergeser ke kanan karena teks pertanyaannya lebih panjang.
  const kilauX = isFirstPage ? 513 : page === PAGES.length - 1 ? 735 : 658;
  // BACK muncul di 4b–4e (bukan 4a, bukan layar terima kasih).
  const showBack = !isFirstPage;
  // Di mockup 4b–4e panah NEXT lebih kecil supaya tidak menabrak isi kanvas.
  const nextScale = isFirstPage ? 1 : 0.7;
  // 4a dan layar terima kasih pakai lanskap redup, 4b–4e terang seperti mockup.
  const dimmed = isFirstPage || done;

  return (
    <section
      id="form"
      ref={sectionRef}
      aria-labelledby="form-title"
      className="relative bg-ajakan-sky px-2 pt-[4vw] pb-6 md:pt-[16vw] lg:aspect-[1366/773] lg:overflow-hidden lg:bg-transparent lg:p-0"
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
              // Setelah terkirim, langkah dikunci supaya jawaban tidak terkirim dua kali.
              const reachable = firstPageOf(i) <= maxPage && !done;
              const active = i === step && !done;
              // Langkah aktif "nyala"; sisanya diredupkan. Setelah selesai, semua normal.
              const lit = active ? STEP_LIT : done ? null : STEP_DIM;
              return (
                <li key={s.id} className={`lg:absolute lg:left-0 lg:w-full ${STEP_LAYOUT[i].top}`}>
                  <button
                    type="button"
                    disabled={!reachable}
                    aria-current={active ? "step" : undefined}
                    onClick={() => goTo(firstPageOf(i))}
                    className="mx-auto flex w-full flex-col items-center gap-[2.5cqw] disabled:cursor-default lg:gap-[11cqw] enabled:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    <PixelImage image={s.icon} className={`h-auto ${STEP_LAYOUT[i].icon} ${lit?.icon ?? ""}`} />
                    <span className={`max-w-[90%] text-center font-retro text-[3.6cqw] leading-[1.25] text-white lg:text-[9.5cqw] ${lit?.label ?? STEP_LABEL_BASE}`}>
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
            className="absolute bottom-0 left-0 h-[34%] w-auto max-w-none min-w-full object-cover object-left-bottom lg:h-auto lg:w-[117.8%]"
          />
          {dimmed ? <div aria-hidden className="absolute inset-0 bg-form-dim" /> : null}

          <div
            className="relative [--r:0.78px] sm:[--r:0.95px] md:[--r:1.05px] lg:absolute lg:inset-0 lg:[--r:calc(100cqw/842)]"
            style={{ padding: `${r(25)} ${r(30)} ${r(24)} ${r(45)}` } as CSSProperties}
          >
            {/* Kilau dekoratif (posisi 4a beda dengan 4b–4e, seperti mockup) */}
            <PixelImage
              image={img.kilau}
              className={`absolute right-[calc(var(--r)*14)] lg:right-auto lg:left-[var(--kx)] ${isFirstPage ? "" : "hidden lg:block"}`}
              style={{ "--kx": r(kilauX), top: r(isFirstPage ? 32 : 24), width: r(97) } as CSSProperties}
            />
            <PixelImage
              image={img.kilau}
              className="absolute hidden lg:block"
              style={{ left: r(isFirstPage ? 761 : 754), top: r(isFirstPage ? 377 : 387), width: r(97) }}
            />

            {done ? (
              <StepSelesai headingRef={headingRef} />
            ) : (
              <form noValidate onSubmit={handleSubmit} aria-busy={sending} className="relative lg:static">
                <Page draft={draft} errors={errors} update={update} headingRef={headingRef} />

                {/* Jebakan bot: tidak terlihat dan tidak bisa di-Tab. Manusia tidak akan mengisinya. */}
                <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
                  <label>
                    {form.honeypotLabel}
                    <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
                  </label>
                </div>

                {/* Pesan gagal kirim */}
                <p
                  role="status"
                  className="font-retro leading-[1.2] text-form-error text-outline [--oc:#06327d] empty:hidden lg:absolute"
                  // Desktop: di antara BACK (kiri) dan NEXT (kanan).
                  style={{ fontSize: r(17), "--ow": r(1.5), marginTop: r(10), left: r(showBack ? 235 : 45), bottom: r(showBack ? 18 : 28), maxWidth: r(showBack ? 370 : 520) } as CSSProperties}
                >
                  {sendError ?? ""}
                </p>

                <div className={`flex ${showBack ? "justify-between" : "justify-end"}`} style={{ marginTop: r(10) }}>
                  {showBack ? (
                    <button
                      type="button"
                      onClick={goBack}
                      disabled={sending}
                      className="group flex cursor-pointer items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-wait disabled:opacity-70 lg:absolute"
                      style={{ gap: r(10 * nextScale), left: r(45), bottom: r(10) } as CSSProperties}
                    >
                      {/* Panah NEXT yang dicerminkan */}
                      <NextArrow
                        className="-scale-x-100 transition-transform group-hover:-translate-x-1 motion-reduce:transition-none"
                        style={{ width: r(118 * nextScale), height: r(103 * nextScale) }}
                      />
                      <span
                        className="font-retro leading-none text-white text-outline [--oc:#163f74]"
                        style={{ fontSize: r(31 * nextScale), "--ow": r(2) } as CSSProperties}
                      >
                        {form.back}
                      </span>
                    </button>
                  ) : null}
                  <button
                    type="submit"
                    disabled={sending}
                    className="group flex cursor-pointer items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-wait disabled:opacity-70 lg:absolute"
                    style={{ gap: r(10 * nextScale), right: r(39), bottom: r(isFirstPage ? 23 : 10) } as CSSProperties}
                  >
                    <span
                      className="font-retro leading-none text-white text-outline [--oc:#163f74]"
                      style={{ fontSize: r(31 * nextScale), "--ow": r(2) } as CSSProperties}
                    >
                      {sending ? form.sending : form.next}
                    </span>
                    <NextArrow
                      className={`transition-transform group-hover:translate-x-1 motion-reduce:transition-none ${sending ? "motion-safe:animate-pulse" : ""}`}
                      style={{ width: r(118 * nextScale), height: r(103 * nextScale) }}
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
