import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { Services } from "@/components/home/services";
import { Testimonials } from "@/components/home/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <Testimonials />
    </>
  );
}
