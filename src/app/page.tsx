import { Hero } from "@/components/home/hero";
import { Reviews } from "@/components/home/reviews";
import { Showreel } from "@/components/home/showreel";
import { Work } from "@/components/home/work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Showreel />
      <Work />
      <Reviews />
    </>
  );
}
