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
      <div className="container-x grid gap-12 py-24 md:grid-cols-12 md:py-36">
        <Reveal className="md:col-span-3">
          <SectionLabel index="04">What people say</SectionLabel>
          <h2 id="testimonials-heading" className="sr-only">
            Testimonials
          </h2>
        </Reveal>

        <div className="md:col-span-9">
          <figure key={index} aria-live="polite" className="animate-fade">
            <blockquote className="text-balance text-2xl font-medium leading-[1.2] tracking-[-0.03em] md:text-[2.75rem]">
              <span className="text-muted">{"\u201C"}</span>
              {t.quote}
              <span className="text-muted">{"\u201D"}</span>
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-4">
              <span
                aria-hidden
                className="flex size-11 items-center justify-center rounded-full border border-line text-base font-medium"
              >
                {t.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
              <span className="flex flex-col">
                <span className="text-base font-medium">{t.name}</span>
                <span className="text-base text-muted">{t.company}</span>
              </span>
            </figcaption>
          </figure>

          <div className="mt-14 flex items-center justify-between border-t border-line pt-6">
            <p className="label-mono tabular-nums">
              <span className="text-foreground">{String(index + 1).padStart(2, "0")}</span> /{" "}
              {String(total).padStart(2, "0")}
            </p>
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
        </div>
      </div>
    </section>
  );
}
