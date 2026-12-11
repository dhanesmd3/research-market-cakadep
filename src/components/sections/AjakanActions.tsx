"use client";

import { useState } from "react";
import { site } from "@/content/site";

const { ajakan } = site;

/** Tombol YES/NO di section 3. YES melompat ke form, NO menampilkan pesan. */
export function AjakanActions() {
  const [saidNo, setSaidNo] = useState(false);

  function goToForm() {
    setSaidNo(false);
    document.getElementById("form")?.scrollIntoView({ block: "start" });
    // Fokus ke field pertama tanpa menggulir ulang (scroll sudah diatur di atas).
    window.setTimeout(() => {
      document.getElementById("form-nama")?.focus({ preventScroll: true });
    }, 400);
  }

  const buttonBase =
    "pixel-box flex-1 font-brick leading-none transition-transform [--bw:2.2cqw] hover:-translate-y-0.5 active:translate-y-px focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-ajakan-blue motion-reduce:transition-none md:[--bw:1.9cqw]";

  return (
    <div className="flex flex-col gap-[3cqw] md:gap-[1.4cqw]">
      <div className="flex gap-[6cqw] md:gap-[2.8cqw]">
        <button
          type="button"
          onClick={goToForm}
          className={`${buttonBase} aspect-[250/133] text-[9cqw] text-ajakan-yes md:text-[4.05cqw]`}
        >
          {ajakan.yes}
        </button>
        <button
          type="button"
          onClick={() => setSaidNo(true)}
          className={`${buttonBase} aspect-[250/133] text-[9cqw] text-ajakan-no md:text-[4.1cqw]`}
        >
          {ajakan.no}
        </button>
      </div>
      <p aria-live="polite" className="min-h-[1lh] text-center font-retro text-[4.2cqw] text-ajakan-blue md:text-[1.5cqw]">
        {saidNo ? ajakan.noMessage : ""}
      </p>
    </div>
  );
}
