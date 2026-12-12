import { Hero } from "@/components/sections/Hero";
import { Kenalan } from "@/components/sections/Kenalan";
import { Ajakan } from "@/components/sections/Ajakan";
import { FormSurvei } from "@/components/sections/FormSurvei";
import { Penutup } from "@/components/sections/Penutup";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MusicToggle } from "@/components/ui/MusicToggle";

export default function Home() {
  return (
    // overflow-clip: dekorasi yang keluar ke samping atau melewati bawah halaman
    // (komputer section 5) dipotong tanpa membuat scroll, tapi tetap boleh
    // menjorok ke section lain di dalam halaman.
    <main className="overflow-clip">
      <Hero />
      <Kenalan />
      <Ajakan />
      <FormSurvei />
      <Penutup />
      {/* Menjalankan animasi .reveal-* saat elemennya masuk layar. */}
      <ScrollReveal />
      {/* Musik latar + tombol mute pixel di kanan atas (selalu terlihat). */}
      <MusicToggle />
    </main>
  );
}
