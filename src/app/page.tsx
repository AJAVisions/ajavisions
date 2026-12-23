import { About } from "@/components/home/about";
import { Process } from "@/components/home/process";
import { Reviews } from "@/components/home/reviews";
import { Services } from "@/components/home/services";
import { Showcase } from "@/components/home/showcase";

export default function HomePage() {
  return (
    <>
      <Showcase />
      <About />
      <Services />
      <Process />
      <Reviews />
    </>
  );
}
