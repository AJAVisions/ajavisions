"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";
import { testimonials } from "@/lib/testimonials";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const go = (dir: number) => setIndex((i) => (i + dir + total) % total);
  const t = testimonials[index];
  if (!t) return null;

  return (
    <section aria-labelledby="testimonials-heading" className="border-y border-line bg-black/60 backdrop-blur-sm">
      <div className="container-x py-16 md:py-24">
        <Reveal>
          <SectionLabel index="05">What people say</SectionLabel>
          <h2 id="testimonials-heading" className="sr-only">
            Testimonials
          </h2>
        </Reveal>

        <figure key={index} aria-live="polite" className="animate-fade mt-12 md:mt-16">
          <blockquote className="max-w-5xl text-pretty text-2xl font-medium leading-[1.25] tracking-[-0.02em] md:text-4xl lg:text-[2.625rem]">
            <span className="text-muted">{"\u201C"}</span>
            {t.quote}
            <span className="text-muted">{"\u201D"}</span>
          </blockquote>
          <figcaption className="mt-12 flex items-center gap-4 border-t border-line pt-6">
            <span
              aria-hidden
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-base font-medium"
            >
              {t.name
                .split(" ")
                .map((w) => w[0])
                .join("")}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-base font-medium">{t.name}</span>
              <span className="text-base text-muted">{t.company}</span>
            </span>
          </figcaption>
        </figure>

        {total > 1 && (
          <div className="mt-8 flex items-center justify-between gap-4">
            <span className="label-mono tabular-nums">
              <span className="text-foreground">{String(index + 1).padStart(2, "0")}</span> /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex size-11 items-center justify-center rounded-full border border-line transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <ArrowLeft className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex size-11 items-center justify-center rounded-full border border-line transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
