"use client";

import { useEffect } from "react";

/**
 * Menandai elemen [data-reveal] dengan data-revealed saat pertama kali masuk
 * layar, lalu berhenti mengamatinya. Animasinya di globals.css (.reveal-*),
 * jadi jalan sekali dan tidak mundur saat scroll ke atas. Tidak merender apa pun.
 */
export function ScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const reveal = (el: Element) => el.setAttribute("data-revealed", "");

    if (!("IntersectionObserver" in window)) {
      targets.forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      },
      // Mulai saat elemen sudah agak naik dari bawah layar, bukan begitu ujungnya muncul.
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
