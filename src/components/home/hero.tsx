"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

function Photo({ kind }: { kind: "frame" | "cut" }) {
  const base = kind === "cut" ? "/images/aidan-cut" : "/images/aidan";
  return (
    <div className={`hero-photo hero-photo--${kind}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${base}-1440.webp`}
        srcSet={`${base}-800.webp 800w, ${base}-1440.webp 1440w`}
        sizes="(min-width: 64rem) 58vw, 118vw"
        width={1440}
        height={2160}
        alt={kind === "cut" ? "Aidan Anderson with a cinema camera on his shoulder" : ""}
        fetchPriority="high"
      />
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = ref.current;
    const pin = hero?.querySelector<HTMLElement>(".hero-pin");
    const photo = hero?.querySelector<HTMLElement>(".hero-photo");
    const copy = hero?.querySelector<HTMLElement>(".hero-copy");
    if (!hero || !pin || !photo || !copy) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let travel = 1;
    let start = 0;
    let wide = true;

    const update = () => {
      frame = 0;
      const raw = Math.min(1, Math.max(0, (window.scrollY - start) / travel));
      const p = raw * raw * (3 - 2 * raw);
      hero.style.setProperty("--p", p.toFixed(4));
      copy.inert = wide && p > 0.3;
    };
    const measure = () => {
      wide = window.matchMedia("(min-width: 64rem)").matches;
      const w = document.documentElement.clientWidth;
      if (wide) {
        // Where the photo has to move and how much it has to grow to fill the screen edge to edge.
        hero.style.setProperty("--dx", `${-photo.offsetLeft}px`);
        hero.style.setProperty("--dy", `${-photo.offsetTop - w * 0.15}px`);
        hero.style.setProperty("--s", String(w / photo.offsetWidth));
        start = 0;
        travel = (hero.offsetHeight - pin.offsetHeight) * 0.88;
      } else {
        start = 20;
        travel = window.innerHeight * 0.42;
      }
      update();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section ref={ref} id="top" aria-labelledby="hero-heading" className="hero">
      <div className="hero-pin">
        <div className="container-x flex flex-col pb-10 pt-24 lg:h-full lg:justify-center lg:py-20">
          <h1 id="hero-heading" className="hero-title heading -ml-[0.04em]">
            {["Video that", "grows your", "brand."].map((line) => (
              <span key={line} className="hero-line">
                <span>{line} </span>
              </span>
            ))}
          </h1>

          <div className="hero-stage lg:contents">
            <Photo kind="frame" />
            <Photo kind="cut" />
          </div>

          <div className="hero-copy relative z-[3] flex flex-col gap-8 pt-6 lg:max-w-[26rem] lg:pt-10">
            <p className="text-pretty">{"I'm Aidan. I film social content, ads, events and brand films across the North West."}</p>
            <Link href="/contact" className="btn self-start">
              Start a project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
