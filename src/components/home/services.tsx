import { Check } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";
import { services } from "@/lib/site";

export function Services() {
  return (
    <section aria-labelledby="services-heading" className="container-x py-24 md:py-36">
      <Reveal className="mb-12 md:mb-16">
        <SectionLabel index="01">How I can help</SectionLabel>
        <h2
          id="services-heading"
          className="mt-6 max-w-3xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.04em] md:text-6xl"
        >
          {"Everything you need to show up online."}
        </h2>
      </Reveal>

      <Reveal>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li
              key={s.title}
              className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-500 hover:border-foreground/60 md:p-8"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-foreground font-mono text-sm font-medium text-background">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-2xl font-medium leading-tight tracking-[-0.03em]">{s.title}</h3>
              <p className="mb-6 mt-3 text-pretty text-base leading-relaxed text-foreground/85">{s.description}</p>
              <ul className="mt-auto flex flex-col gap-3 border-t border-line pt-6">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-base text-foreground">
                    <Check className="size-4 shrink-0" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
