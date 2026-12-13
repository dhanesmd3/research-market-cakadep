import { z } from "zod";
import { site } from "@/content/site";

/**
 * Skema form section 4. Dipakai di browser sekarang, dan nanti di server
 * (/api/submit) supaya aturannya sama persis. Spesifikasi: docs/FORM.md.
 */

const { tentangKamu, opinimuLanjutan, tentangSosmas, tentangSosmasLanjutan, errors } = site.form;

export const FAKULTAS = tentangKamu.fakultas.options;
export const ANGKATAN = tentangKamu.angkatan.options;
export const JENIS_KEGIATAN = opinimuLanjutan.questions[0].options;
export const ISU_SOSIAL = opinimuLanjutan.questions[1].options;
export const PROKER = tentangSosmas.proker.options;
export const MEDIA_INFORMASI = tentangSosmasLanjutan.media.options;

export type Fakultas = (typeof FAKULTAS)[number];
export type Angkatan = (typeof ANGKATAN)[number];
export type JenisKegiatan = (typeof JENIS_KEGIATAN)[number];
export type IsuSosial = (typeof ISU_SOSIAL)[number];
export type Proker = (typeof PROKER)[number];
export type MediaInformasi = (typeof MEDIA_INFORMASI)[number];

const skala = z.number({ error: errors.skala }).int().min(1, { error: errors.skala }).max(5, { error: errors.skala });

/** Pilihan ganda: minimal satu, tanpa duplikat. */
const pilihan = <T extends readonly [string, ...string[]]>(options: T) =>
  z
    .array(z.enum(options))
    .min(1, { error: errors.pilihMinimal })
    .refine((v) => new Set(v).size === v.length);

/** 4a: Tentang kamu */
export const tentangKamuSchema = z.object({
  nama: z
    .string()
    .trim()
    .min(1, { error: errors.namaKosong })
    .max(tentangKamu.nama.maxLength, { error: errors.namaPanjang }),
  fakultas: z.enum(FAKULTAS, { error: errors.fakultas }),
  angkatan: z.enum(ANGKATAN, { error: errors.angkatan }),
});

/** 4b: Opinimu */
export const opinimuSchema = z.object({
  pentingSosmas: skala,
  tertarikSosmas: skala,
});

/** 4c: Opinimu (lanjutan) */
export const opinimuLanjutanSchema = z.object({
  jenisKegiatan: pilihan(JENIS_KEGIATAN),
  isuSosial: pilihan(ISU_SOSIAL),
});

/**
 * 4d: Tentang Sosmas. Program kerja boleh kosong: orang yang belum kenal
 * Sosmas memang mungkin tidak tahu satu pun.
 */
export const tentangSosmasSchema = z.object({
  tahuSosmas: skala,
  prokerDiketahui: z.array(z.enum(PROKER)).refine((v) => new Set(v).size === v.length),
});

/** 4e: Tentang Sosmas (lanjutan) */
export const tentangSosmasLanjutanSchema = z.object({
  relevanSosmas: skala,
  mediaInformasi: pilihan(MEDIA_INFORMASI),
});

/** Nilai form selama diisi: semua boleh kosong dulu. */
export type FormDraft = {
  nama: string;
  fakultas: Fakultas | null;
  angkatan: Angkatan | null;
  /** null = berlian belum disentuh. */
  pentingSosmas: number | null;
  tertarikSosmas: number | null;
  jenisKegiatan: JenisKegiatan[];
  isuSosial: IsuSosial[];
  tahuSosmas: number | null;
  prokerDiketahui: Proker[];
  relevanSosmas: number | null;
  mediaInformasi: MediaInformasi[];
};

export const emptyDraft: FormDraft = {
  nama: "",
  fakultas: null,
  angkatan: null,
  pentingSosmas: null,
  tertarikSosmas: null,
  jenisKegiatan: [],
  isuSosial: [],
  tahuSosmas: null,
  prokerDiketahui: [],
  relevanSosmas: null,
  mediaInformasi: [],
};

export type FieldErrors = Partial<Record<keyof FormDraft, string>>;

/** Skema per halaman form (urutan 4a, 4b, 4c, 4d, 4e). */
const PAGE_SCHEMAS = [tentangKamuSchema, opinimuSchema, opinimuLanjutanSchema, tentangSosmasSchema, tentangSosmasLanjutanSchema] as const;
export const PAGE_COUNT = PAGE_SCHEMAS.length;

/** Semua jawaban sekaligus. Dipakai server untuk validasi ulang sebelum ke Sheets. */
export const answersSchema = tentangKamuSchema
  .extend(opinimuSchema.shape)
  .extend(opinimuLanjutanSchema.shape)
  .extend(tentangSosmasSchema.shape)
  .extend(tentangSosmasLanjutanSchema.shape);
export type Answers = z.infer<typeof answersSchema>;

const shortText = (max: number) => z.string().trim().max(max).default("");

/** Data tambahan yang diisi otomatis oleh browser (docs/FORM.md §1, "Tersembunyi"). */
export const metaSchema = z.object({
  /** Honeypot: harus kosong. */
  website: z.string().max(200).default(""),
  /** Waktu form mulai tampil (ms sejak epoch). */
  startedAt: z.number().int().nonnegative(),
  /** UUID acak di localStorage, anonim. */
  clientId: z.string().trim().min(1).max(64),
  utm: z
    .object({ source: shortText(100), medium: shortText(100), campaign: shortText(100) })
    .default({ source: "", medium: "", campaign: "" }),
  referrer: shortText(500),
  page: shortText(200),
});

/** Body POST /api/submit. */
export const submissionSchema = z.object({ answers: answersSchema, meta: metaSchema });
export type Submission = z.input<typeof submissionSchema>;

/** Validasi satu halaman. Mengembalikan pesan error per field (kosong = lolos). */
export function validatePage(page: number, draft: FormDraft): FieldErrors {
  const schema = PAGE_SCHEMAS[page];
  if (!schema) return {};

  const result = schema.safeParse(draft);
  if (result.success) return {};

  const out: FieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof FormDraft;
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
