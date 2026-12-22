import { About } from "@/components/home/about";
import { Reviews } from "@/components/home/reviews";
import { Showcase } from "@/components/home/showcase";

export default function HomePage() {
  return (
    <>
      <Showcase />
      <About />
      <Reviews />
    </>
  );
}
