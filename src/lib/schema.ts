import { z } from "zod";
import { site } from "@/content/site";

/**
 * Skema form section 4. Dipakai di browser sekarang, dan nanti di server
 * (/api/submit) supaya aturannya sama persis. Spesifikasi: docs/FORM.md.
 */

const { tentangKamu, errors } = site.form;

export const FAKULTAS = tentangKamu.fakultas.options;
export const ANGKATAN = tentangKamu.angkatan.options;

export type Fakultas = (typeof FAKULTAS)[number];
export type Angkatan = (typeof ANGKATAN)[number];

/** Langkah 1 (4a): Tentang kamu */
export const tentangKamuSchema = z.object({
  nama: z
    .string()
    .trim()
    .min(1, { error: errors.namaKosong })
    .max(tentangKamu.nama.maxLength, { error: errors.namaPanjang }),
  fakultas: z.enum(FAKULTAS, { error: errors.fakultas }),
  angkatan: z.enum(ANGKATAN, { error: errors.angkatan }),
});

const skala = z.number({ error: errors.skala }).int().min(1, { error: errors.skala }).max(5, { error: errors.skala });

/** Langkah 2 (4b): Opinimu */
export const opinimuSchema = z.object({
  pentingSosmas: skala,
  tertarikSosmas: skala,
});

export type TentangKamu = z.infer<typeof tentangKamuSchema>;
export type Opinimu = z.infer<typeof opinimuSchema>;

/** Nilai form selama diisi: semua boleh kosong dulu. */
export type FormDraft = {
  nama: string;
  fakultas: Fakultas | null;
  angkatan: Angkatan | null;
  /** null = berlian belum disentuh. */
  pentingSosmas: number | null;
  tertarikSosmas: number | null;
};

export const emptyDraft: FormDraft = {
  nama: "",
  fakultas: null,
  angkatan: null,
  pentingSosmas: null,
  tertarikSosmas: null,
};

export type FieldErrors = Partial<Record<keyof FormDraft, string>>;

/** Validasi satu langkah. Mengembalikan pesan error per field (kosong = lolos). */
export function validateStep(step: number, draft: FormDraft): FieldErrors {
  const schema = step === 0 ? tentangKamuSchema : step === 1 ? opinimuSchema : null;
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
