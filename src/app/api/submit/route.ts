import { submissionSchema, type Answers } from "@/lib/schema";
import { callSheets, type SheetsRow } from "@/lib/sheets";

/** Kiriman yang lebih cepat dari ini sejak form tampil dianggap bot (form punya 5 halaman). */
const MIN_FILL_MS = 5_000;
/** Batas ukuran body, jauh di atas kiriman normal (±1 KB). */
const MAX_BODY_BYTES = 10_000;

type ErrorCode = "INVALID" | "RATE_LIMITED" | "SERVER";

const json = (body: object, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const fail = (code: ErrorCode, status: number, extra: object = {}) => json({ ok: false, code, ...extra }, status);

/** HP / Tablet / Desktop dari User-Agent. User-Agent mentahnya tidak disimpan. */
function deviceFrom(ua: string): "HP" | "Tablet" | "Desktop" {
  if (/iPad|Tablet|Android(?!.*Mobile)/i.test(ua)) return "Tablet";
  if (/Mobi|iPhone|iPod|Android/i.test(ua)) return "HP";
  return "Desktop";
}

/** Domain asal, dipakai sebagai "Sumber" kalau utm_source kosong. */
function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

const join = (values: readonly string[]) => values.join(", ");

/**
 * Baris untuk Sheets. Kuncinya = teks header kolom di tab Jawaban
 * (Apps Script menulis berdasarkan nama header). Lihat docs/GOOGLE-SHEETS.md §2.
 */
function toRow(a: Answers, meta: { clientId: string; utm: { source: string; medium: string; campaign: string }; referrer: string; page: string }, device: string): SheetsRow {
  return {
    Nama: a.nama,
    Fakultas: a.fakultas,
    Angkatan: a.angkatan,
    "Penting Sosmas (1-5)": a.pentingSosmas,
    "Tertarik Ikut (1-5)": a.tertarikSosmas,
    "Jenis Kegiatan Menarik": join(a.jenisKegiatan),
    "Isu Sosial Diikuti": join(a.isuSosial),
    "Tahu Sosmas BEM UI (1-5)": a.tahuSosmas,
    "Proker Diketahui": join(a.prokerDiketahui),
    Perangkat: device,
    Sumber: meta.utm.source || hostOf(meta.referrer),
    Medium: meta.utm.medium,
    Kampanye: meta.utm.campaign,
    Referrer: meta.referrer,
    Halaman: meta.page,
    "ID Perangkat": meta.clientId,
    "Relevan Proker Sosmas (1-5)": a.relevanSosmas,
    "Media Informasi Disukai": join(a.mediaInformasi),
  };
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return fail("INVALID", 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail("INVALID", 400);
  }

  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) return fail("INVALID", 400);
  const { answers, meta } = parsed.data;

  // Bot: balas sukses palsu supaya tidak belajar, tapi jangan simpan apa pun.
  const tooFast = Date.now() - meta.startedAt < MIN_FILL_MS;
  if (meta.website !== "" || tooFast) return json({ ok: true, id: "J-000000" });

  const device = deviceFrom(request.headers.get("user-agent") ?? "");
  const result = await callSheets("submit", toRow(answers, meta, device));

  if (result.ok) return json({ ok: true, id: result.id });
  if (result.code === "RATE_LIMITED") return fail("RATE_LIMITED", 429, { retryAfter: result.retryAfter ?? 3600 });
  if (result.code === "INVALID") return fail("INVALID", 400);
  return fail("SERVER", 502);
}
