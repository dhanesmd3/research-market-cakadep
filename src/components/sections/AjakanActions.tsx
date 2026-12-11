"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { site } from "@/content/site";

const { ajakan } = site;

type Offset = { x: number; y: number };

/** Jarak minimum dari tepi area dan dari elemen yang dihindari saat NO kabur (px). */
const DODGE_PAD = 10;

/**
 * Tombol YES/NO di section 3. YES melompat ke form. NO "kabur" (gocek) setiap
 * diklik, disentuh, atau ditekan lewat keyboard, jadi tidak pernah bisa dipencet.
 * NO selalu pindah ke tempat acak di dalam section yang sedang terlihat.
 */
export function AjakanActions() {
  const yesRef = useRef<HTMLButtonElement>(null);
  const noRef = useRef<HTMLButtonElement>(null);
  const offsetRef = useRef<Offset>({ x: 0, y: 0 });
  const lastDodgeRef = useRef(0);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });

  // Ukuran layar berubah: kembalikan NO ke tempat asalnya supaya tidak keluar section.
  useEffect(() => {
    const reset = () => {
      offsetRef.current = { x: 0, y: 0 };
      setOffset(offsetRef.current);
    };
    window.addEventListener("resize", reset);
    return () => window.removeEventListener("resize", reset);
  }, []);

  function goToForm() {
    document.getElementById("form")?.scrollIntoView({ block: "start" });
    // Fokus ke field pertama tanpa menggulir ulang (scroll sudah diatur di atas).
    window.setTimeout(() => {
      document.getElementById("form-nama")?.focus({ preventScroll: true });
    }, 400);
  }

  /** Pindahkan NO ke posisi acak yang jauh dari pointer dan tidak menimpa YES/judul/teks lensa. */
  function dodge(pointer?: { x: number; y: number }) {
    const button = noRef.current;
    const section = button?.closest("section");
    const area = section?.getBoundingClientRect();
    if (!button || !area) return;
    lastDodgeRef.current = performance.now();

    const rect = button.getBoundingClientRect();
    // Yang tidak boleh ditimpa: tombol YES, judul, dan elemen bertanda data-dodge-avoid.
    const avoid: DOMRect[] = [];
    const blockers = [yesRef.current, ...(section?.querySelectorAll("h2, [data-dodge-avoid]") ?? [])];
    for (const el of blockers) {
      if (el) avoid.push(el.getBoundingClientRect());
    }
    // Posisi asal NO (tanpa geseran) dalam koordinat layar.
    const baseLeft = rect.left - offsetRef.current.x;
    const baseTop = rect.top - offsetRef.current.y;
    const from = pointer ?? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };

    // Hanya bagian section yang terlihat di layar.
    const minX = area.left + DODGE_PAD;
    const maxX = area.right - rect.width - DODGE_PAD;
    const minY = Math.max(area.top, 0) + DODGE_PAD;
    const maxY = Math.min(area.bottom, window.innerHeight) - rect.height - DODGE_PAD;
    if (maxX <= minX) return;

    const minDistance = Math.max(rect.width, rect.height) * 1.3;
    let target = { left: rect.left, top: rect.top };
    for (let attempt = 0; attempt < 40; attempt++) {
      const left = minX + Math.random() * (maxX - minX);
      const top = maxY > minY ? minY + Math.random() * (maxY - minY) : rect.top;
      target = { left, top };
      const farFromPointer =
        Math.hypot(left + rect.width / 2 - from.x, top + rect.height / 2 - from.y) > minDistance;
      const overlaps = avoid.some(
        (r) =>
          left < r.right + DODGE_PAD &&
          left + rect.width > r.left - DODGE_PAD &&
          top < r.bottom + DODGE_PAD &&
          top + rect.height > r.top - DODGE_PAD,
      );
      if (farFromPointer && !overlaps) break;
    }

    offsetRef.current = { x: target.left - baseLeft, y: target.top - baseTop };
    setOffset(offsetRef.current);
  }

  function onNoPointer(event: PointerEvent<HTMLButtonElement>) {
    dodge({ x: event.clientX, y: event.clientY });
  }

  const buttonBase =
    "pixel-box flex-1 font-brick leading-none transition-transform [--bw:2.2cqw] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-ajakan-blue motion-reduce:transition-none md:[--bw:1.9cqw]";

  return (
    <div className="flex gap-[6cqw] md:gap-[2.8cqw]">
      <button
        ref={yesRef}
        type="button"
        onClick={goToForm}
        className={`${buttonBase} aspect-[250/133] text-[9cqw] text-ajakan-yes hover:-translate-y-0.5 active:translate-y-px md:text-[4.05cqw]`}
      >
        {ajakan.yes}
      </button>
      <button
        ref={noRef}
        type="button"
        // Kabur saat ditekan (mouse, sentuh, pena), sebelum klik sempat terjadi.
        onPointerDown={onNoPointer}
        // Keyboard (Enter/Spasi) juga bikin kabur. Klik yang menyusul sentuhan diabaikan.
        onClick={() => {
          if (performance.now() - lastDodgeRef.current > 350) dodge();
        }}
        style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
        className={`${buttonBase} relative z-10 aspect-[250/133] touch-manipulation text-[9cqw] text-ajakan-no duration-300 ease-out select-none md:text-[4.1cqw]`}
      >
        {ajakan.no}
      </button>
    </div>
  );
}
