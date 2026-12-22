import { About } from "@/components/home/about";
import { Process } from "@/components/home/process";
import { Reviews } from "@/components/home/reviews";
import { Showcase } from "@/components/home/showcase";

export default function HomePage() {
  return (
    <>
      <Showcase />
      <About />
      <Process />
      <Reviews />
    </>
  );
}
