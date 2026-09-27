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

      <ol className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <li key={s.title} className="border-b border-r border-line">
            <Reveal delay={i * 90} className="group flex h-full min-h-72 flex-col justify-between gap-12 p-6 md:p-8">
              <span className="label-mono flex items-center justify-between">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span className="size-1.5 rounded-full bg-line transition-colors duration-500 group-hover:bg-foreground" />
              </span>
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-3 text-pretty text-base leading-relaxed text-muted">{s.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
