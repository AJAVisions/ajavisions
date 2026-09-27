import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { SelectedWork } from "@/components/home/selected-work";
import { Services } from "@/components/home/services";
import { Testimonials } from "@/components/home/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <SelectedWork />
      <Testimonials />
    </>
  );
}
