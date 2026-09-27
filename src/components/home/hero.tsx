import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LocalTime } from "@/components/home/local-time";
import { site } from "@/lib/site";

function Line({ children, delay, className = "" }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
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

        <div className="py-16">
          <h1 className="text-[clamp(3.25rem,12.5vw,13.5rem)] font-medium leading-[0.86] tracking-[-0.065em]">
            <Line delay={150}>Get seen.</Line>
            <Line delay={300} className="flex flex-wrap items-baseline gap-x-[0.25em]">
              <span className="text-outline">Get</span>
              <span>growing.</span>
            </Line>
          </h1>
        </div>

        <div className="flex animate-fade flex-col gap-10 md:flex-row md:items-end md:justify-between [animation-delay:700ms]">
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted md:text-xl">
            {"Hey, I'm "}
            <span className="text-foreground">{site.owner.split(" ")[0]}</span>
            {". I film social content for local businesses and brands, the kind people stop scrolling for. More eyes on your page, more people through your door."}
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

      <div
        aria-hidden
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex"
      >
        <span className="label-mono">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-line">
          <span className="absolute inset-0 animate-scroll-line bg-foreground" />
        </span>
      </div>
    </section>
  );
}
