"use client";

import { useState } from "react";
import { testimonials } from "@/lib/testimonials";

const arrow =
  "flex size-14 cursor-pointer items-center justify-center rounded-full border-2 border-white/60 transition-colors hover:border-white hover:bg-white hover:text-black md:size-16";

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-6 ${flip ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" />
    </svg>
  );
}

export function Reviews() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const go = (step: number) => setIndex((i) => (i + step + total) % total);

  return (
    <section aria-labelledby="reviews-heading" className="container-x section">
      <div className="flex items-end justify-between gap-6">
        <h2 id="reviews-heading" className="heading heading-2">
          What clients say
        </h2>
        <div className="hidden gap-3 md:flex">
          <button type="button" onClick={() => go(-1)} aria-label="Previous review" className={arrow}>
            <Arrow flip />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next review" className={arrow}>
            <Arrow />
          </button>
        </div>
      </div>

      {/* Every review shares one grid cell, so the page never jumps when they change. */}
      <div className="mt-12 grid md:mt-16" aria-live="polite">
        {testimonials.map((t, i) => (
          <figure key={t.name} aria-hidden={i !== index} className={`col-start-1 row-start-1 ${i === index ? "quote-in" : "invisible"}`}>
            <blockquote className="text-pretty text-[clamp(1.6rem,3.3vw,3.25rem)] font-medium leading-[1.16] tracking-[-0.025em]">{`\u201C${t.quote}\u201D`}</blockquote>
            <figcaption className="mt-8 text-muted">
              {t.name}, {t.company}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-10 flex gap-3 md:hidden">
        <button type="button" onClick={() => go(-1)} aria-label="Previous review" className={arrow}>
          <Arrow flip />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next review" className={arrow}>
          <Arrow />
        </button>
      </div>
    </section>
  );
}
