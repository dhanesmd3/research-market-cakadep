import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

// Font judul hero ("HALO," dan "TEMAN - TEMAN"). Lisensi web: lihat docs/ASSETS.md §4.
const brick = localFont({
  src: "./fonts/nt-brick-sans.ttf",
  variable: "--font-nt-brick",
  display: "swap",
});

// Font pixel untuk teks kecil. Lisensi CC BY 3.0 (wajib atribusi): src/app/fonts/retropix/license.txt
const retropix = localFont({
  src: "./fonts/retropix/retropix.otf",
  variable: "--font-retropix",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.meta.title,
  description: site.meta.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.meta.lang} className={`${brick.variable} ${retropix.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
