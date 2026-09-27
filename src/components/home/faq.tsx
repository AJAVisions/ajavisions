import { Plus } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";
import { faqs } from "@/lib/site";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="container-x scroll-mt-20 py-24 md:py-36">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-4">
          <SectionLabel index="04">FAQ</SectionLabel>
          <h2
            id="faq-heading"
            className="mt-6 text-balance text-4xl font-medium leading-[1.02] tracking-[-0.04em] md:text-6xl"
          >
            {"Questions, answered."}
          </h2>
        </Reveal>

        <Reveal className="md:col-span-8">
          <ul className="flex flex-col gap-3">
            {faqs.map((f) => (
              <li key={f.q}>
                <details className="group rounded-2xl border border-line bg-surface transition-colors open:border-foreground/60">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-5 text-lg font-medium tracking-[-0.01em] md:px-7 md:text-xl [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-300 group-open:rotate-45 group-open:bg-foreground group-open:text-background">
                      <Plus className="size-4" aria-hidden />
                    </span>
                  </summary>
                  <p className="max-w-2xl text-pretty px-5 pb-6 text-base leading-relaxed text-foreground/85 md:px-7 md:text-lg">
                    {f.a}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
