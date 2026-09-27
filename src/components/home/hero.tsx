import Link from "next/link";
import { Frame } from "@/components/frame";
import { Timecode } from "@/components/timecode";

function Bracket({ className }: { className: string }) {
  return <span aria-hidden className={`absolute size-5 border-foreground/70 md:size-7 ${className}`} />;
}

export function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col justify-end px-5 pb-10 pt-28 md:px-10 md:pb-14">
      <div className="relative isolate flex-1 overflow-hidden rounded-sm animate-fade">
        <Frame grade={["#1a0f0a", "#b8733f"]} animated />

        <div aria-hidden className="absolute inset-x-0 top-0 h-[7%] bg-background" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[7%] bg-background" />

        <div className="absolute inset-[9%_4%] md:inset-[10%_3%]">
          <Bracket className="left-0 top-0 border-l border-t" />
          <Bracket className="right-0 top-0 border-r border-t" />
          <Bracket className="bottom-0 left-0 border-b border-l" />
          <Bracket className="bottom-0 right-0 border-b border-r" />

          <div className="absolute left-7 top-5 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-foreground/80 md:left-10 md:top-7">
            <span className="size-2 rounded-full bg-red-500 animate-blink" />
            Rec
          </div>
          <div className="absolute right-7 top-5 text-[10px] tracking-[0.2em] text-foreground/80 md:right-10 md:top-7">
            <Timecode />
          </div>
          <div className="absolute bottom-5 left-7 hidden text-[10px] uppercase tracking-[0.3em] text-foreground/60 sm:block md:bottom-7 md:left-10">
            {"4K · 23.976 · ISO 800 · 180°"}
          </div>
          <div className="absolute bottom-5 right-7 text-[10px] uppercase tracking-[0.3em] text-foreground/60 md:bottom-7 md:right-10">
            2.39 : 1
          </div>
          <span aria-hidden className="absolute left-1/2 top-1/2 h-6 w-px -translate-x-1/2 -translate-y-1/2 bg-foreground/40" />
          <span aria-hidden className="absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 -translate-y-1/2 bg-foreground/40" />
        </div>
      </div>

      <div className="relative -mt-[0.55em] flex flex-col gap-8 md:-mt-[0.5em] md:flex-row md:items-end md:justify-between">
        <h1 className="font-serif text-[clamp(4.5rem,17vw,17rem)] leading-[0.8] tracking-[-0.03em] animate-rise">
          AJA <em className="text-accent">Visions</em>
        </h1>
        <div className="flex max-w-xs flex-col gap-6 pb-2 animate-rise [animation-delay:250ms]">
          <p className="text-sm leading-relaxed text-muted text-pretty">
            An independent film studio making music videos, commercials, weddings and documentaries that feel
            like memories.
          </p>
          <Link
            href="/projects"
            className="group inline-flex w-fit items-center gap-3 border-b border-foreground pb-1 text-xs uppercase tracking-[0.3em]"
          >
            View the work
            <span className="transition-transform duration-500 group-hover:translate-x-1.5">{"→"}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
