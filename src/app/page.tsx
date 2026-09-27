import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { Pricing } from "@/components/home/pricing";
import { Proof } from "@/components/home/proof";
import { SelectedWork } from "@/components/home/selected-work";
import { Services } from "@/components/home/services";
import { Testimonials } from "@/components/home/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Proof />
      <Marquee />
      <Services />
      <Pricing />
      <SelectedWork />
      <Faq />
      <Testimonials />
    </>
  );
}
