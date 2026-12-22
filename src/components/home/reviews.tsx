"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { clamp, onScrollFrame, prefersReducedMotion } from "@/lib/scroll";
import { testimonials } from "@/lib/testimonials";

export function Reviews() {
  const quotes = useRef<(HTMLElement | null)[]>([]);

  // Each review lights up word by word as it passes up the screen.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    return onScrollFrame(() => {
      const vh = window.innerHeight;
      for (const el of quotes.current) {
        if (!el) continue;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--lit", clamp((vh * 0.86 - r.top) / (r.height + vh * 0.3)).toFixed(4));
      }
    });
  }, []);

  return (
    <section aria-labelledby="reviews-heading" className="container-x section">
      <h2 id="reviews-heading" className="heading heading-3 text-muted">
        What clients say
      </h2>
      <div className="mt-10 flex flex-col gap-16 md:mt-14 md:gap-24">
        {testimonials.map((t, n) => {
          const words = t.quote.split(" ");
          return (
            <figure key={t.name} className="review">
              <blockquote
                ref={(el) => {
                  quotes.current[n] = el;
                }}
                className="review-quote"
              >
                <p>
                  {words.map((w, i) => (
                    <span key={i} style={{ "--at": (i / words.length).toFixed(3) } as CSSProperties}>
                      {w}{" "}
                    </span>
                  ))}
                </p>
              </blockquote>
              <figcaption>
                <span className="block font-medium">{t.name}</span>
                <span className="block text-muted">{t.company}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
