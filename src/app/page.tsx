import { About } from "@/components/home/about";
import { Feed } from "@/components/home/feed";
import { Enquiry, Faq, Price, Reviews } from "@/components/home/sections";

export default function HomePage() {
  return (
    <>
      <Feed />
      <About />
      <Price />
      <Reviews />
      <Faq />
      <Enquiry />
    </>
  );
}
