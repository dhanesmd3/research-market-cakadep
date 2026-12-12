"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

const { musik } = site;

/** Pilihan "musik dimatikan" diingat antar kunjungan. */
const MUTED_KEY = "rangkai:musik-mati";

/** Ikon speaker pixel art 16 × 12 (saat musik berbunyi). "#" = piksel terisi. */
const ICON_ON = [
  "......#.........",
  ".....##......#..",
  "....###...#...#.",
  "#######....#...#",
  "#######..#..#..#",
  "#######...#.#..#",
  "#######...#.#..#",
  "#######..#..#..#",
  "#######....#...#",
  "....###...#...#.",
  ".....##......#..",
  "......#.........",
];

/** Not balok ♫ 12 × 11, untuk tombol "PUTAR MUSIK". */
const ICON_NOTE = [
  "...#########",
  "...#########",
  "...#.......#",
  "...#.......#",
  "...#.......#",
  "...#.......#",
  ".###.....###",
  "####....####",
  "####....####",
  ".##......##.",
  "............",
];

function PixelIcon({ rows }: { rows: string[] }) {
  return (
    <svg viewBox={`0 0 ${rows[0].length} ${rows.length}`} shapeRendering="crispEdges" aria-hidden className="h-auto w-full">
      {rows.flatMap((row, y) =>
        Array.from(row).map((c, x) =>
          c === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" /> : null,
        ),
      )}
    </svg>
  );
}

function readMuted() {
  try {
    return localStorage.getItem(MUTED_KEY) === "1";
  } catch {
    return false;
  }
}

function saveMuted(muted: boolean) {
  try {
    if (muted) localStorage.setItem(MUTED_KEY, "1");
    else localStorage.removeItem(MUTED_KEY);
  } catch {
    // Mode privat / storage penuh: cukup tidak diingat.
  }
}

/**
 * Musik latar + tombol di kanan atas (selalu terlihat).
 * Browser memblokir suara sebelum pengunjung menekan sesuatu, jadi musik dimulai lewat
 * tombol "PUTAR MUSIK" (kotak pixel dengan ikon not yang sesekali bergoyang).
 * Saat musik berbunyi, tombol mengecil jadi ikon speaker untuk mematikannya.
 * Kalau browser mengizinkan autoplay (mis. pengunjung yang sering datang), musik
 * langsung berbunyi saat web dibuka.
 */
export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  /** Pengunjung ingin musik menyala (belum menekan mute). */
  const wantRef = useRef(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = musik.volume;
    wantRef.current = !readMuted();

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    // Coba putar langsung; kalau diblokir browser, tunggu tombol ditekan.
    if (wantRef.current) void audio.play().catch(() => {});

    // Jeda saat tab disembunyikan, lanjut lagi saat kembali.
    let pausedByHidden = false;
    const onVisibility = () => {
      if (document.hidden && !audio.paused) {
        pausedByHidden = true;
        audio.pause();
      } else if (!document.hidden && pausedByHidden) {
        pausedByHidden = false;
        if (wantRef.current) void audio.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      document.removeEventListener("visibilitychange", onVisibility);
      audio.pause();
    };
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      wantRef.current = true;
      saveMuted(false);
      void audio.play().catch(() => {});
    } else {
      wantRef.current = false;
      saveMuted(true);
      audio.pause();
    }
  }

  const base =
    "pixel-box fixed top-[max(0.75rem,env(safe-area-inset-top))] right-3 z-50 flex h-11 cursor-pointer items-center text-ajakan-blue transition-transform [--bw:6px] hover:-translate-y-0.5 active:translate-y-px focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-ajakan-blue motion-reduce:transition-none md:top-4 md:right-4 md:h-13 md:[--bw:7px]";

  return (
    <>
      <audio ref={audioRef} src={musik.src} preload="auto" loop />
      {playing ? (
        <button
          type="button"
          onClick={toggle}
          aria-label={musik.labelMatikan}
          title={musik.labelMatikan}
          className={`${base} w-11 justify-center md:w-13`}
        >
          <span className="block w-[78%]">
            <PixelIcon rows={ICON_ON} />
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={toggle}
          title={musik.labelNyalakan}
          className={`${base} gap-2 px-1 font-brick text-[15px] leading-none md:gap-2.5 md:px-1.5 md:text-[18px]`}
        >
          <span className="block w-5 motion-safe:animate-musik-ajak md:w-6">
            <PixelIcon rows={ICON_NOTE} />
          </span>
          {musik.labelPutar}
        </button>
      )}
    </>
  );
}
