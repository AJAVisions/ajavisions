import Link from "next/link";
import { LoopVideo } from "@/components/loop-video";
import { HeroDrift } from "@/components/home/hero-drift";

const reels = ["leons-story", "beauty", "rebel-rally"];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="hero">
      <div className="container-x grid items-center gap-12 pb-16 pt-28 lg:min-h-[min(100svh,52rem)] lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] lg:gap-14 lg:pb-20 lg:pt-28 xl:grid-cols-[minmax(0,31rem)_minmax(0,1fr)] xl:gap-16">
        <div className="hero-copy flex flex-col items-start gap-6">
          <h1 id="hero-heading" className="heading heading-1">
            Video that grows your brand.
          </h1>
          <p className="max-w-md text-pretty text-lg text-muted">
            {"I'm Aidan. I film social content, ads and brand films for businesses across the North West."}
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link href="/contact" className="btn">
              Start a project
            </Link>
            <Link href="/#work" className="btn btn-quiet">
              See the work
            </Link>
          </div>
        </div>

        <HeroDrift>
          {reels.map((slug) => (
            <div key={slug} className="hero-reel">
              <LoopVideo slug={slug} eager />
            </div>
          ))}
        </HeroDrift>
      </div>
    </section>
  );
}
