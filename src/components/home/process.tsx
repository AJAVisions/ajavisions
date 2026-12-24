"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { clamp, onScrollFrame, prefersReducedMotion } from "@/lib/scroll";
import { site } from "@/lib/site";

const steps = [
  { title: "Tell me what you need", text: "Send a message with a rough idea of what you want to promote. I'll reply within a day." },
  { title: "We plan it together", text: "A quick call to agree what to film, when, and what it will cost. No pressure and no hard sell." },
  { title: "I film and edit", text: "I come to you, shoot it and edit it myself. Your videos are usually back within a week, with two rounds of changes included." },
];

/** Three steps and the price, as cards that stack on top of each other as you scroll. */
export function Process() {
  const cards = useRef<(HTMLLIElement | null)[]>([]);

  // Each card settles back a little as the next one slides over it.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    return onScrollFrame(() => {
      const list = cards.current;
      list.forEach((card, i) => {
        const next = list[i + 1];
        if (!card || !next) return;
        const r = card.getBoundingClientRect();
        const covered = clamp((r.bottom - next.getBoundingClientRect().top) / r.height);
        card.style.setProperty("--covered", covered.toFixed(3));
      });
    });
  }, []);

  return (
    <section id="process" aria-labelledby="process-heading" data-wash="1" className="container-x section process">
      <div className="process-intro">
        <h2 id="process-heading" className="heading heading-2" data-reveal>
          How it works
        </h2>
        <p className="mt-4 max-w-sm text-pretty text-muted">Three steps from your first message to videos you can post.</p>
      </div>

      <ol className="process-cards">
        {steps.map((s, i) => (
          <li
            key={s.title}
            ref={(el) => {
              cards.current[i] = el;
            }}
            style={{ "--i": i } as CSSProperties}
            className="process-card"
          >
            <span className="process-number" aria-hidden>
              {i + 1}
            </span>
            <div>
              <h3 className="heading process-title">{s.title}</h3>
              <p className="mt-2 max-w-xl text-pretty text-muted">{s.text}</p>
            </div>
          </li>
        ))}
        <li
          ref={(el) => {
            cards.current[steps.length] = el;
          }}
          style={{ "--i": steps.length } as CSSProperties}
          className="process-card process-price"
        >
          <span className="process-number" aria-hidden>
            £
          </span>
          <div>
            <h3 className="heading process-title">From {site.pricing.monthlyFrom} a month</h3>
            <p className="mt-2 max-w-xl text-pretty">
              The price depends on how much filming and how many videos you need. You always get a clear quote before anything is booked.
            </p>
            <Link href="/contact" className="btn btn-ink mt-5">
              Start a project
            </Link>
          </div>
        </li>
      </ol>
    </section>
  );
}
