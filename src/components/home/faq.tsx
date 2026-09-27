import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";
import { faqs } from "@/lib/site";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="container-x scroll-mt-20 pb-24 pt-8 md:pb-36 md:pt-12">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="04">FAQ</SectionLabel>
            <h2
              id="faq-heading"
              className="mt-6 text-balance text-4xl font-medium leading-[1.02] tracking-[-0.04em] md:text-6xl"
            >
              {"Questions, answered."}
            </h2>
            <p className="mt-6 max-w-sm text-pretty text-lg leading-relaxed text-foreground/85">
              {"Can't find what you're looking for? Ask me directly."}
            </p>
            <Link href="/contact" className="btn btn-ghost mt-8">
              Get in touch <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-8">
          <ul className="flex flex-col gap-3">
            {faqs.map((f) => (
              <li key={f.q}>
                <details className="faq-item hover-glow group rounded-2xl border border-line bg-surface open:border-foreground/60">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-5 md:p-7 [&::-webkit-details-marker]:hidden">
                    <span className="text-lg font-medium leading-snug tracking-[-0.01em] md:text-xl">{f.q}</span>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500 group-open:rotate-45 group-open:border-foreground group-open:bg-foreground group-open:text-background">
                      <Plus className="size-4" aria-hidden />
                    </span>
                  </summary>
                  <p className="max-w-2xl text-pretty px-5 pb-6 pr-16 text-base leading-relaxed text-foreground/85 md:px-7 md:pb-8 md:pr-24 md:text-lg">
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
