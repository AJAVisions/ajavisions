import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LocalTime } from "@/components/home/local-time";
import { site } from "@/lib/site";

function Line({ children, delay, className = "" }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
      <span className={`block animate-rise ${className}`} style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}

export function Hero() {
  const meta = [
    { k: "What I do", v: "Social content that grows brands" },
    { k: "Where I'm based", v: site.location },
    { k: "Right now", v: "Taking on new projects" },
  ];

  return (
    <section id="top" className="relative flex min-h-dvh flex-col">
      <div className="container-x flex flex-1 flex-col justify-between pb-10 pt-28 md:pt-32">
        <dl className="grid animate-fade grid-cols-2 gap-6 border-t border-line pt-5 md:grid-cols-4">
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

        <div className="grid gap-12 pt-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:pt-12">
          <div className="flex flex-col gap-10">
            <h1 className="text-[clamp(3rem,13vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.055em] lg:text-[clamp(5rem,7.2vw,9.5rem)]">
              <Line delay={150}>Videos people</Line>
              <Line delay={300} className="text-muted">
                stop for.
              </Line>
            </h1>

            <div className="flex animate-fade flex-col gap-8 [animation-delay:700ms]">
              <p className="max-w-md text-pretty text-lg leading-relaxed text-muted md:text-xl">
                {"Hey, I'm "}
                <span className="text-foreground">{site.owner.split(" ")[0]}</span>
                {". I film social content for local businesses and brands. More eyes on your page, more people through your door."}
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
          </div>

          <figure className="w-full animate-fade [animation-delay:450ms] lg:ml-auto lg:max-w-[min(100%,calc(54svh*0.8))]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-line">
              <Image
                src="/images/aidan.jpg"
                alt={`${site.owner} filming with a cinema camera on his shoulder`}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between">
              <span className="label-mono">{site.owner}</span>
              <span className="label-mono">On set</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
