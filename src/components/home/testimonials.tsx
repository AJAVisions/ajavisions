"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";
import { testimonials } from "@/lib/testimonials";

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("");
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  if (total === 0) return null;

  const go = (dir: number) => setIndex((i) => (i + dir + total) % total);

  return (
    <section aria-labelledby="testimonials-heading" className="border-y border-line bg-black/60 backdrop-blur-sm">
      <div className="container-x py-16 md:py-24">
        <Reveal>
          <SectionLabel index="05">What people say</SectionLabel>
          <h2 id="testimonials-heading" className="sr-only">
            Testimonials
          </h2>
        </Reveal>

        {/* All quotes share one grid cell so the section keeps the height of the longest one and never jumps. */}
        <div className="mt-10 grid md:mt-14" aria-live="polite">
          {testimonials.map((t, i) => {
            const active = i === index;
            return (
              <figure
                key={t.name}
                aria-hidden={!active}
                className={`col-start-1 row-start-1 transition-opacity duration-500 ${
                  active ? "opacity-100" : "pointer-events-none invisible opacity-0"
                }`}
              >
                <blockquote className="text-pretty text-2xl font-medium leading-[1.25] tracking-[-0.02em] md:text-4xl lg:text-[2.75rem]">
                  <span className="text-muted">{"\u201C"}</span>
                  {t.quote}
                  <span className="text-muted">{"\u201D"}</span>
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4">
                  <span
                    aria-hidden
                    className="flex size-12 shrink-0 items-center justify-center rounded-full border border-line text-base font-medium"
                  >
                    {initials(t.name)}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-base font-medium md:text-lg">{t.name}</span>
                    <span className="text-base text-muted">{t.company}</span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {total > 1 && (
          <div className="mt-10 flex items-center justify-end gap-3 border-t border-line pt-8">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="flex size-14 items-center justify-center rounded-full border-2 border-foreground/40 text-foreground transition-all hover:-translate-x-0.5 hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:size-16"
            >
              <ArrowLeft className="size-6" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="group flex h-14 items-center gap-3 rounded-full bg-foreground pl-7 pr-6 text-base font-medium text-background transition-all hover:gap-4 hover:bg-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:h-16 md:pl-8"
            >
              Next review
              <ArrowRight className="size-6 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
