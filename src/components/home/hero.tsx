import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VideoPlayer } from "@/components/video-player";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="container-x pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-8">
          <p className="label-mono">{`${site.owner} — Video production`}</p>
          <h1
            id="hero-heading"
            className="text-balance text-4xl font-medium leading-[1.05] tracking-[-0.04em] md:text-6xl"
          >
            {"Video production that helps brands grow online."}
          </h1>
          <p className="max-w-lg text-pretty text-lg leading-relaxed text-foreground/90 md:text-xl">
            {"Hey, I'm "}
            <span className="font-medium text-foreground">{site.owner.split(" ")[0]}</span>
            {". From launches and live events to monthly social content, I film it all and turn it into videos that get your brand seen, remembered and chosen."}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn btn-solid">
              Start your project <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/#work" className="btn btn-ghost">
              See my work
            </Link>
          </div>
        </div>

        <figure className="w-full max-w-md lg:ml-auto">
          <div className="relative aspect-[4/5] max-h-[70vh] overflow-hidden rounded-sm bg-line">
            <Image
              src="/images/aidan.jpg"
              alt={`${site.owner} filming with a cinema camera on his shoulder`}
              fill
              priority
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between">
            <span className="label-mono">{site.owner}</span>
            <span className="label-mono">{site.location}</span>
          </figcaption>
        </figure>
      </div>

      <div className="mt-20 md:mt-28">
        <div className="mb-4 flex items-center justify-between border-t border-line pt-5">
          <h2 className="label-mono text-foreground">Showreel</h2>
          <span className="label-mono">2026</span>
        </div>
        <VideoPlayer title={`${site.name} Showreel`} label="Showreel 2026" url={site.showreel || undefined} />
      </div>
    </section>
  );
}
