"use client";

import { useEffect, useRef } from "react";

const facts = [
  { title: "One person, start to finish", text: "I plan it, film it and edit it, so nothing gets lost between people." },
  { title: "Videos back within a week", text: "Most projects are delivered in the first week, ready to post." },
  { title: "Two rounds of changes", text: "Included with every project, so it's right before it goes live." },
];

export function About() {
  const stage = useRef<HTMLDivElement>(null);

  // The photo opens from a portrait slice to the full widescreen frame as it scrolls into view.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--open", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const raw = Math.min(1, Math.max(0, (vh * 0.92 - el.getBoundingClientRect().top) / (vh * 0.62)));
      el.style.setProperty("--open", (raw * raw * (3 - 2 * raw)).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-bone text-ink">
      <div className="container-x section">
        <div ref={stage} className="about-stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/aidan-1440.webp"
            srcSet="/images/aidan-800.webp 800w, /images/aidan-1440.webp 1440w"
            sizes="(min-width: 85rem) 80rem, 94vw"
            width={1440}
            height={2160}
            loading="lazy"
            alt="Aidan Anderson with a cinema camera on his shoulder"
          />
        </div>

        <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-2 lg:gap-16">
          <h2 id="about-heading" className="heading heading-2">
            {"Hi, I'm Aidan."}
          </h2>
          <p className="max-w-xl text-pretty text-lg">
            {"I plan, film and edit everything myself, so you deal with one person from the first call to the final cut. I'm based in Helsby, Cheshire, and travel across the North West."}
          </p>
        </div>

        <dl className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-10">
          {facts.map((f) => (
            <div key={f.title} className="border-t border-ink/20 pt-6">
              <dt className="heading heading-3">{f.title}</dt>
              <dd className="mt-2 text-pretty text-ink/75">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
