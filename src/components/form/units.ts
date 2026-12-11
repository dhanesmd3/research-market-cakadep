/**
 * Satuan ukuran di dalam kanvas form.
 *
 * Semua angka di layout form memakai "r" = 1 piksel kanvas mockup (lebar kanvas
 * di mockup 842 px). Di desktop --r = lebar kanvas / 842, jadi layout sama persis
 * dengan mockup di lebar berapa pun. Di HP --r tetap (± 0,8–1 px) supaya teks
 * tetap terbaca, dan layout mengalir ke bawah.
 */
export const r = (n: number) => `calc(var(--r) * ${n})`;
