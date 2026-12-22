"use client";

import { useEffect, useRef } from "react";
import { clamp, onScrollFrame, prefersReducedMotion, smooth } from "@/lib/scroll";

const facts = [
  { title: "One person, start to finish", text: "I plan it, film it and edit it, so nothing gets lost between people." },
  { title: "Videos back within a week", text: "Most projects are delivered in the first week, ready to post." },
  { title: "Two rounds of changes", text: "Included with every project, so it's right before it goes live." },
];

export function About() {
  const card = useRef<HTMLDivElement>(null);

  // The frame starts as the portrait photo on its own, then opens sideways into a wide rectangle as you scroll.
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.setProperty("--open", "1");
      return;
    }
    return onScrollFrame(() => {
      const vh = window.innerHeight;
      const open = smooth(clamp((vh * 0.64 - el.getBoundingClientRect().top) / (vh * 0.5)));
      el.style.setProperty("--open", open.toFixed(4));
    });
  }, []);

  return (
    <section id="about" aria-labelledby="about-heading" data-header="light" className="about">
      <div className="container-x">
        <div ref={card} className="about-card">
          <div className="about-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/aidan-1440.webp"
              srcSet="/images/aidan-800.webp 800w, /images/aidan-1440.webp 1440w"
              sizes="(min-width: 64rem) 34rem, 92vw"
              width={1440}
              height={2160}
              loading="lazy"
              alt="Aidan Anderson with a cinema camera on his shoulder"
            />
          </div>

          <div className="about-copy">
            <h2 id="about-heading" className="heading heading-2">
              {"Hi, I'm Aidan."}
            </h2>
            <p className="max-w-xl text-pretty text-lg">
              {"I plan, film and edit everything myself, so you deal with one person from the first call to the final cut. I'm based in Helsby, Cheshire, and travel across the North West."}
            </p>
            <dl className="about-facts">
              {facts.map((f) => (
                <div key={f.title}>
                  <dt className="heading heading-3">{f.title}</dt>
                  <dd className="text-pretty">{f.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
