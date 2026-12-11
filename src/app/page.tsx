import { Hero } from "@/components/sections/Hero";
import { Kenalan } from "@/components/sections/Kenalan";
import { Ajakan } from "@/components/sections/Ajakan";
import { FormSurvei } from "@/components/sections/FormSurvei";

export default function Home() {
  return (
    // overflow-x-clip: dekorasi boleh keluar ke samping tanpa membuat scroll
    // horizontal, tapi tetap boleh menjorok ke section atas/bawah.
    <main className="overflow-x-clip">
      <Hero />
      <Kenalan />
      <Ajakan />
      <FormSurvei />
    </main>
  );
}
