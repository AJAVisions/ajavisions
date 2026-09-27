import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LocalTime } from "@/components/home/local-time";
import { VideoPlayer } from "@/components/video-player";
import { site } from "@/lib/site";

export function Hero() {
  const meta = [
    { k: "What I do", v: "Video production for brands" },
    { k: "Events", v: "Everything except weddings" },
    { k: "Where I'm based", v: site.location },
  ];

  return (
    <section id="top" aria-labelledby="hero-heading" className="container-x pb-24 pt-28 md:pb-36 md:pt-32">
      <dl className="grid grid-cols-2 gap-6 border-t border-line pt-5 md:grid-cols-4">
        {meta.map((m) => (
          <div key={m.k} className="flex flex-col gap-1">
            <dt className="label-mono">{m.k}</dt>
            <dd className="text-base">{m.v}</dd>
          </div>
        ))}
        <div className="flex flex-col gap-1">
          <dt className="label-mono">My time</dt>
          <dd className="text-base">
            <LocalTime />
          </dd>
        </div>
      </dl>

      <div className="mt-10 md:mt-12">
        <VideoPlayer title={`${site.name} Showreel`} label="Showreel 2026" url={site.showreel || undefined} />
      </div>

      <div className="mt-20 grid gap-12 md:mt-28 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-8">
          <h1
            id="hero-heading"
            className="text-balance text-4xl font-medium leading-[1.02] tracking-[-0.04em] md:text-6xl"
          >
            {"Video production that helps brands grow online."}
          </h1>
          <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted md:text-xl">
            {"Hey, I'm "}
            <span className="text-foreground">{site.owner.split(" ")[0]}</span>
            {". From launches and live events to monthly social content, I film it all and turn it into videos that get your brand seen. The only thing I don't shoot is weddings."}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/#work" className="btn btn-solid">
              See my work <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Say hello
            </Link>
          </div>
        </div>

        <figure className="w-full max-w-md lg:ml-auto">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-line">
            <Image
              src="/images/aidan.jpg"
              alt={`${site.owner} filming with a cinema camera on his shoulder`}
              fill
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between">
            <span className="label-mono">{site.owner}</span>
            <span className="label-mono">On set</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
