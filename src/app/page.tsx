import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { Showreel } from "@/components/home/showreel";
import { SelectedWork } from "@/components/home/selected-work";
import { Services } from "@/components/home/services";
import { Testimonials } from "@/components/home/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Showreel />
      <SelectedWork />
      <Services />
      <Testimonials />
    </>
  );
}
