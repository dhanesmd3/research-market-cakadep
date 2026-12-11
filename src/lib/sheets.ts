/**
 * Pemanggil Apps Script Web App. HANYA untuk server (route handler):
 * file ini membaca SHEETS_WEBAPP_URL & SHEETS_SECRET, jangan di-import dari
 * komponen "use client". Kontrak: docs/GOOGLE-SHEETS.md §3.
 */

/** Apps Script kadang lambat saat "cold start", jadi batasnya agak longgar. */
const TIMEOUT_MS = 10_000;

export type SheetsRow = Record<string, string | number>;

export type SheetsResult =
  | { ok: true; id: string }
  | { ok: false; code: "UNAUTHORIZED" | "RATE_LIMITED" | "INVALID" | "BUSY" | "ERROR" | "CONFIG" | "NETWORK"; retryAfter?: number };

function isResult(v: unknown): v is SheetsResult {
  return typeof v === "object" && v !== null && "ok" in v && typeof (v as { ok: unknown }).ok === "boolean";
}

export async function callSheets(action: "submit", data: SheetsRow): Promise<SheetsResult> {
  const url = process.env.SHEETS_WEBAPP_URL;
  const secret = process.env.SHEETS_SECRET;
  if (!url || !secret) {
    console.error("[sheets] SHEETS_WEBAPP_URL atau SHEETS_SECRET belum diisi");
    return { ok: false, code: "CONFIG" };
  }

  try {
    // Apps Script membalas 302 ke googleusercontent.com; fetch mengikutinya otomatis.
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, action, data }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const text = await res.text();
    let body: unknown;
    try {
      body = JSON.parse(text);
    } catch {
      // Biasanya halaman login Google: akses deployment bukan "Anyone".
      console.error("[sheets] respons bukan JSON", res.status, text.slice(0, 200));
      return { ok: false, code: "ERROR" };
    }
    if (!isResult(body)) {
      console.error("[sheets] bentuk respons tidak dikenal", text.slice(0, 200));
      return { ok: false, code: "ERROR" };
    }
    if (!body.ok) console.error("[sheets] ditolak:", body.code);
    return body;
  } catch (err) {
    console.error("[sheets] gagal memanggil Apps Script:", err instanceof Error ? err.message : err);
    return { ok: false, code: "NETWORK" };
  }
}
