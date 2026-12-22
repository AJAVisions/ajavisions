import { About } from "@/components/home/about";
import { Hero } from "@/components/home/hero";
import { Reviews } from "@/components/home/reviews";
import { Work } from "@/components/home/work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Reviews />
    </>
  );
}
