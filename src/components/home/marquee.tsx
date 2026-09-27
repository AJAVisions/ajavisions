import { projects } from "@/lib/projects";
import { services } from "@/lib/site";

export function Marquee() {
  const items = [...projects.map((p) => p.client), ...services.map((s) => s.title)];
  const row = [...items, ...items];

  return (
    <section aria-label="Clients and services" className="relative overflow-hidden border-y border-line bg-black/50 py-6 backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-black to-transparent" />
      <ul className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <li
            key={`${item}-${i}`}
            aria-hidden={i >= items.length}
            className="flex items-center gap-10 pr-10 text-2xl font-medium tracking-tight text-muted md:text-3xl"
          >
            <span className="transition-colors hover:text-foreground">{item}</span>
            <span className="size-1.5 rounded-full bg-foreground/40" aria-hidden />
          </li>
        ))}
      </ul>
    </section>
  );
}
