"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { clamp, onScrollFrame, prefersReducedMotion } from "@/lib/scroll";
import { site } from "@/lib/site";
import { testimonials } from "@/lib/testimonials";

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
      <path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z" />
    </svg>
  );
}

export function Reviews() {
  const section = useRef<HTMLElement>(null);
  const quotes = useRef<(HTMLElement | null)[]>([]);

  // Each review lights up word by word as it passes up the screen, and the stars arrive one at a time.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.dataset.seen = "true";
      return;
    }
    return onScrollFrame(() => {
      const vh = window.innerHeight;
      if (el.getBoundingClientRect().top < vh * 0.72) el.dataset.seen = "true";
      for (const quote of quotes.current) {
        if (!quote) continue;
        const r = quote.getBoundingClientRect();
        quote.style.setProperty("--lit", clamp((vh * 0.86 - r.top) / (r.height + vh * 0.3)).toFixed(4));
      }
    });
  }, []);

  return (
    <section ref={section} aria-labelledby="reviews-heading" data-wash="2" className="container-x section reviews">
      <div className="reviews-score">
        <h2 id="reviews-heading" className="heading heading-3 text-muted">
          What clients say
        </h2>
        <p className="reviews-number" aria-hidden data-reveal>
          {site.rating.score}
        </p>
        <div className="reviews-stars" role="img" aria-label={`Rated ${site.rating.score} out of 5`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              <Star />
            </span>
          ))}
        </div>
        <p className="mt-4 text-muted">From {site.rating.count} Google reviews</p>
        {site.googleReviews && (
          <a href={site.googleReviews} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center font-[550] underline underline-offset-[6px] hover:no-underline">
            Read them on Google
          </a>
        )}
      </div>

      <div className="flex flex-col gap-14 md:gap-20">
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
                <span className="font-medium">{t.name}</span>
                <span className="text-muted">, {t.company}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
